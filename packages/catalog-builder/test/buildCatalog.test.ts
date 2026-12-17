import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";
import type { FormatsPlugin } from "ajv-formats";
import { Ajv2020 as Ajv } from "ajv/dist/2020.js";
import { buildCatalogFromMarkdown } from "../src/buildCatalog.js";
import { generateClientConfig } from "../../config-generator/src/generateConfig.js";
import { slugFromUrl } from "../src/parseMarkdown.js";
import type { RemoteProbeResult } from "../src/remoteProbe.js";
import type { CatalogMetadataOverride } from "../src/types.js";

const require = createRequire(import.meta.url);
const addFormats = require("ajv-formats") as FormatsPlugin;

describe("buildCatalogFromMarkdown", () => {
  it("keeps a single claimed listing across multiple reviewed repository moves", () => {
    const current = "https://gitlab.com/team/server";
    const previousProjectUrls = ["https://github.com/team/old", "https://github.com/team/server"];
    const metadata = new Map([[slugFromUrl(current), {
      source: { projectUrl: current, previousProjectUrls },
      community: { claimed: true, maintainedBy: ["@team"] },
    }]]);
    const markdown = `## Demo\n- [Server](${current}): A moved MCP server.`;
    const { entries } = buildCatalogFromMarkdown(markdown, new Map(), metadata);
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({
      id: slugFromUrl(current), previousIds: previousProjectUrls.map(slugFromUrl),
      community: { claimed: true, maintainedBy: ["@team"] },
    });
  });

  it("rejects self redirects, live IDs, duplicate owners and leftover sidecars", () => {
    const a = "https://example.com/a";
    const b = "https://example.com/b";
    const old = "https://example.com/old";
    const markdown = `## Demo\n- [A](${a}): First server.\n- [B](${b}): Second server.`;
    const build = (moves: string[][]) => buildCatalogFromMarkdown(markdown, new Map(),
      new Map(moves.map(([url, previous]) => [slugFromUrl(url), previous
        ? { source: { projectUrl: url, previousProjectUrls: [previous] } } : {}])));
    for (const moves of [[[a, a]], [[a, b]], [[a, old], [b, old]], [[a, old], [old]]]) {
      expect(() => build(moves)).toThrow(/profile migration/);
    }
  });

  it("builds README entries and flags missing docs mirrors", () => {
    const readme = [
      "## 🔎 Search",
      "- [owner/search-mcp](https://github.com/owner/search-mcp): Search tool.",
      "- [Only README](https://github.com/owner/only-readme): Missing mirror.",
    ].join("\n");

    const docs = new Map([
      [
        "docs/search.md",
        [
          "## 🔎 Search",
          "- [owner/search-mcp](https://github.com/owner/search-mcp): Search tool.",
        ].join("\n"),
      ],
    ]);

    const result = buildCatalogFromMarkdown(readme, docs);

    expect(result.entries).toHaveLength(2);
    expect(result.entries[0]?.id).toMatch(/^github-owner-search-mcp-[a-f0-9]{8}$/);
    expect(result.entries[0]?.source.docsPath).toBe("docs/search.md");
    expect(result.entries[0]?.source).toMatchObject({
      readmePath: "README.md",
      featuredInReadme: true,
    });
    expect(result.errors).toEqual([
      {
        code: "missing_docs_mirror",
        message: "Entry is present in README.md but missing from docs/search.md",
        entryId: expect.stringMatching(/^github-owner-only-readme-[a-f0-9]{8}$/),
        sourcePath: "README.md",
        line: 3,
      },
    ]);
  });

  it("uses docs as the primary catalog source and keeps README-only entries as featured supplements", () => {
    const readme = [
      "## 🔎 Search",
      "- [Featured](https://github.com/owner/featured): Featured in README.",
      "- [README Only](https://github.com/owner/readme-only): Missing mirror.",
    ].join("\n");
    const docs = new Map([
      [
        "docs/search.md",
        [
          "## 🔎 Search",
          "- [Featured](https://github.com/owner/featured): Full docs entry.",
          "- [Docs Only](https://github.com/owner/docs-only): Archived docs entry.",
        ].join("\n"),
      ],
    ]);

    const result = buildCatalogFromMarkdown(readme, docs);

    expect(result.entries.map((entry) => entry.name)).toEqual([
      "Featured",
      "Docs Only",
      "README Only",
    ]);
    expect(result.entries.map((entry) => entry.source)).toEqual([
      {
        readmePath: "README.md",
        docsPath: "docs/search.md",
        featuredInReadme: true,
      },
      {
        readmePath: null,
        docsPath: "docs/search.md",
        featuredInReadme: false,
      },
      {
        readmePath: "README.md",
        docsPath: null,
        featuredInReadme: true,
      },
    ]);
    expect(result.errors).toEqual([
      {
        code: "missing_docs_mirror",
        message: "Entry is present in README.md but missing from docs/search.md",
        entryId: expect.stringMatching(/^github-owner-readme-only-[a-f0-9]{8}$/),
        sourcePath: "README.md",
        line: 3,
      },
    ]);
  });

  it("flags duplicate URLs", () => {
    const readme = [
      "## 🔎 Search",
      "- [First](https://example.com/mcp): First entry.",
      "- [Second](https://example.com/mcp): Second entry.",
    ].join("\n");

    const result = buildCatalogFromMarkdown(readme, new Map());

    expect(result.errors.some((error) => error.code === "duplicate_url")).toBe(true);
  });

  it("sets source.docsPath to null when a category has no docs mapping", () => {
    const readme = [
      "## Experimental",
      "- [Experimental MCP](https://example.com/experimental-mcp): Experimental server.",
    ].join("\n");

    const result = buildCatalogFromMarkdown(readme, new Map());

    expect(result.entries).toHaveLength(1);
    expect(result.entries[0]?.source.docsPath).toBeNull();
    expect(result.errors).toEqual([]);
  });

  it("uses homepage instead of repo for non-GitHub entries", () => {
    const readme = [
      "## Experimental",
      "- [Hosted MCP](https://example.com/hosted-mcp): Hosted server.",
    ].join("\n");

    const result = buildCatalogFromMarkdown(readme, new Map());

    expect(result.entries[0]?.links).toMatchObject({
      primary: "https://example.com/hosted-mcp",
      repo: null,
      homepage: "https://example.com/hosted-mcp",
    });
  });

  it("adds a hosted server's repository without changing its primary URL or profile id", () => {
    const projectUrl = "https://example.com/hosted-mcp";
    const id = slugFromUrl(projectUrl);
    const readme = [
      "## Experimental",
      `- [Hosted MCP](${projectUrl}): Hosted service with a separate integration repository.`,
    ].join("\n");

    const result = buildCatalogFromMarkdown(readme, new Map(), new Map([
      [id, {
        links: {
          repo: "https://github.com/owner/integration-toolkit",
          docs: "https://example.com/docs/mcp",
          endpoint: "https://app.example.com/mcp",
        },
      }],
    ]));

    expect(result.entries).toHaveLength(1);
    expect(result.entries[0]?.id).toBe(id);
    expect(result.entries[0]?.links).toEqual({
      primary: projectUrl,
      repo: "https://github.com/owner/integration-toolkit",
      homepage: projectUrl,
      docs: "https://example.com/docs/mcp",
      endpoint: "https://app.example.com/mcp",
    });
    expect(result.errors).toEqual([]);
  });

  it("extracts only URLs that look like remote MCP endpoints", () => {
    const readme = [
      "## Experimental",
      [
        "- [Awesome MCP](https://github.com/owner/awesome):",
        "See [catalog](https://awesome-mcp.tools),",
        "Endpoint: `https://awesome-mcp.tools/mcp`.",
      ].join(" "),
      [
        "- [Post For Me](https://github.com/owner/postforme):",
        "Get started at [postforme.dev](https://www.postforme.dev),",
        "then access our [hosted server](https://mcp.postforme.dev).",
      ].join(" "),
      "- [Docs Only](https://github.com/owner/docs-only): Read docs at https://docs.example.com/setup.",
    ].join("\n");

    const result = buildCatalogFromMarkdown(readme, new Map());

    expect(result.entries.map((entry) => entry.links.endpoint)).toEqual([
      "https://awesome-mcp.tools/mcp",
      "https://mcp.postforme.dev",
      null,
    ]);
  });

  it("reports malformed docs mirror URLs without crashing the build", () => {
    const readme = [
      "## 🔎 Search",
      "- [Valid](https://example.com/mcp): Valid server.",
    ].join("\n");
    const docs = new Map([
      [
        "docs/search.md",
        [
          "## 🔎 Search",
          "- [Bad](notaurl): Bad mirror entry.",
          "- [Valid](https://example.com/mcp): Valid server.",
        ].join("\n"),
      ],
    ]);

    const result = buildCatalogFromMarkdown(readme, docs);

    expect(result.entries).toHaveLength(1);
    expect(result.errors).toEqual([
      {
        code: "parse_error",
        message: "Invalid URL",
        sourcePath: "docs/search.md",
        line: 2,
      },
    ]);
  });

  it("infers install, auth, client, tool, and license metadata from descriptions", () => {
    const readme = [
      "## Experimental",
      [
        "- [Metadata MCP](https://example.com/metadata-mcp):",
        "Run `npx metadata-mcp` with API_KEY against any URL for OAuth-enabled Claude usage.",
        "Includes 13 tools for managing assets under MIT license.",
      ].join(" "),
    ].join("\n");

    const result = buildCatalogFromMarkdown(readme, new Map());
    const entry = result.entries[0];

    expect(entry?.install.commands).toEqual(["npx metadata-mcp"]);
    expect(entry?.install.env).toEqual(["API_KEY"]);
    expect(entry?.install.confidence).toBe("medium");
    expect(entry?.transport).toEqual(["unknown"]);
    expect(entry?.auth.type).toBe("oauth");
    expect(entry?.clients).toEqual(["Claude"]);
    expect(entry?.tools).toEqual({
      count: 13,
      names: [],
      source: "self_reported",
    });
    expect(entry?.license).toBe("MIT");
  });

  it.each([
    { commands: ["pip install demo"], endpoint: null, ready: false },
    { commands: ["npx wrangler deploy"], endpoint: null, ready: false },
    { commands: ["npx demo login"], endpoint: "https://example.org/mcp", ready: true },
    { commands: ["npx demo init", "npx demo start"], endpoint: null, ready: true },
    { commands: ["node /absolute/path/to/server.js"], endpoint: null, ready: false },
    { commands: [], endpoint: "https://example.org/{tenant}/mcp", ready: false },
    { commands: ["docker run ghcr.io/example/server"], endpoint: null, ready: false },
    { commands: ["docker run --rm -i ghcr.io/example/server"], endpoint: null, ready: true },
  ])("derives installReady from launch or endpoint: $commands", ({ commands, endpoint, ready }) => {
    const url = "https://github.com/owner/demo";
    const metadata: CatalogMetadataOverride = {
      links: { endpoint }, transport: [endpoint ? "streamable-http" : "stdio"],
      install: { commands, confidence: "medium" },
    };
    const result = buildCatalogFromMarkdown(`## Experimental\n- [Demo](${url}): Demo server.`,
      new Map(), new Map([[slugFromUrl(url), metadata]]));
    expect(result.entries[0].installReady).toBe(ready);
  });

  it("distinguishes stdio docs from an additional hosted MCP endpoint", () => {
    const url = "https://example.org/docs/mcp";
    const build = (label: string) => buildCatalogFromMarkdown(
      `## Experimental\n- [Demo](https://github.com/owner/demo): Transport: stdio. ${label} ${url}`,
      new Map()).entries[0];
    expect(build("Docs:").links).toMatchObject({ docs: url, endpoint: null });
    expect(build("Hosted endpoint at")).toMatchObject({
      transport: ["stdio", "streamable-http"], links: { endpoint: url },
    });
  });

  it("does not probe a declared documentation page unless it is explicitly an endpoint", () => {
    const docs = "https://service.test/docs/mcp";
    const url = "https://github.com/owner/service";
    const build = (endpoint?: string) => buildCatalogFromMarkdown(
      `## Experimental\n- [Service](${url}): Streamable HTTP. Docs: ${docs}`,
      new Map(), new Map([[slugFromUrl(url), { links: { docs, endpoint } }]])).entries[0];
    expect(build().links.endpoint).toBeNull();
    expect(build(docs).links.endpoint).toBe(docs);
  });

  it("does not fall back to a Glama listing for an incomplete docker command", () => {
    const result = buildCatalogFromMarkdown([
      "## Experimental",
      "- [Demo](https://github.com/owner/demo): stdio. `docker run --network=none`. [Glama](https://glama.ai/mcp/servers/owner/demo)",
    ].join("\n"), new Map());
    expect(result.entries[0].links.endpoint).toBeNull();
    expect(result.entries[0].installReady).toBe(false);
  });

  it("applies sidecar metadata over markdown inference", () => {
    const projectUrl = "https://github.com/owner/plain-mcp";
    const id = slugFromUrl(projectUrl);
    const readme = [
      "## Experimental",
      `- [Plain MCP](${projectUrl}): Plain server entry without install metadata.`,
    ].join("\n");

    const result = buildCatalogFromMarkdown(readme, new Map(), new Map([
      [
        id,
        {
          description: "Structured sidecar description.",
          category: "Monitoring & Observability",
          links: {
            docs: "https://docs.example.com/plain-mcp",
          },
          install: {
            commands: ["npx -y plain-mcp"],
            env: ["PLAIN_API_KEY"],
            confidence: "medium",
          },
          transport: ["stdio"],
          auth: {
            type: "api-key",
            notes: ["Submitted through the add-server issue form."],
          },
          clients: ["Claude Desktop", "Cursor"],
          tools: {
            count: 2,
            names: ["inspect_project", "summarize_incidents"],
            source: "self_reported",
          },
          license: "MIT",
          verification: {
            status: "verified",
            notes: ["Maintainer relationship verified in #42."],
          },
          community: {
            maintainedBy: ["@owner"],
            verifiedBy: ["TensorBlock"],
            claimed: true,
          },
        },
      ],
    ]));
    const entry = result.entries[0];

    expect(entry?.description).toBe("Structured sidecar description.");
    expect(entry?.category).toBe("Monitoring & Observability");
    expect(entry?.links.docs).toBe("https://docs.example.com/plain-mcp");
    expect(entry?.install).toEqual({
      commands: ["npx -y plain-mcp"],
      env: ["PLAIN_API_KEY"],
      confidence: "medium",
    });
    expect(entry?.transport).toEqual(["stdio"]);
    expect(entry?.auth).toEqual({
      type: "api-key",
      notes: ["Submitted through the add-server issue form."],
    });
    expect(entry?.clients).toEqual(["Claude Desktop", "Cursor"]);
    expect(entry?.tools).toEqual({
      count: 2,
      names: ["inspect_project", "summarize_incidents"],
      source: "self_reported",
    });
    expect(entry?.license).toBe("MIT");
    expect(entry?.installReady).toBe(true);
    expect(entry?.verifiedAt).toBeNull();
    expect(entry?.verification).toEqual({
      status: "verified",
      notes: ["Maintainer relationship verified in #42."],
    });
    expect(entry?.community).toEqual({
      maintainedBy: ["@owner"],
      verifiedBy: ["TensorBlock"],
      claimed: true,
    });
  });

  it("attaches source update metadata from the entry location", () => {
    const projectUrl = "https://github.com/owner/tracked-mcp";
    const id = slugFromUrl(projectUrl);
    const readme = [
      "## 🔎 Search",
      `- [Tracked MCP](${projectUrl}): Search tool.`,
    ].join("\n");
    const docs = new Map([
      [
        "docs/search.md",
        [
          "## 🔎 Search",
          `- [Tracked MCP](${projectUrl}): Search tool.`,
        ].join("\n"),
      ],
    ]);

    const result = buildCatalogFromMarkdown(readme, docs, new Map([
      [
        id,
        {
          verification: {
            status: "verified",
          },
        },
      ],
    ]), new Map([
      [
        "docs/search.md:2",
        {
          lastUpdatedAt: "2026-06-18T12:34:56.000Z",
        },
      ],
    ]));

    expect(result.entries[0]?.source.lastUpdatedAt).toBe("2026-06-18T12:34:56.000Z");
    expect(result.entries[0]?.verifiedAt).toBe("2026-06-18T12:34:56.000Z");
  });

  it("builds entries that validate against the catalog schema", () => {
    const readme = [
      "## Experimental",
      "- [Schema MCP](https://example.com/schema-mcp): Schema-valid server.",
    ].join("\n");
    const schema = JSON.parse(readFileSync("schemas/server.schema.json", "utf8"));
    const ajv = new Ajv({ strict: false });
    addFormats(ajv);
    const validate = ajv.compile(schema);

    const result = buildCatalogFromMarkdown(readme, new Map());

    expect(validate(result.entries[0])).toBe(true);
    expect(validate.errors).toBeNull();
  });
});

describe("remote probe catalog integration", () => {
  const projectUrl = "https://example.com/remote-project";
  const id = slugFromUrl(projectUrl);
  const endpoint = "https://example.com/mcp";
  const verifiedAt = "2026-12-10T01:00:00.000Z";
  const checkedAt = "2026-12-12T01:00:00.000Z";
  const note = "Remote MCP handshake and tools/list verified by TensorBlock MCP Index.";
  const readme = `## Experimental\n- [Remote MCP](${projectUrl}): Run \`npx remote-mcp\`.`;
  const metadata: CatalogMetadataOverride = { links: { endpoint }, transport: ["stdio", "unknown"] };
  const verified: RemoteProbeResult = {
    endpoint, status: "verified", checkedAt, verifiedAt: checkedAt, previouslyVerified: false,
    consecutiveFailures: 0, transportDetected: "streamable-http", authDetected: "unknown", toolNames: ["list/items"],
  };
  const build = (result: RemoteProbeResult, overrides: CatalogMetadataOverride = {}, useDocs = false) => {
    const docs = useDocs ? new Map([["docs/demo.md", readme]]) : new Map();
    return buildCatalogFromMarkdown(readme, docs, new Map([[id, { ...metadata, ...overrides }]]),
      new Map(), new Map([[id, result]])).entries[0];
  };

  it.each([false, true])("merges positive results after sidecars and before derived fields (docs=%s)", (useDocs) => {
    const result = build(verified, { verification: { status: "self_reported", notes: [note, "Maintainer note."] } }, useDocs);
    expect(result).toMatchObject({
      links: { endpoint },
      transport: ["stdio", "streamable-http"],
      auth: { type: "none" },
      tools: { count: 1, names: ["list/items"], source: "verified" },
      verification: { status: "verified", notes: [note, "Maintainer note."] },
      health: { endpointReachable: true, lastCheckedAt: checkedAt },
      verifiedAt: checkedAt,
      installReady: true,
    });
    const ajv = new Ajv();
    addFormats(ajv);
    expect(ajv.compile(JSON.parse(readFileSync("schemas/server.schema.json", "utf8")))(result)).toBe(true);
  });

  it("reports only fresh matching handshakes on the selected remote target", () => {
    const remote: CatalogMetadataOverride = {
      transport: ["streamable-http"], install: { commands: ["npx example setup"], confidence: "medium" },
    };
    const current = { ...verified, checkedAt: new Date().toISOString() };
    const notes = (result: RemoteProbeResult, overrides = remote) =>
      generateClientConfig(build(result, overrides), "cursor").notes.join(" ");
    expect(notes(current)).toContain("tools/list passed");
    expect(notes(current, {})).not.toContain("handshake");
    expect(notes({ ...current, endpoint: endpoint + "/old" })).not.toContain("handshake");
    expect(notes({ ...current, checkedAt: "2020-01-01T00:00:00Z" })).not.toContain("passed");
    expect(notes({ ...current, status: "auth_required" })).toContain("not verified");
    const failed = { ...current, status: "unreachable" as const, previouslyVerified: true, consecutiveFailures: 1 };
    expect(notes(failed)).toContain("handshake failed");
    expect(notes({ ...failed, httpStatus: 402 })).toContain("requested payment");
    expect(notes({ ...failed, httpStatus: 429 })).toContain("rate-limited");
    expect(notes({ ...failed, httpStatus: 503 })).toContain("temporary");
    expect(notes({ ...failed, httpStatus: 404 })).toContain("404");
    expect(notes({ ...failed, httpStatus: 308 })).toContain("redirected");
    expect(build(failed, remote).installReady).toBe(false);
    expect(build(failed).installReady).toBe(true);
  });

  it("records authentication without replacing explicit auth or manual verification", () => {
    const result: RemoteProbeResult = { ...verified, status: "auth_required", authDetected: "oauth", previouslyVerified: true };
    expect(build(result, { verification: { status: "self_reported" } })).toMatchObject({
      auth: { type: "oauth" },
      verification: { status: "partial" },
      health: { endpointReachable: true, lastCheckedAt: checkedAt },
      verifiedAt: null,
    });
    expect(build(result, { auth: { type: "api-key" }, verification: { status: "verified" } })).toMatchObject({
      auth: { type: "api-key" },
      verification: { status: "verified" },
    });
    expect(build(verified, { auth: { type: "bearer" }, tools: { count: 7 } }).auth.type).toBe("bearer");
    expect(build({ ...verified, toolNames: [] }, { tools: { count: 7 } }).tools.count).toBe(7);
  });

  it("retains the last successful check through two failures and downgrades on the third", () => {
    const failed: RemoteProbeResult = { ...verified, status: "unreachable", previouslyVerified: true, verifiedAt, consecutiveFailures: 2 };
    expect(build(failed)).toMatchObject({
      verification: { status: "verified" },
      verifiedAt,
      health: { endpointReachable: false, lastCheckedAt: checkedAt },
    });
    const third = { ...failed, consecutiveFailures: 3, transportDetected: null };
    expect(build(third)).toMatchObject({ verification: { status: "failing" }, verifiedAt: null });
    expect(build(third, { verification: { status: "verified" } }).verification.status).toBe("verified");
    expect(build({ ...third, previouslyVerified: false }, { verification: { status: "self_reported" } })).toMatchObject({
      verification: { status: "self_reported" },
      health: { endpointReachable: false, lastCheckedAt: checkedAt },
    });
  });

  it("ignores blocked endpoints and results for a superseded endpoint", () => {
    for (const result of [{ ...verified, status: "blocked_ssrf" as const }, { ...verified, endpoint: "https://old.example.com/mcp" }]) {
      expect(build(result, { verification: { status: "self_reported" } })).toMatchObject({
        verification: { status: "self_reported" },
        health: { endpointReachable: null, lastCheckedAt: null },
      });
    }
  });
});
