import { describe, expect, it } from "vitest";
import { generateClientConfig } from "../src/generateConfig.js";
import type { CatalogEntry } from "../../catalog-builder/src/types.js";
import { readFileSync } from "node:fs";
import { buildCatalogFromMarkdown } from "../../catalog-builder/src/buildCatalog.js";
import { readMetadataSidecars } from "../../catalog-builder/src/metadata.js";

const createEntry = (overrides: Partial<CatalogEntry> = {}): CatalogEntry => ({
  id: "github-owner-demo",
  name: "owner/demo",
  description: "Demo MCP server.",
  category: "Demo",
  source: {
    readmePath: "README.md",
    docsPath: null,
    featuredInReadme: true,
  },
  links: {
    primary: "https://github.com/owner/demo",
    repo: "https://github.com/owner/demo",
    homepage: null,
    docs: null,
    endpoint: null,
  },
  install: {
    commands: [],
    env: [],
    confidence: "medium",
  },
  transport: ["stdio"],
  auth: {
    type: "none",
    notes: [],
  },
  clients: [],
  tools: {
    count: null,
    names: [],
    source: "unknown",
  },
  license: "unknown",
  installReady: false,
  verifiedAt: null,
  health: {
    repoPublic: null,
    packageFound: null,
    endpointReachable: null,
    lastCheckedAt: null,
  },
  verification: {
    status: "unknown",
    notes: [],
  },
  community: {
    maintainedBy: [],
    verifiedBy: [],
    claimed: false,
  },
  ...overrides,
});

describe("generateClientConfig", () => {
  it("keeps Atto Wallet setup in the terminal, not the four client launch configs", () => {
    const path = "docs/finance--crypto.md";
    const catalog = buildCatalogFromMarkdown("", new Map([[path, readFileSync(path, "utf8")]]), readMetadataSidecars());
    const entry = catalog.entries.find(item => item.id === "github-attocash-integrations-939a525a")!;
    const setup = "npx --yes @attocash/mcp@latest setup";

    for (const client of ["claude", "cursor", "codex", "vscode"] as const) {
      const generated = generateClientConfig(entry, client);
      expect(generated.config.mcpServers[entry.id]).toEqual({
        command: "npx",
        args: ["--yes", "@attocash/mcp@latest"],
      });
      expect(generated.notes).toContain(`Run separately in a terminal before first use: ${setup}`);
      if (client === "codex") {
        expect(generated.nativeConfig?.content).toContain('args = ["--yes", "@attocash/mcp@latest"]');
        expect(generated.nativeConfig?.content).not.toContain("setup");
      }
    }
    expect(entry.install.commands[0]).toBe(setup);
  });

  it("uses the Atto Marketplace endpoint when the only command is setup", () => {
    const path = "docs/search.md";
    const catalog = buildCatalogFromMarkdown("", new Map([[path, readFileSync(path, "utf8")]]), readMetadataSidecars());
    const entry = catalog.entries.find(item => item.id === "atto-market-setup-2ec0f066")!;
    const generated = generateClientConfig(entry, "cursor");
    expect(generated.config.mcpServers[entry.id]).toEqual({ url: "https://atto.market/mcp" });
    expect(generated.notes.join(" ")).not.toContain("setup");
  });

  it.each([
    "npx wrangler deploy", "npx -y demo-mcp login", "npx skills add owner/project",
    "npx --registry https://registry.npmjs.org demo setup", "uvx --with mcp demo login",
    "npx smithery mcp add demo", "npx atxp agent register", "relaymcp setup", "relaymcp mcp --print",
    "python3 -m pip install -r requirements.txt", "python -m venv .venv",
    "npx", "uvx", "docker run --network=none", "MCP registry name: example", "mcp.json:",
    "npx landmines scan", "npx sf-forcepack demo", "npx meok-setup --pack governance",
    "npx awesome-mcp search postgres", "npx agentrail-cli check", "npx jadectl connect",
    "npm exec --yes --package=sverklo@latest -- sverklo prove", "docker run -p 8000:8000 demo",
    "https://example.org/mcp", "uvx demo # usage", "npx demo --help",
  ])("skips %s in favor of the actual server", (command) => {
    const entry = createEntry({
      install: { commands: [command, "python -m memory_book mcp"], env: [], confidence: "medium" },
    });
    expect(generateClientConfig(entry, "cursor").config.mcpServers[entry.id]).toEqual({
      command: "python", args: ["-m", "memory_book", "mcp"],
    });
  });

  it("uses the HTTP endpoint instead of a skills installer or local utility script", () => {
    const entry = createEntry({
      links: { ...createEntry().links, endpoint: "https://example.org/mcp" },
      transport: ["streamable-http"],
      install: { commands: ["npx skills add owner/demo", "node bin/demo.mjs drops"], env: [], confidence: "medium" },
    });
    expect(generateClientConfig(entry, "codex").config.mcpServers[entry.id]).toEqual({ url: entry.links.endpoint });
  });

  it("does not treat a flag value named setup as an npx subcommand", () => {
    const entry = createEntry({
      install: { commands: ["npx -y demo-mcp --profile setup"], env: [], confidence: "medium" },
    });
    expect(generateClientConfig(entry, "claude").config.mcpServers[entry.id]).toEqual({
      command: "npx", args: ["-y", "demo-mcp", "--profile", "setup"],
    });
  });

  it("launches the ContextStream server without running editor setup", () => {
    const path = "docs/knowledge-management--memory.md";
    const catalog = buildCatalogFromMarkdown("", new Map([[path, readFileSync(path, "utf8")]]), readMetadataSidecars());
    const entry = catalog.entries.find(item => item.id === "github-contextstream-mcp-server-cb85489e")!;

    for (const client of ["claude", "cursor", "codex", "vscode"] as const) {
      const generated = generateClientConfig(entry, client);
      expect(generated.config.mcpServers[entry.id]).toEqual({
        command: "npx",
        args: ["--prefer-online", "-y", "@contextstream/mcp-server@latest"],
        env: { CONTEXTSTREAM_API_KEY: "<CONTEXTSTREAM_API_KEY>" },
      });
    }
    expect(entry.transport).toContain("stdio");
    expect(entry.auth.type).toBe("api-key");
  });

  it("generates the DocPull MCP extra and core toolset from the actual catalog entry", () => {
    const path = "docs/browser-automation--web-scraping.md";
    const catalog = buildCatalogFromMarkdown("", new Map([[path, readFileSync(path, "utf8")]]), readMetadataSidecars());
    const entry = catalog.entries.find(item => item.id === "github-raintree-technology-docpull-c2b4d54a")!;

    for (const client of ["claude", "cursor", "codex", "vscode"] as const) {
      const generated = generateClientConfig(entry, client);
      expect(generated.config.mcpServers[entry.id]).toEqual({
        command: "uvx", args: ["--from", "docpull[mcp]", "docpull", "mcp", "--toolset", "core"],
      });
      expect(generated.confidence).toBe("high");
    }
    expect(entry.auth.type).toBe("none");
  });

  it("generates the documented HOL Guard launch from the actual catalog entry", () => {
    const path = "docs/security.md";
    const catalog = buildCatalogFromMarkdown("", new Map([[path, readFileSync(path, "utf8")]]), readMetadataSidecars());
    const entry = catalog.entries.find(item => item.id === "github-hashgraph-online-hol-guard-49e364e4")!;

    for (const client of ["claude", "cursor", "codex", "vscode"] as const) {
      const generated = generateClientConfig(entry, client);
      expect(generated.config.mcpServers[entry.id]).toEqual({
        command: "uvx", args: ["--from", "hol-guard", "hol-guard", "mcp", "serve", "--stdio"],
      });
      expect(generated.confidence).toBe("high");
    }
    expect(entry.auth.type).toBe("none");
  });

  it("generates the CodeShave MCP subcommand from the actual catalog entry", () => {
    const path = "docs/code-analysis--quality.md";
    const catalog = buildCatalogFromMarkdown("", new Map([[path, readFileSync(path, "utf8")]]), readMetadataSidecars());
    const entry = catalog.entries.find(item => item.id === "github-jaideepkrishna2008-ui-codeshave-9aaf7b05")!;

    for (const client of ["claude", "cursor", "codex", "vscode"] as const) {
      const generated = generateClientConfig(entry, client);
      expect(generated.config.mcpServers[entry.id]).toEqual({
        command: "uvx", args: ["codeshave", "mcp"],
      });
      expect(generated.confidence).toBe("high");
    }
    expect(entry.auth.type).toBe("none");
  });

  it("generates a project-environment launch command for the Guard-Core catalog entry", () => {
    const path = "docs/security.md";
    const catalog = buildCatalogFromMarkdown("", new Map([[path, readFileSync(path, "utf8")]]), readMetadataSidecars());
    const entry = catalog.entries.find(item => item.id === "github-guard-core-guard-core-mcp-b19feee1")!;
    expect(entry.links.docs).toBe("https://github.com/Guard-Core/guard-core-mcp#install");
    expect(entry.transport).toEqual(["stdio"]);
    expect(entry.auth.type).toBe("none");

    for (const client of ["claude", "cursor", "codex", "vscode"] as const) {
      const generated = generateClientConfig(entry, client);
      expect(generated.config.mcpServers[entry.id]).toEqual({
        command: "uv",
        args: ["run", "--directory", "/absolute/path/to/project", "guard-core-mcp"],
      });
      expect(generated.confidence).toBe("medium");
    }
  });

  it.each(["uv", "/usr/local/bin/uv"])("selects %s run after project setup commands", (command) => {
    const entry = createEntry({
      install: {
        commands: [`${command} add --dev guard-core-mcp`, `${command} sync`, `${command} run guard-core-mcp`],
        env: [],
        confidence: "medium",
      },
    });
    expect(generateClientConfig(entry, "cursor").config.mcpServers[entry.id]).toEqual({
      command, args: ["run", "guard-core-mcp"],
    });
  });

  it.each(["uv add --dev guard-core-mcp", "uv sync", "uv tool install guard-core-mcp", "uv run"])("keeps %s out of the launch config", (command) => {
    const entry = createEntry({ install: { commands: [command], env: [], confidence: "low" } });
    expect(generateClientConfig(entry, "cursor").config.mcpServers[entry.id]).toEqual({
      command: "<command>", args: ["<args>"],
    });
  });

  it("generates a stdio launch command for the P-999K catalog entry", () => {
    const path = "docs/communication--messaging.md";
    const docs = new Map([[path, readFileSync(path, "utf8")]]);
    const catalog = buildCatalogFromMarkdown("", docs, readMetadataSidecars());
    const entry = catalog.entries.find(item => item.id === "github-lazy9sascha-p-999k-0a1b9ee2")!;
    expect(generateClientConfig(entry, "cursor").config.mcpServers[entry.id]).toEqual({
      command: "/absolute/path/to/999k",
      args: ["stdio-mcp", "--home", "/absolute/path/to/hub-home", "--mailbox", "instinct",
        "--bearer-file", "/absolute/path/to/private-bearer-file"],
    });
  });

  it("keeps 999k setup commands out of the MCP launch config", () => {
    const entry = createEntry({ install: { commands: ["999k init"], env: [], confidence: "low" } });
    expect(generateClientConfig(entry, "cursor").config.mcpServers[entry.id]).toEqual({
      command: "<command>", args: ["<args>"],
    });
  });

  it.each(["localcloud", "lc", "/opt/homebrew/bin/localcloud", "/home/linuxbrew/.linuxbrew/bin/localcloud"])("recognizes %s mcp as a stdio launch command", (command) => {
    const entry = createEntry({ install: { commands: [`${command} mcp`], env: [], confidence: "high" } });
    expect(generateClientConfig(entry, "cursor").config.mcpServers[entry.id]).toEqual({command, args: ["mcp"]});
  });

  it("does not launch the Cursor configuration installer as an MCP server", () => {
    const entry = createEntry({ install: { commands: ["lc mcp install --client cursor"], env: [], confidence: "low" } });
    expect(generateClientConfig(entry, "cursor").config.mcpServers[entry.id]).toEqual({command: "<command>", args: ["<args>"]});
  });

  it("generates runnable LocalCloud stdio JSON from the actual catalog entry and metadata", () => {
    const path = "docs/cloud-platforms--services.md";
    const result = buildCatalogFromMarkdown("", new Map([[path, readFileSync(path, "utf8")]]), readMetadataSidecars());
    const entry = result.entries.find(entry => entry.id === "github-localgcloud-localcloud-cli-46793d77")!;
    expect(entry.links.endpoint).toBeNull();
    expect(entry.links.docs).toBe("https://github.com/LocalGCloud/localcloud-cli#ai-agents--mcp");
    for (const client of ["claude", "cursor", "codex", "vscode"] as const) {
      const generated = generateClientConfig(entry, client);
      expect(JSON.parse(JSON.stringify(generated.config)).mcpServers[entry.id]).toEqual({command: "localcloud", args: ["mcp"]});
      expect(generated.confidence).toBe("high");
    }
  });

  it("generates Claude Desktop stdio config from install command and env", () => {
    const entry = createEntry({
      install: {
        commands: ["npx -y @owner/demo-mcp"],
        env: ["DEMO_API_KEY"],
        confidence: "medium",
      },
    });

    expect(generateClientConfig(entry, "claude")).toMatchObject({
      serverId: "github-owner-demo",
      client: "claude",
      confidence: "medium",
      config: {
        mcpServers: {
          "github-owner-demo": {
            command: "npx",
            args: ["-y", "@owner/demo-mcp"],
            env: {
              DEMO_API_KEY: "<DEMO_API_KEY>",
            },
          },
        },
      },
    });
  });

  it("generates Cursor-like remote HTTP config from endpoint when no install command exists", () => {
    const entry = createEntry({
      links: {
        primary: "https://github.com/owner/demo",
        repo: "https://github.com/owner/demo",
        homepage: null,
        docs: null,
        endpoint: "https://example.com/mcp",
      },
      install: {
        commands: [],
        env: [],
        confidence: "medium",
      },
      transport: ["streamable-http"],
    });

    expect(generateClientConfig(entry, "cursor")).toMatchObject({
      serverId: "github-owner-demo",
      client: "cursor",
      confidence: "medium",
      config: {
        mcpServers: {
          "github-owner-demo": {
            url: "https://example.com/mcp",
          },
        },
      },
    });
  });

  it("falls back when install commands are setup steps instead of launch commands", () => {
    const entry = createEntry({
      install: {
        commands: [
          "git clone https://github.com/owner/demo.git && cd demo && npm install && npm run build",
        ],
        env: [],
        confidence: "low",
      },
    });

    const config = generateClientConfig(entry, "claude");

    expect(config.config).toEqual({
      mcpServers: {
        "github-owner-demo": {
          command: "<command>",
          args: ["<args>"],
        },
      },
    });
    expect(config.notes).toContain(
      "Install commands look like setup steps; provide the server launch command before use."
    );
  });
});


describe("memdsl stdio configuration", () => {
  it("launches memdsl with the configured workspace and read-only scopes", () => {
    const path = "docs/knowledge-management--memory.md";
    const catalog = buildCatalogFromMarkdown("", new Map([[path, readFileSync(path, "utf8")]]), readMetadataSidecars());
    const entry = catalog.entries.find(item => item.id === "github-liyuan1992-memdsl-f130b99c")!;

    for (const client of ["claude", "cursor", "codex", "vscode"] as const) {
      expect(generateClientConfig(entry, client).config.mcpServers[entry.id]).toEqual({
        command: "uvx",
        args: ["--from", "memdsl[mcp]==0.9.2", "memdsl-mcp", "--workspace", "/path/to/workspace",
          "--scopes", "read:summary,read:search"],
      });
    }
  });
});

describe("native install targets", () => {
  const local = createEntry({ install: { commands: ["npx demo-mcp"], env: ["API_KEY"], confidence: "medium" } });
  const remote = createEntry({ links: { ...local.links, endpoint: "https://example.org/mcp" }, transport: ["streamable-http"] });

  it.each(["claude", "cursor", "vscode"] as const)("renders %s local JSON without changing the API object", client => {
    const output = generateClientConfig(local, client);
    const target = { command: "npx", args: ["demo-mcp"], env: { API_KEY: "<API_KEY>" } };
    expect(output.config.mcpServers[local.id]).toEqual(target);
    expect(JSON.parse(output.nativeConfig!.content).mcpServers[local.id]).toEqual(
      client === "vscode" ? { type: "stdio", ...target } : target);
  });

  it("distinguishes Claude connector URLs from desktop JSON and local-only endpoints", () => {
    expect(generateClientConfig(remote, "claude").nativeConfig).toEqual({ format: "url", content: remote.links.endpoint });
    expect(generateClientConfig({ ...remote, links: { ...remote.links, endpoint: "http://localhost:8765/mcp" } },
      "claude").nativeConfig).toBeUndefined();
  });

  it("preserves the Copilot transport and suppresses unsupported Codex SSE", () => {
    for (const transport of ["sse", "streamable-http"] as const) {
      const entry = { ...remote, transport: [transport] };
      const config = generateClientConfig(entry, "vscode").nativeConfig!;
      expect(config.filename).toBe("~/.copilot/mcp-config.json");
      expect(JSON.parse(config.content)).toEqual({ mcpServers: {
        [entry.id]: { type: transport === "sse" ? "sse" : "http", url: entry.links.endpoint },
      } });
      expect(Boolean(generateClientConfig(entry, "codex").nativeConfig)).toBe(transport !== "sse");
    }
  });

  it.each(["claude", "cursor", "codex", "vscode"] as const)("omits placeholder output for %s", client => {
    expect(generateClientConfig(createEntry(), client).nativeConfig).toBeUndefined();
  });
});

describe("Codex native configuration", () => {
  it("adds a copyable MCP TOML section without replacing the legacy JSON object", () => {
    const entry = createEntry({
      links: { primary: "https://example.invalid", repo: null, homepage: null, docs: null,
        endpoint: "https://example.invalid/mcp?first=1&second=2" },
      transport: ["streamable-http"],
    });
    const generated = generateClientConfig(entry, "codex");
    expect(generated.config).toEqual({ mcpServers: {
      [entry.id]: { url: "https://example.invalid/mcp?first=1&second=2" },
    } });
    expect(generated).toHaveProperty("nativeConfig", {
      filename: "config.toml", format: "toml",
      content: '[mcp_servers."github-owner-demo"]\nurl = "https://example.invalid/mcp?first=1&second=2"\n',
    });
    expect(JSON.parse(generateClientConfig(entry, "cursor").nativeConfig!.content)).toEqual(generated.config);
    expect(generated.notes).toContain("Merge this MCP section into config.toml; do not replace the whole file.");
  });

  it("preserves stdio argument boundaries and keeps environment values in the env table", () => {
    const entry = createEntry({
      id: "owner.demo",
      install: { commands: ['node "path with spaces/server.js" --name "two words"'],
        env: ["DEMO.API_KEY"], confidence: "medium" },
    });
    expect(generateClientConfig(entry, "codex")).toHaveProperty("nativeConfig.content",
      '[mcp_servers."owner.demo"]\ncommand = "node"\nargs = ["path with spaces/server.js", "--name", "two words"]\n\n[mcp_servers."owner.demo".env]\n"DEMO.API_KEY" = "<DEMO.API_KEY>"\n');
  });

  it("escapes quotes, newlines and DEL without allowing a second TOML table", () => {
    const entry = createEntry({ id: 'demo"\n[other]',
      links: { primary: "https://example.invalid", repo: null, homepage: null, docs: null,
        endpoint: 'https://example.invalid/"\n\u007f' }, transport: ["streamable-http"] });
    expect(generateClientConfig(entry, "codex")).toHaveProperty("nativeConfig.content",
      '[mcp_servers."demo\\"\\n[other]"]\nurl = "https://example.invalid/\\"\\n\\u007f"\n');
  });

  it("rejects non-scalar Unicode instead of emitting invalid TOML", () => {
    const entry = createEntry({ id: "bad\ud800", install: { commands: ["npx demo"], env: [], confidence: "medium" } });
    expect(() => generateClientConfig(entry, "codex")).toThrow("TOML strings must contain valid Unicode scalar values");
    expect(() => generateClientConfig(entry, "cursor")).not.toThrow();
  });
});


describe("explicit environment metadata", () => {
  it.each([
    { label: "omitted", env: undefined, expected: ["API_KEY"] },
    { label: "empty", env: [], expected: [] },
    { label: "replacement", env: ["CUSTOM_KEY"], expected: ["CUSTOM_KEY"] },
  ])("honors $label environment overrides in generated installs", ({ env, expected }) => {
    const markdown = "## Development\n- [Example](https://github.com/example/mcp): Install `npx example-mcp`. Optional API_KEY.";
    const inferred = buildCatalogFromMarkdown(markdown, new Map()).entries[0];
    expect(inferred.install.env).toEqual(["API_KEY"]);
    const entry = buildCatalogFromMarkdown(markdown, new Map(), new Map([
      [inferred.id, { install: { env } }],
    ])).entries[0];
    expect(entry.install.env).toEqual(expected);
    const config = generateClientConfig(entry, "claude").config.mcpServers[entry.id];
    expect("env" in config ? config.env : undefined).toEqual(
      expected.length ? Object.fromEntries(expected.map(name => [name, `<${name}>`])) : undefined,
    );
  });
});
