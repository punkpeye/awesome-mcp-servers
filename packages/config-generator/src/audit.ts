import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import type { CatalogEntry } from "../../catalog-builder/src/types.js";
import { generateClientConfig } from "./generateConfig.js";

const entries: CatalogEntry[] = JSON.parse(readFileSync("data/catalog.json", "utf8"));
if (!entries.length) throw new Error("Cannot audit an empty catalog");

const clients = ["claude", "cursor", "codex", "vscode"] as const;
const toml: unknown[] = [];
const counts = { json: 0, url: 0, toml: 0, unavailable: 0 };
let review = 0;
let failures = 0;

for (const entry of entries) {
  const { id, transport } = entry;
  const legacySse = transport.includes("sse") && !transport.includes("streamable-http");
  let canonical: unknown;
  for (const client of clients) {
    const fail = (reason: string) => {
      failures++;
      console.error(`Install audit: ${id} (${client}): ${reason}`);
    };
    const { config, nativeConfig } = generateClientConfig(entry, client);
    const target = config.mcpServers[id];
    if (canonical && !isDeepStrictEqual(target, canonical)) fail("inconsistent normalized target");
    canonical = target;
    if ("command" in target && target.command === "<command>") {
      if (entry.installReady || entry.links.endpoint || nativeConfig) fail("placeholder exposed as usable");
      counts.unavailable++;
      continue;
    }

    // Check the emitted argv independently of the launch selector, never execute it.
    if (client === "cursor") {
      if ("command" in target) {
        const { command, args } = target;
        const words = args.filter(arg => !arg.startsWith("-"));
        const runner = /^(npx|uvx)$/.test(command);
        const action = runner ? args[args.findIndex(arg => !arg.startsWith("-")) + 1] : args[0];
        if (!command || /^(MCP$|mcp\.json:?$|https?:)/.test(command) ||
            (runner && (!words.length || words[0] === "add-mcp" || / # | \(PyPI| \(Python /.test(args.join(" ")))) ||
            /^(setup|init|install|login|signup|pair|deploy|help|add|register)$/.test(action) ||
            args.includes("--help") || args.includes("--print") ||
            /^(?:python3? -m (?:pip install|venv)|npx (?:-y )?(?:smithery mcp add|atxp agent register))\b/.test([command, ...args].join(" ")) ||
            (command === "docker" && !words.slice(1).length)) fail("incomplete or one-shot command");
        if ((command === "docker" && !args.some(a => a === "--interactive" || /^-[^-]*i/.test(a))) ||
            (command === "npx" && /^(connect|scan|demo|search|check|control)$/.test(words[1])) ||
            (command === "npm" && args.includes("prove")) || words[0] === "meok-setup" ||
            /\/(absolute\/path|path\/to)\//.test([command, ...args].join(" "))) review++;
      } else if (transport.join(",") === "stdio" || /[<>{}]/.test(target.url)) review++;
    }

    const remote = "url" in target;
    const connector = client === "claude" && remote;
    if ((client === "codex" && remote && legacySse) || (connector && !target.url.startsWith("https://"))) {
      if (nativeConfig) fail("unsupported client transport");
      counts.unavailable++;
      continue;
    }
    if (!nativeConfig) {
      fail("missing native output");
      continue;
    }
    const { format, content } = nativeConfig;
    counts[format]++;
    if (client === "codex") {
      if (format !== "toml") fail("expected TOML");
      toml.push([id, content, target]);
    } else if (connector) {
      if (format !== "url" || content !== target.url) fail("expected connector URL");
    } else {
      const type = remote ? (legacySse ? "sse" : "http") : "stdio";
      const expected = client === "vscode" ? { type, ...target } : target;
      if (format !== "json" || !isDeepStrictEqual(JSON.parse(content), { mcpServers: { [id]: expected } })) {
        fail("native JSON does not match the selected server");
      }
    }
  }
}

// Parse all TOML with one standard-library process. Catalog values travel only via stdin.
execFileSync("python3", ["-c", `
import json, sys, tomllib
for server_id, content, expected in json.load(sys.stdin):
    if tomllib.loads(content) != {"mcp_servers": {server_id: expected}}:
        sys.exit(f"Codex TOML mismatch: {server_id}")
`], { input: JSON.stringify(toml) });

console.log(`${entries.length} entries, ${entries.length * clients.length} client checks`, counts);
console.log(`${review} manual review hints (non-blocking), ${failures} errors`);
if (failures) process.exitCode = 1;
