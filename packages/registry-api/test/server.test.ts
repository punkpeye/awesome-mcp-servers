import { once } from "node:events";
import { request as httpRequest } from "node:http";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { CatalogEntry } from "../../catalog-builder/src/types.js";
import { createRegistryApiServer, loadBuildInfo, parseBulkReadBackoff, parseRequireApiKey, type BuildInfo } from "../src/server.js";
import { hashRegistryKey, type UsageObservation } from "../src/usageObservation.js";
import { loadWebsiteAccess, type WebsiteAccess } from "../src/websiteAccess.js";

const catalog: CatalogEntry[] = [
  {
    id: "postgres-mcp",
    name: "Postgres MCP",
    description: "Query PostgreSQL databases from agents.",
    category: "Databases",
    source: {
      readmePath: null,
      docsPath: "docs/databases.md",
      featuredInReadme: false,
    },
    links: {
      primary: "https://github.com/example/postgres-mcp",
      repo: "https://github.com/example/postgres-mcp",
      homepage: null,
      docs: null,
      endpoint: null,
    },
    install: {
      commands: ["npx postgres-mcp"],
      env: ["DATABASE_URL"],
      confidence: "high",
    },
    transport: ["stdio"],
    auth: {
      type: "api-key",
      notes: [],
    },
    clients: [],
    tools: {
      count: null,
      names: [],
      source: "unknown",
    },
    license: "unknown",
    installReady: true,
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
  },
];

type CatalogEntryOverrides = Partial<Omit<CatalogEntry, "source" | "links">> & {
  source?: Partial<CatalogEntry["source"]>;
  links?: Partial<CatalogEntry["links"]>;
};

const catalogEntry = (overrides: CatalogEntryOverrides): CatalogEntry => ({
  ...catalog[0],
  ...overrides,
  source: {
    ...catalog[0].source,
    ...overrides.source,
  },
  links: {
    ...catalog[0].links,
    ...overrides.links,
  },
});

const servers: Array<ReturnType<typeof createRegistryApiServer>> = [];

afterEach(async () => {
  await Promise.all(servers.splice(0).map((server) => new Promise<void>((resolve, reject) => {
    server.closeAllConnections();
    server.close((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  })));
});

describe("registry API server", () => {
  const apiKey = `tbr_${"a".repeat(43)}`;
  const authorization = `Bearer ${apiKey}`;

  it.each([false, true])("rejects malformed request URLs without stopping the server (enforcement=%s)", async (requireApiKey) => {
    const observation = { validateAndRecord: vi.fn(), log: vi.fn() };
    const baseUrl = await startServer(catalog, undefined, undefined, observation, requireApiKey);
    const result = await new Promise<{ status: number | undefined; body: string }>((resolve, reject) => {
      const req = httpRequest(baseUrl, { path: "//invalid.example%2f.." }, (res) => {
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => { body += chunk; });
        res.on("end", () => resolve({ status: res.statusCode, body }));
        res.on("error", reject);
      });
      req.setTimeout(1000, () => req.destroy(new Error("Malformed request timed out")));
      req.on("error", reject);
      req.end();
    });
    expect(result.status).toBe(400);
    expect(JSON.parse(result.body).error.message).toBe("Invalid request URL");
    expect((await fetch(baseUrl + "/health")).status).toBe(200);
    expect(observation.validateAndRecord).not.toHaveBeenCalled();
  });

  it("requires keys only for data routes when enforcement is enabled", async () => {
    const observation = { validateAndRecord: vi.fn().mockResolvedValue(true), log: vi.fn() };
    const baseUrl = await startServer(catalog, undefined, undefined, observation, true);
    for (const path of ["/v1/servers", "/v1/servers/recent", "/v1/servers/updated", "/v1/servers/postgres-mcp", "/v1/servers/missing", "/v1/servers/postgres-mcp/install-config?client=codex&format=toml"]) {
      const response = await fetch(baseUrl + path);
      expect(response.status).toBe(401);
      expect(response.headers.get("cache-control")).toBe("private, no-store");
      expect(response.headers.get("www-authenticate")).toContain("Bearer");
      expect(await response.text()).toContain("https://www.tensorblock.co/mcp/api-keys");
    }
    expect(observation.validateAndRecord).not.toHaveBeenCalled();
    expect(observation.log).toHaveBeenCalledWith({ route: "search", status: 401, records: 0, keyed: false, website: false });
    for (const malformed of ["", "Basic x", `Bearer TBW_${"b".repeat(43)}`, `Bearer tbw_${"b".repeat(43)}`]) {
      expect((await fetch(baseUrl + "/v1/servers", { headers: { authorization: malformed } })).status).toBe(401);
    }
    expect(observation.validateAndRecord).not.toHaveBeenCalled();
    for (const path of ["/", "/v1", "/health", "/robots.txt", "/v1/categories", "/servers/postgres-mcp", "/servers/postgres-mcp/badge.svg", "/v1/servers/postgres-mcp/badge.svg"]) {
      expect((await fetch(baseUrl + path)).status).toBe(200);
    }
    expect((await fetch(baseUrl + "/v1/servers", { method: "OPTIONS" })).status).toBe(204);
    expect((await fetch(baseUrl + "/v1/servers", { headers: { authorization } })).status).toBe(200);
    observation.validateAndRecord.mockResolvedValue(false);
    expect((await fetch(baseUrl + "/v1/servers", { headers: { authorization } })).status).toBe(401);
    observation.validateAndRecord.mockRejectedValue(new Error("private service detail"));
    expect((await fetch(baseUrl + "/v1/servers", { headers: { authorization } })).status).toBe(503);
  });

  it("refuses enforcement without a validator instead of starting open", () => {
    expect(() => createRegistryApiServer({ catalog, loadedAt: "test", build: { commitSha: null, builtAt: null }, requireApiKey: true }))
      .toThrow("Mandatory Registry keys require usage validation");
  });

  it("accepts only explicit enforcement settings", () => {
    expect(parseRequireApiKey(undefined)).toBe(false);
    expect(parseRequireApiKey("false")).toBe(false);
    expect(parseRequireApiKey("true")).toBe(true);
    for (const value of ["", "1", "True", "true ", "FALSE"]) {
      expect(() => parseRequireApiKey(value)).toThrow("REGISTRY_REQUIRE_API_KEY must be true or false");
    }
  });

  it("only serves the SEO projection to authenticated website builds", async () => {
    const path = "/internal/website-seo";
    const secret = `tbw_${"b".repeat(43)}`;
    const headers = { authorization: `Bearer ${secret}` };
    expect((await fetch(await startServer(catalog) + path, { headers })).status).toBe(404);
    const website = loadWebsiteAccess({ REGISTRY_WEBSITE_SECRET: secret });
    const entry = catalogEntry({ previousIds: ["original-12345678"], source: { lastUpdatedAt: "2026-12-11" } });
    const base = await startServer([entry], undefined, undefined, undefined, false, website);
    for (const bad of [undefined, { authorization }, { authorization: `Bearer tbw_${"x".repeat(43)}` }]) {
      expect((await fetch(base + path, { headers: bad })).status).toBe(401);
    }
    const response = await fetch(base + path, { headers });
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect(await response.json()).toEqual([{
      id: entry.id, previousIds: entry.previousIds, name: entry.name, category: entry.category, description: entry.description,
      transport: entry.transport, lastUpdatedAt: "2026-12-11", auth: { type: "api-key" },
      install: { confidence: "high" },
      links: { primary: entry.links.primary, repo: entry.links.repo, homepage: null, docs: null },
    }]);
  });

  it("serves bounded website reads without calling Forge, but rejects forged proxy credentials", async () => {
    const secret = `tbw_${"b".repeat(43)}`;
    const observation = { validateAndRecord: vi.fn().mockRejectedValue(new Error("Forge unavailable")), log: vi.fn() };
    const website = loadWebsiteAccess({ REGISTRY_WEBSITE_SECRET: secret }, () => 0);
    const baseUrl = await startServer(catalog, undefined, undefined, observation, true, website);
    const headers = { authorization: `Bearer ${secret}`, "x-registry-website-client": "a".repeat(64) };
    for (const path of ["/v1/servers", "/v1/servers/recent", "/v1/servers/updated", "/v1/servers/postgres-mcp", "/v1/servers/postgres-mcp/install-config"]) {
      const response = await fetch(baseUrl + path, { headers });
      expect(response.status).toBe(200);
      expect(response.headers.get("cache-control")).toBe("private, no-store");
    }
    expect(observation.validateAndRecord).not.toHaveBeenCalled();
    const forgedHeaders: Record<string, string>[] = [{ "x-registry-website-client": "a".repeat(64) }, { authorization: headers.authorization }, { ...headers, authorization: `Bearer tbw_${"c".repeat(43)}` }];
    for (const bad of forgedHeaders) {
      expect((await fetch(baseUrl + "/v1/servers", { headers: bad })).status).toBe(401);
    }
    for (let i = 0; i < 28; i++) await fetch(baseUrl + "/v1/servers/postgres-mcp", { headers });
    const limited = await fetch(baseUrl + "/v1/servers/postgres-mcp/install-config", { headers });
    expect(limited.status).toBe(429);
    expect(limited.headers.get("retry-after")).toBe("60");
    expect(limited.headers.get("cache-control")).toBe("private, no-store");
    expect(limited.headers.get("vary")).toBe("Authorization");
    expect(observation.log).toHaveBeenCalledWith({ route: "search", status: 200, records: 1, keyed: true, website: true });
    expect(observation.log).toHaveBeenCalledWith({ route: "install_config", status: 429, records: 0, keyed: true, website: true });
    expect((await fetch(baseUrl + "/v1/servers/postgres-mcp", { headers: { ...headers, "x-registry-website-client": "b".repeat(64) } })).status).toBe(200);
    expect(observation.validateAndRecord).not.toHaveBeenCalled();
  });

  it("leaves anonymous reads available and logs only bounded usage fields", async () => {
    const observation = { validateAndRecord: vi.fn(), log: vi.fn() };
    const baseUrl = await startServer(catalog, undefined, undefined, observation);
    const response = await fetch(`${baseUrl}/v1/servers?query=postgres`);
    expect(response.status).toBe(200);
    expect(response.headers.get("vary")).toBe("Authorization");
    expect(observation.validateAndRecord).not.toHaveBeenCalled();
    expect(observation.log).toHaveBeenCalledWith({ route: "search", status: 200, records: 1, keyed: false, website: false });
  });

  it.each([
    ["/v1/servers", "search", 1],
    ["/v1/servers?query=no-such-result", "search", 0],
    ["/v1/servers/recent", "recent", 1],
    ["/v1/servers/updated", "updated", 1],
    ["/v1/servers/postgres-mcp", "profile", 1],
    ["/v1/servers/postgres-mcp/install-config", "install_config", 1],
    ["/v1/servers/postgres-mcp/install-config?client=codex&format=toml", "install_config", 1],
  ])("records keyed results for %s without caching credentials", async (path, route, records) => {
    const observation = { validateAndRecord: vi.fn().mockResolvedValue(true), log: vi.fn() };
    const baseUrl = await startServer(catalog, undefined, undefined, observation);
    const response = await fetch(`${baseUrl}${path}`, { headers: { authorization } });
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect(observation.validateAndRecord).toHaveBeenCalledTimes(1);
    expect(observation.validateAndRecord).toHaveBeenCalledWith({ key_hash: hashRegistryKey(authorization), route, status: 200, records });
    expect(JSON.stringify(observation.log.mock.calls)).not.toContain(apiKey);
  });

  it.each(["/v1/servers", "/v1/servers/postgres-mcp", "/v1/servers/postgres-mcp/install-config?client=codex&format=toml"])("withholds %s on account quota refusal", async path => {
    const observation = { validateAndRecord: vi.fn().mockResolvedValue({ limit: "daily_records", retryAfter: 42 }), log: vi.fn() };
    const baseUrl = await startServer(catalog, undefined, undefined, observation);
    const response = await fetch(baseUrl + path, { headers: { authorization } });
    expect(response.status).toBe(429);
    expect(response.headers.get("retry-after")).toBe("42");
    const body = await response.text();
    expect(body).toContain("https://www.tensorblock.co/mcp/api-keys");
    expect(body).not.toContain("postgres");
    expect(observation.log).toHaveBeenCalledWith(expect.objectContaining({ records: 0, status: 429 }));
  });

  it("rejects malformed, revoked and unavailable credentials without anonymous fallback", async () => {
    const observation = { validateAndRecord: vi.fn().mockResolvedValue(false), log: vi.fn() };
    const baseUrl = await startServer(catalog, undefined, undefined, observation);
    expect((await fetch(`${baseUrl}/v1/servers`, { headers: { authorization: "Bearer wrong" } })).status).toBe(401);
    expect(observation.validateAndRecord).not.toHaveBeenCalled();
    expect((await fetch(`${baseUrl}/v1/servers`, { headers: { authorization } })).status).toBe(401);
    observation.validateAndRecord.mockRejectedValue(new Error("secret internal detail"));
    const failed = await fetch(`${baseUrl}/v1/servers`, { headers: { authorization } });
    expect(failed.status).toBe(503);
    expect(await failed.text()).not.toContain("secret internal detail");
    expect((await fetch(`${baseUrl}/v1/servers`)).status).toBe(200);
  });

  it("does not involve the key service for public surfaces or disabled observation", async () => {
    const observation = { validateAndRecord: vi.fn(), log: vi.fn() };
    const baseUrl = await startServer(catalog, undefined, undefined, observation);
    for (const path of ["/health", "/v1", "/v1/categories", "/servers/postgres-mcp", "/v1/servers/postgres-mcp/badge.svg"]) {
      expect((await fetch(`${baseUrl}${path}`, { headers: { authorization: "Bearer wrong" } })).status).toBe(200);
    }
    expect(observation.validateAndRecord).not.toHaveBeenCalled();
    expect(observation.log).not.toHaveBeenCalled();
    const disabledUrl = await startServer();
    expect((await fetch(`${disabledUrl}/v1/servers`, { headers: { authorization: "Bearer wrong" } })).status).toBe(200);
  });

  const bulkHeaders = {
    "x-forwarded-host": "mcp-index.tensorblock.co",
    "user-agent": "ExampleCollector/1.0",
    "x-real-ip": "192.0.2.9",
  };
  const bulkConfig = (until: string) => JSON.stringify({
    ips: [bulkHeaders["x-real-ip"]],
    userAgent: bulkHeaders["user-agent"],
    until,
  });
  const detail = "/v1/servers/postgres-mcp";

  it("only backs off profile and install reads matching the confirmed source", async () => {
    const until = new Date(Date.now() + 60_000).toISOString();
    const baseUrl = await startServer(catalog, undefined, bulkConfig(until));

    for (const path of [detail, `${detail}/install-config?client=codex&format=toml`]) {
      const response = await fetch(`${baseUrl}${path}`, { headers: bulkHeaders });
      expect(response.status).toBe(429);
      expect(Number(response.headers.get("retry-after"))).toBeGreaterThan(0);
      expect(response.headers.get("cache-control")).toBe("no-store");
    }

    for (const difference of [
      { "x-real-ip": "192.0.2.10" },
      { "user-agent": "Browser" },
      { "x-forwarded-host": "other.example.com" },
    ]) {
      const response = await fetch(`${baseUrl}${detail}`, { headers: { ...bulkHeaders, ...difference } });
      expect(response.status).toBe(200);
    }

    for (const path of [
      "/health", "/v1/categories", "/v1/servers?query=postgres", "/v1/servers/recent",
      "/v1/servers/updated", "/servers/postgres-mcp",
      "/servers/postgres-mcp/badge.svg", `${detail}/badge.svg`,
    ]) {
      const response = await fetch(`${baseUrl}${path}`, { headers: bulkHeaders });
      expect(response.status, path).toBe(200);
    }
  });

  it("serves the same source normally once the backoff expires", async () => {
    const baseUrl = await startServer(catalog, undefined, bulkConfig("2026-01-01T00:00:00Z"));
    const response = await fetch(`${baseUrl}${detail}`, { headers: bulkHeaders });
    expect(response.status).toBe(200);
    expect(response.headers.get("retry-after")).toBeNull();
  });

  it("ignores absent or malformed backoff configuration", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      expect(parseBulkReadBackoff(undefined)).toBeUndefined();
      expect(parseBulkReadBackoff("{")).toBeUndefined();
      expect(parseBulkReadBackoff(bulkConfig("not a date"))).toBeUndefined();
      expect(warn).toHaveBeenCalledTimes(2);
    } finally {
      warn.mockRestore();
    }
  });

  it("serves Codex TOML for a direct-copy request while default JSON stays available", async () => {
    const baseUrl = await startServer();
    const url = `${baseUrl}/v1/servers/postgres-mcp/install-config?client=codex`;
    const jsonResponse = await fetch(url);
    const body = await jsonResponse.json() as { config: unknown; nativeConfig: { content: string } };
    expect(jsonResponse.status).toBe(200);
    expect(body.config).toEqual({ mcpServers: { "postgres-mcp": {
      command: "npx", args: ["postgres-mcp"], env: { DATABASE_URL: "<DATABASE_URL>" },
    } } });
    const textResponse = await fetch(`${url}&format=toml`);
    expect(textResponse.status).toBe(200);
    expect(textResponse.headers.get("content-type")).toContain("text/plain");
    expect(textResponse.headers.get("access-control-allow-origin")).toBe("*");
    expect(textResponse.headers.get("cache-control")).toBe("public, max-age=60");
    expect(await textResponse.text()).toBe(body.nativeConfig.content);
  });

  it("does not return placeholder TOML for an unavailable target", async () => {
    const observation = { validateAndRecord: vi.fn().mockResolvedValue(true), log: vi.fn() };
    const baseUrl = await startServer([{ ...catalog[0], links: { ...catalog[0].links, endpoint: null },
      install: { ...catalog[0].install, commands: [] }, installReady: false }], undefined, undefined, observation);
    const response = await fetch(`${baseUrl}/v1/servers/postgres-mcp/install-config?client=codex&format=toml`,
      { headers: { authorization } });
    expect(response.status).toBe(422);
    expect(observation.validateAndRecord).toHaveBeenCalledWith(expect.objectContaining({ records: 0 }));
    expect(await response.text()).not.toContain("<command>");
  });

  it.each(["client=cursor&format=toml", "client=codex&format=yaml"])(
    "rejects unsupported install output %s", async (query) => {
      const baseUrl = await startServer();
      const response = await fetch(`${baseUrl}/v1/servers/postgres-mcp/install-config?${query}`);
      expect(response.status).toBe(400);
      expect(response.headers.get("content-type")).toContain("application/json");
    });

  it("returns API discovery from the root path", async () => {
    const baseUrl = await startServer();
    const response = await fetch(baseUrl);
    const body = await response.json() as {
      name: string;
      catalogEntries: number;
      endpoints: Record<string, string>;
    };

    expect(response.status).toBe(200);
    expect(body.name).toBe("TensorBlock MCP Index API");
    expect(body.catalogEntries).toBe(1);
    expect(body.endpoints.searchServers).toBe("/v1/servers?query=postgres&limit=5");
    expect(body.endpoints.recentServers).toBe("/v1/servers/recent?limit=12");
    expect(body.endpoints.updatedServers).toBe("/v1/servers/updated?limit=12");
    expect(body.endpoints.serverProfile).toBe("https://tensorblock.co/mcp/servers/{id}");
    expect(body.endpoints.apiHtmlProfile).toBe("/servers/{id}");
    expect(body.endpoints.badge).toBe("/v1/servers/{id}/badge.svg");
  });

  it("keeps the version discovery path available", async () => {
    const baseUrl = await startServer();
    const response = await fetch(`${baseUrl}/v1`);
    const body = await response.json() as { version: string };

    expect(response.status).toBe(200);
    expect(body.version).toBe("v1");
  });

  it("returns build fingerprint metadata from the health endpoint", async () => {
    const build = {
      commitSha: "abc123def456",
      builtAt: "2026-07-08T00:00:00.000Z",
    };
    const baseUrl = await startServer(catalog, build);
    const response = await fetch(`${baseUrl}/health`);
    const body = await response.json() as {
      status: string;
      catalogEntries: number;
      loadedAt: string;
      build: BuildInfo;
    };

    expect(response.status).toBe(200);
    expect(body.status).toBe("ok");
    expect(body.catalogEntries).toBe(1);
    expect(body.loadedAt).toBe("2026-06-06T00:00:00.000Z");
    expect(body.build).toEqual(build);
  });

  it("loads build fingerprint metadata from JSON", () => {
    const directory = mkdtempSync(join(tmpdir(), "registry-api-build-"));
    const buildInfoPath = join(directory, "build-info.json");
    const build = {
      commitSha: "abc123def456",
      builtAt: "2026-07-08T00:00:00.000Z",
    };

    try {
      writeFileSync(buildInfoPath, `${JSON.stringify(build)}\n`, "utf8");

      expect(loadBuildInfo(buildInfoPath)).toEqual(build);
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });

  it("uses null build fingerprint metadata when the JSON file is missing", () => {
    const missingPath = join(tmpdir(), "missing-registry-api-build-info.json");

    expect(loadBuildInfo(missingPath)).toEqual({
      commitSha: null,
      builtAt: null,
    });
  });

  it("serves robots.txt allowing crawlers so noindex and canonical tags are read", async () => {
    const baseUrl = await startServer();
    const response = await fetch(`${baseUrl}/robots.txt`);

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("text/plain; charset=utf-8");
    expect(await response.text()).toBe("User-agent: *\nAllow: /\n");
  });

  it("serves a shareable HTML profile page for a server", async () => {
    const baseUrl = await startServer();
    const response = await fetch(`${baseUrl}/servers/postgres-mcp`);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/html");
    expect(response.headers.get("x-robots-tag")).toBe("noindex, follow");
    expect(body).toContain('<meta name="robots" content="noindex, follow">');
    expect(body).toContain('<link rel="canonical" href="https://www.tensorblock.co/mcp/servers/postgres-mcp">');
    expect(body).toContain("<h1>Postgres MCP</h1>");
    expect(body).toContain("Query PostgreSQL databases from agents.");
    expect(body).toContain("npx postgres-mcp");
    expect(body).toContain("https://tensorblock.co/mcp/servers/postgres-mcp");
    expect(body).toContain("/v1/servers/postgres-mcp");
    expect(body).toContain("claude-desktop");
  });

  it("serves a branded SVG badge for a server", async () => {
    const baseUrl = await startServer();
    const response = await fetch(`${baseUrl}/v1/servers/postgres-mcp/badge.svg`);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("image/svg+xml");
    expect(body).toContain("<svg");
    expect(body).toContain("TensorBlock");
    expect(body).toContain("MCP Indexed");
    expect(body).toContain("Postgres MCP is indexed on TensorBlock MCP Index");
  });

  it("resolves retired IDs before name aliases for profiles, badges and install configs", async () => {
    const old = "original-12345678";
    const moved = catalogEntry({ previousIds: [old], community: { ...catalog[0].community, claimed: true } });
    const base = await startServer([moved, catalogEntry({ id: "unrelated", name: old })]);
    const redirect = await fetch(`${base}/servers/${old}`, { redirect: "manual" });
    expect(redirect.status).toBe(308);
    expect(redirect.headers.get("location")).toBe(`https://www.tensorblock.co/mcp/servers/${moved.id}`);
    for (const suffix of ["", "/badge.svg", "/install-config?client=cursor"]) {
      const get = (id: string) => fetch(`${base}/v1/servers/${id}${suffix}`);
      const response = await get(old);
      expect(response.status).toBe(200);
      expect(await response.text()).toEqual(await (await get(moved.id)).text());
    }
  });

  it("serves a branded SVG badge through a unique repo slug alias", async () => {
    const baseUrl = await startServer([
      catalogEntry({
        id: "github-crystaldba-postgres-mcp-22e80ea8",
        name: "crystaldba/postgres-mcp",
        links: {
          primary: "https://github.com/crystaldba/postgres-mcp",
          repo: "https://github.com/crystaldba/postgres-mcp",
        },
      }),
    ]);
    const response = await fetch(`${baseUrl}/v1/servers/postgres-mcp/badge.svg`);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("image/svg+xml");
    expect(body).toContain("crystaldba/postgres-mcp is indexed on TensorBlock MCP Index");
  });

  it("serves a fallback SVG badge for an unresolved server id", async () => {
    const baseUrl = await startServer();
    const response = await fetch(`${baseUrl}/v1/servers/missing-server/badge.svg`);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("image/svg+xml");
    expect(body).toContain("<svg");
    expect(body).toContain("TensorBlock");
    expect(body).toContain("MCP Profile");
    expect(body).toContain("missing-server was not resolved in TensorBlock MCP Index");
  });

  it("keeps unresolved install config requests as JSON 404 errors", async () => {
    const baseUrl = await startServer();
    const response = await fetch(`${baseUrl}/v1/servers/missing-server/install-config`);
    const body = await response.json() as { error: { message: string; statusCode: number } };

    expect(response.status).toBe(404);
    expect(response.headers.get("content-type")).toContain("application/json");
    expect(body.error).toEqual({
      message: "Server not found: missing-server",
      statusCode: 404,
    });
  });

  it("returns recently added server summaries", async () => {
    const baseUrl = await startServer([
      catalogEntry({
        id: "older-pr",
        name: "Older PR",
        source: {
          pullRequest: 10,
          lastUpdatedAt: "2026-06-18T10:00:00.000Z",
        },
      }),
      catalogEntry({
        id: "newer-pr",
        name: "Newer PR",
        source: {
          pullRequest: 42,
          lastUpdatedAt: "2026-06-01T10:00:00.000Z",
        },
      }),
      catalogEntry({
        id: "timestamp-only",
        name: "Timestamp Only",
        source: {
          lastUpdatedAt: "2026-06-20T10:00:00.000Z",
        },
      }),
    ]);
    const response = await fetch(`${baseUrl}/v1/servers/recent?limit=2`);
    const body = await response.json() as {
      count: number;
      limit: number;
      servers: Array<{ id: string; sourcePullRequest: number | null; lastUpdatedAt: string | null }>;
    };

    expect(response.status).toBe(200);
    expect(body.count).toBe(2);
    expect(body.limit).toBe(2);
    expect(body.servers.map((server) => server.id)).toEqual(["timestamp-only", "older-pr"]);
    expect(body.servers[0]).toMatchObject({
      sourcePullRequest: null,
      lastUpdatedAt: "2026-06-20T10:00:00.000Z",
    });
  });

  it("returns recently updated server summaries", async () => {
    const baseUrl = await startServer([
      catalogEntry({
        id: "older",
        name: "Older",
        source: {
          lastUpdatedAt: "2026-06-01T10:00:00.000Z",
        },
      }),
      catalogEntry({
        id: "newer",
        name: "Newer",
        source: {
          lastUpdatedAt: "2026-06-20T10:00:00.000Z",
        },
      }),
    ]);
    const response = await fetch(`${baseUrl}/v1/servers/updated?limit=1`);
    const body = await response.json() as {
      count: number;
      limit: number;
      servers: Array<{ id: string; lastUpdatedAt: string | null }>;
    };

    expect(response.status).toBe(200);
    expect(body.count).toBe(1);
    expect(body.limit).toBe(1);
    expect(body.servers).toEqual([
      expect.objectContaining({
        id: "newer",
        lastUpdatedAt: "2026-06-20T10:00:00.000Z",
      }),
    ]);
  });

  it("returns JSON errors for missing profile pages", async () => {
    const baseUrl = await startServer();
    const response = await fetch(`${baseUrl}/servers/missing`);
    const body = await response.json() as { error: { message: string; statusCode: number } };

    expect(response.status).toBe(404);
    expect(body.error.statusCode).toBe(404);
    expect(body.error.message).toBe("Server not found: missing");
  });
});

const startServer = async (
  entries = catalog,
  build: BuildInfo = {
    commitSha: null,
    builtAt: null,
  },
  bulkReadBackoff?: string,
  usageObservation?: UsageObservation,
  requireApiKey = false,
  websiteAccess?: WebsiteAccess
): Promise<string> => {
  const server = createRegistryApiServer({
    catalog: entries,
    loadedAt: "2026-06-06T00:00:00.000Z",
    build,
    bulkReadBackoff: parseBulkReadBackoff(bulkReadBackoff),
    usageObservation,
    requireApiKey,
    websiteAccess,
  });
  servers.push(server);
  server.listen(0, "127.0.0.1");
  await once(server, "listening");

  const address = server.address() as AddressInfo;
  return `http://127.0.0.1:${address.port}`;
};
