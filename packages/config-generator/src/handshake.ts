import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import type { CatalogEntry } from "../../catalog-builder/src/types.js";
import { generateClientConfig } from "./generateConfig.js";

const catalog: CatalogEntry[] = JSON.parse(readFileSync("data/catalog.json", "utf8"));

// The catalog is untrusted. Compare the complete target but execute only fixed, pinned fixtures.
const fixtures = [
  { id: "github-attocash-integrations-939a525a", runner: ["--yes", "@attocash/mcp@latest"],
    pkg: "@attocash/mcp@1.7.0", bin: "atto-mcp", args: [] },
  { id: "github-stepan4002-plumbcheck-27d95acd", runner: ["-y", "plumbcheck"],
    pkg: "plumbcheck@1.3.2", bin: "plumbcheck", args: ["control"] },
];

for (const { id, runner, pkg, bin, args } of fixtures) {
  const entry = catalog.find(item => item.id === id);
  assert(entry, `Missing fixture: ${id}`);
  assert.deepEqual(generateClientConfig(entry, "cursor").config.mcpServers[id],
    { command: "npx", args: [...runner, ...args] });

  const image = execFileSync("docker", ["build", "-q", "-"], {
    input: `FROM node:24-bookworm-slim
WORKDIR /app
RUN npm install --ignore-scripts --no-audit --no-fund --no-save ${pkg}
USER node
`,
    encoding: "utf8", timeout: 180_000,
  }).trim();
  const transport = new StdioClientTransport({
    command: "docker",
    args: ["run", "--rm", "-i", "--network=none", "--read-only", "--cap-drop=ALL",
      "--security-opt=no-new-privileges", "--pids-limit=64", "--memory=512m", "--cpus=1",
      "--tmpfs=/tmp:rw,nosuid,nodev,size=32m", "--env=HOME=/tmp", image,
      `/app/node_modules/.bin/${bin}`, ...args],
    stderr: "ignore",
  });
  const client = new Client({ name: "registry-install-check", version: "1.0.0" });
  try {
    await client.connect(transport, { timeout: 20_000 });
    const { tools } = await client.listTools(undefined, { timeout: 10_000 });
    assert(tools.length > 0, `No tools from ${pkg}`);
    console.log(`${pkg}: initialize + tools/list passed (${tools.length} tools)`);
  } finally {
    await client.close();
  }
}
