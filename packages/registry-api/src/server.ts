import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { readFileSync } from "node:fs";
import { isIP } from "node:net";
import { resolve } from "node:path";
import type { CatalogEntry, AuthType, Transport } from "../../catalog-builder/src/types.js";
import {
  generateClientConfig,
  type ClientName,
} from "../../config-generator/src/generateConfig.js";
import {
  findServer,
  listCategories,
  listRecentServers,
  listUpdatedServers,
  normalizeLimit,
  searchCatalog,
} from "./search.js";
import { renderServerProfilePage } from "./profilePage.js";
import { canonicalWebProfileUrl, webProfileTemplate } from "./webProfile.js";
import { renderBadgeSvg, renderMissingServerBadgeSvg } from "./badge.js";
import { hashRegistryKey, loadUsageObservation, type UsageObservation, type UsageRoute } from "./usageObservation.js";
import { loadWebsiteAccess, type WebsiteAccess } from "./websiteAccess.js";

const CLIENT_ALIASES: Record<string, ClientName> = {
  "claude": "claude",
  "claude-desktop": "claude",
  "cursor": "cursor",
  "codex": "codex",
  "vscode": "vscode",
  "vs-code": "vscode",
};

const TRANSPORTS = new Set<Transport>(["stdio", "streamable-http", "sse", "unknown"]);
const AUTH_TYPES = new Set<AuthType>(["none", "api-key", "oauth", "bearer", "unknown"]);

interface RegistryApiState {
  catalog: CatalogEntry[];
  loadedAt: string;
  build: BuildInfo;
  bulkReadBackoff?: BulkReadBackoff;
  usageObservation?: UsageObservation;
  requireApiKey?: boolean;
  websiteAccess?: WebsiteAccess;
}

interface BulkReadBackoff {
  ips: Set<string>;
  userAgent: string;
  until: number;
}

export interface BuildInfo {
  commitSha: string | null;
  builtAt: string | null;
}

const startedAt = new Date();

export const loadCatalog = (catalogPath = process.env.CATALOG_PATH ?? "data/catalog.json"): CatalogEntry[] =>
  JSON.parse(readFileSync(resolve(catalogPath), "utf8")) as CatalogEntry[];

export const loadBuildInfo = (buildInfoPath = process.env.BUILD_INFO_PATH ?? "data/build-info.json"): BuildInfo => {
  try {
    const raw = JSON.parse(readFileSync(resolve(buildInfoPath), "utf8")) as Partial<BuildInfo>;

    return {
      commitSha: typeof raw.commitSha === "string" ? raw.commitSha : null,
      builtAt: typeof raw.builtAt === "string" ? raw.builtAt : null,
    };
  } catch (error) {
    if (isNodeFileNotFoundError(error)) {
      return emptyBuildInfo();
    }

    throw error;
  }
};

export const parseRequireApiKey = (value: string | undefined): boolean => {
  if (value !== undefined && value !== "true" && value !== "false") {
    throw new Error("REGISTRY_REQUIRE_API_KEY must be true or false");
  }
  return value === "true";
};

export const createRegistryApiServer = (state: RegistryApiState) => {
  if (state.requireApiKey && !state.usageObservation) {
    throw new Error("Mandatory Registry keys require usage validation");
  }
  return createServer((request, response) => {
    void handleRequest(request, response, state);
  });
};

const handleRequest = async (
  request: IncomingMessage,
  response: ServerResponse,
  state: RegistryApiState
): Promise<void> => {
  const method = request.method ?? "GET";

  if (method === "OPTIONS") {
    sendJson(response, 204, null);
    return;
  }

  if (method !== "GET") {
    sendError(response, 405, "Method not allowed");
    return;
  }

  let url: URL;
  try {
    url = new URL(request.url ?? "/", "http://localhost");
  } catch {
    sendError(response, 400, "Invalid request URL");
    return;
  }
  const segments = url.pathname.split("/").filter(Boolean);

  try {
    if (url.pathname === "/" || url.pathname === "/v1" || url.pathname === "/v1/") {
      sendJson(response, 200, discoveryPayload(state));
      return;
    }

    if (url.pathname === "/health") {
      sendJson(response, 200, {
        status: "ok",
        catalogEntries: state.catalog.length,
        loadedAt: state.loadedAt,
        build: state.build,
        uptimeSeconds: Math.floor((Date.now() - startedAt.getTime()) / 1000),
      });
      return;
    }

    if (url.pathname === "/internal/website-seo") {
      response.setHeader("Cache-Control", "private, no-store");
      response.setHeader("Vary", "Authorization");
      if (!state.websiteAccess) {
        sendError(response, 404, "Not found");
        return;
      }
      // A single client bucket for builds, independent of visitor IPs.
      const refusal = state.websiteAccess.authorize(request.headers.authorization ?? "", "0".repeat(64), true);
      if (refusal) {
        if (refusal.retryAfter) response.setHeader("Retry-After", refusal.retryAfter);
        sendError(response, refusal.status, refusal.message);
        return;
      }
      const profiles = state.catalog.map(({ id, previousIds, name, category, description, links, transport, auth, install, source }) => ({
        id, previousIds, name, category, description, transport,
        links: { primary: links.primary, repo: links.repo, homepage: links.homepage, docs: links.docs },
        auth: { type: auth.type },
        install: { confidence: install.confidence },
        lastUpdatedAt: source.lastUpdatedAt,
      }));
      response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      response.end(JSON.stringify(profiles));
      return;
    }

    if (url.pathname === "/robots.txt") {
      response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("User-agent: *\nAllow: /\n");
      return;
    }

    if (segments[0] === "servers" && segments.length === 2) {
      response.setHeader("X-Robots-Tag", "noindex, follow");
      const entry = findServer(state.catalog, segments[1]);

      if (!entry) {
        sendError(response, 404, `Server not found: ${segments[1]}`);
        return;
      }

      if (entry.previousIds?.includes(segments[1])) {
        response.writeHead(308, { Location: canonicalWebProfileUrl(entry.id) });
        response.end();
        return;
      }
      sendHtml(response, 200, renderServerProfilePage(entry));
      return;
    }

    if (segments[0] === "servers" && segments[2] === "badge.svg" && segments.length === 3) {
      handleBadge(response, state.catalog, segments[1]);
      return;
    }

    if (segments[0] !== "v1") {
      sendError(response, 404, "Not found");
      return;
    }

    if (segments[1] === "categories" && segments.length === 2) {
      const categories = listCategories(state.catalog);
      sendJson(response, 200, {
        count: categories.length,
        categories,
      });
      return;
    }

    const usageRoute: UsageRoute | undefined = segments[1] !== "servers" ? undefined
      : segments.length === 2 ? "search"
      : segments.length === 3 ? (segments[2] === "recent" || segments[2] === "updated" ? segments[2] : "profile")
      : segments.length === 4 && segments[3] === "install-config" ? "install_config" : undefined;
    let beforeSend: BeforeSend = async () => true;
    let websiteRequest = false;
    const observation = state.usageObservation;
    const authorization = request.headers.authorization;
    const keyed = authorization !== undefined;
    let records = 0;
    if (usageRoute && observation) {
      response.on("finish", () => observation.log({ route: usageRoute, status: response.statusCode, records, keyed, website: websiteRequest }));
    }
    if (usageRoute && /^Bearer tbw_/i.test(request.headers.authorization ?? "")) {
      response.setHeader("Vary", "Authorization");
      response.setHeader("Cache-Control", "private, no-store");
      if (!state.websiteAccess) {
        sendError(response, 401, "Invalid website credentials");
        return;
      }
      const refusal = state.websiteAccess.authorize(request.headers.authorization!, request.headers["x-registry-website-client"],
        usageRoute === "profile" || usageRoute === "install_config");
      websiteRequest = !refusal || refusal.status === 429;
      if (refusal) {
        if (refusal.retryAfter) response.setHeader("Retry-After", refusal.retryAfter);
        sendError(response, refusal.status, refusal.message);
        return;
      }
    }
    if (usageRoute && state.requireApiKey && request.headers.authorization === undefined) {
      response.setHeader("Vary", "Authorization");
      response.setHeader("Cache-Control", "private, no-store");
      response.setHeader("WWW-Authenticate", 'Bearer realm="MCP Registry"');
      sendError(response, 401, "Registry API key required. Create one at https://www.tensorblock.co/mcp/api-keys");
      return;
    }
    if (observation && usageRoute) {
      response.setHeader("Vary", "Authorization");
      if (keyed) response.setHeader("Cache-Control", "private, no-store");
      const hash = keyed && !websiteRequest ? hashRegistryKey(authorization) : undefined;
      if (keyed && !websiteRequest && !hash) {
        sendError(response, 401, "Invalid Registry API key");
        return;
      }
      beforeSend = async (count) => {
        if (hash) {
          try {
            const valid = await observation.validateAndRecord({ key_hash: hash, route: usageRoute, status: 200, records: count });
            if (typeof valid === "object") {
              const reason = {
                minute_requests: "Free per-minute request limit reached.",
                daily_requests: "Free daily request limit reached.",
                daily_records: "This response exceeds your remaining daily records. Try a smaller result set.",
              }[valid.limit];
              response.setHeader("Retry-After", valid.retryAfter);
              sendError(response, 429, reason + " Check usage or get free unlimited Partner access at https://www.tensorblock.co/mcp/api-keys");
              return false;
            }
            if (!valid) {
              sendError(response, 401, "Invalid or revoked Registry API key");
              return false;
            }
          } catch {
            sendError(response, 503, "Registry key service unavailable");
            return false;
          }
        }
        records = count;
        return true;
      };
    }

    if (segments[1] === "servers" && segments.length === 2) {
      await handleSearch(url, response, state.catalog, beforeSend);
      return;
    }

    if (segments[1] === "servers" && segments[2] === "recent" && segments.length === 3) {
      await handleServerCollection(url, response, state.catalog, "recent", beforeSend);
      return;
    }

    if (segments[1] === "servers" && segments[2] === "updated" && segments.length === 3) {
      await handleServerCollection(url, response, state.catalog, "updated", beforeSend);
      return;
    }

    const isProfile = segments[1] === "servers" && segments.length === 3;
    const isInstallConfig = segments[1] === "servers" && segments[3] === "install-config" && segments.length === 4;
    const backoff = state.bulkReadBackoff;

    if ((isProfile || isInstallConfig) && backoff
      && request.headers["x-forwarded-host"] === "mcp-index.tensorblock.co"
      && request.headers["user-agent"] === backoff.userAgent) {
      // Railway's public edge supplies the client IP in X-Real-IP.
      const ip = request.headers["x-real-ip"];
      const retryAfter = Math.ceil((backoff.until - Date.now()) / 1000);
      if (typeof ip === "string" && backoff.ips.has(ip) && retryAfter > 0) {
        response.setHeader("Retry-After", retryAfter);
        sendError(response, 429, "Bulk registry reads are temporarily limited");
        return;
      }
    }

    if (isProfile) {
      const entry = findServer(state.catalog, segments[2]);

      if (!entry) {
        sendError(response, 404, `Server not found: ${segments[2]}`);
        return;
      }

      if (await beforeSend(1)) sendJson(response, 200, entry);
      return;
    }

    if (segments[1] === "servers" && segments[3] === "badge.svg" && segments.length === 4) {
      handleBadge(response, state.catalog, segments[2]);
      return;
    }

    if (isInstallConfig) {
      await handleInstallConfig(url, response, state.catalog, segments[2], beforeSend);
      return;
    }

    sendError(response, 404, "Not found");
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    sendError(response, 500, message);
  }
};

const discoveryPayload = (state: RegistryApiState) => ({
  name: "TensorBlock MCP Index API",
  version: "v1",
  description: "Search MCP servers, inspect catalog profiles, and generate MCP client install configs.",
  catalogEntries: state.catalog.length,
  endpoints: {
    health: "/health",
    categories: "/v1/categories",
    searchServers: "/v1/servers?query=postgres&limit=5",
    recentServers: "/v1/servers/recent?limit=12",
    updatedServers: "/v1/servers/updated?limit=12",
    getServer: "/v1/servers/{id}",
    serverProfile: webProfileTemplate(),
    apiHtmlProfile: "/servers/{id}",
    badge: "/v1/servers/{id}/badge.svg",
    getInstallConfig: "/v1/servers/{id}/install-config?client=claude-desktop",
  },
  docs: "https://github.com/TensorBlock/awesome-mcp-servers/blob/main/docs/index-api.md",
});

type BeforeSend = (records: number) => Promise<boolean>;

const handleServerCollection = async (
  url: URL,
  response: ServerResponse,
  catalog: CatalogEntry[],
  collection: "recent" | "updated",
  beforeSend: BeforeSend
): Promise<void> => {
  const rawLimit = url.searchParams.get("limit");
  const limit = normalizeLimit(rawLimit ? Number(rawLimit) : undefined);
  const servers = collection === "recent"
    ? listRecentServers(catalog, limit)
    : listUpdatedServers(catalog, limit);

  if (!await beforeSend(servers.length)) return;
  sendJson(response, 200, {
    collection,
    count: servers.length,
    limit,
    servers,
  });
};

const handleSearch = async (
  url: URL,
  response: ServerResponse,
  catalog: CatalogEntry[],
  beforeSend: BeforeSend
): Promise<void> => {
  const transport = optionalTransport(url.searchParams.get("transport"));
  const auth = optionalAuthType(url.searchParams.get("auth"));

  if (transport instanceof Error) {
    sendError(response, 400, transport.message);
    return;
  }

  if (auth instanceof Error) {
    sendError(response, 400, auth.message);
    return;
  }

  const rawLimit = url.searchParams.get("limit");
  const limit = normalizeLimit(rawLimit ? Number(rawLimit) : undefined);
  const servers = searchCatalog(catalog, {
    query: url.searchParams.get("query") ?? undefined,
    category: url.searchParams.get("category") ?? undefined,
    transport,
    auth,
    limit,
  });

  if (!await beforeSend(servers.length)) return;
  sendJson(response, 200, {
    count: servers.length,
    limit,
    query: url.searchParams.get("query") ?? "",
    filters: {
      category: url.searchParams.get("category"),
      transport: transport ?? null,
      auth: auth ?? null,
    },
    servers,
  });
};

const handleInstallConfig = async (
  url: URL,
  response: ServerResponse,
  catalog: CatalogEntry[],
  serverId: string,
  beforeSend: BeforeSend
): Promise<void> => {
  const entry = findServer(catalog, serverId);

  if (!entry) {
    sendError(response, 404, `Server not found: ${serverId}`);
    return;
  }

  const client = normalizeClientName(url.searchParams.get("client") ?? "claude-desktop");

  if (!client) {
    sendError(response, 400, "Unsupported client. Use claude-desktop, cursor, codex, or vscode.");
    return;
  }

  const format = url.searchParams.get("format") ?? "json";
  if (format !== "json" && !(format === "toml" && client === "codex")) {
    sendError(response, 400, "Unsupported format. Use json, or toml with client=codex.");
    return;
  }

  const generated = generateClientConfig(entry, client);
  if (!await beforeSend(format === "toml" && !generated.nativeConfig ? 0 : 1)) return;
  if (format === "toml") {
    if (!generated.nativeConfig) {
      sendError(response, 422, "No compatible Codex launch target. Use JSON to inspect the install notes.");
      return;
    }
    response.writeHead(200, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Cache-Control": response.getHeader("Cache-Control") ?? "public, max-age=60",
      "Content-Type": "text/plain; charset=utf-8",
    });
    response.end(generated.nativeConfig.content);
    return;
  }

  sendJson(response, 200, generated);
};

const handleBadge = (
  response: ServerResponse,
  catalog: CatalogEntry[],
  serverId: string
): void => {
  const entry = findServer(catalog, serverId);

  if (!entry) {
    sendSvg(response, 200, renderMissingServerBadgeSvg(serverId));
    return;
  }

  sendSvg(response, 200, renderBadgeSvg(entry));
};

const normalizeClientName = (client: string): ClientName | null =>
  CLIENT_ALIASES[client.toLowerCase()] ?? null;

const optionalTransport = (transport: string | null): Transport | undefined | Error => {
  if (!transport) {
    return undefined;
  }

  return TRANSPORTS.has(transport as Transport)
    ? transport as Transport
    : new Error(`Unsupported transport: ${transport}`);
};

const optionalAuthType = (auth: string | null): AuthType | undefined | Error => {
  if (!auth) {
    return undefined;
  }

  return AUTH_TYPES.has(auth as AuthType)
    ? auth as AuthType
    : new Error(`Unsupported auth type: ${auth}`);
};

const sendJson = (response: ServerResponse, statusCode: number, value: unknown): void => {
  response.writeHead(statusCode, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Cache-Control": response.getHeader("Cache-Control") ?? (statusCode === 200 ? "public, max-age=60" : "no-store"),
    "Content-Type": "application/json; charset=utf-8",
  });

  if (statusCode === 204) {
    response.end();
    return;
  }

  response.end(`${JSON.stringify(value, null, 2)}\n`);
};

const sendError = (response: ServerResponse, statusCode: number, message: string): void => {
  sendJson(response, statusCode, {
    error: {
      message,
      statusCode,
    },
  });
};

const sendHtml = (response: ServerResponse, statusCode: number, value: string): void => {
  response.writeHead(statusCode, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": statusCode === 200 ? "public, max-age=300" : "no-store",
    "Content-Type": "text/html; charset=utf-8",
  });

  response.end(value);
};

const sendSvg = (response: ServerResponse, statusCode: number, value: string): void => {
  response.writeHead(statusCode, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": statusCode === 200 ? "public, max-age=3600" : "no-store",
    "Content-Type": "image/svg+xml; charset=utf-8",
  });

  response.end(value);
};

export const parseBulkReadBackoff = (value: string | undefined): BulkReadBackoff | undefined => {
  if (!value) return undefined;

  try {
    const config = JSON.parse(value) as { ips?: unknown; userAgent?: unknown; until?: unknown } | null;
    if (config && Array.isArray(config.ips) && config.ips.length > 0
      && config.ips.every((ip) => typeof ip === "string" && isIP(ip) !== 0)
      && typeof config.userAgent === "string" && config.userAgent.trim()
      && typeof config.until === "string") {
      const until = Date.parse(config.until);
      if (Number.isFinite(until)) {
        return { ips: new Set(config.ips), userAgent: config.userAgent, until };
      }
    }
  } catch {
    // Do not print the source fingerprints in the logs.
  }
  console.warn("Ignoring invalid REGISTRY_BULK_READ_BACKOFF");
  return undefined;
};

export const main = (): void => {
  const catalog = loadCatalog();
  const port = Number(process.env.PORT ?? 3000);
  const host = process.env.HOST ?? "0.0.0.0";
  const bulkReadBackoff = parseBulkReadBackoff(process.env.REGISTRY_BULK_READ_BACKOFF);
  const server = createRegistryApiServer({
    catalog,
    loadedAt: new Date().toISOString(),
    build: loadBuildInfo(),
    bulkReadBackoff,
    usageObservation: loadUsageObservation(),
    requireApiKey: parseRequireApiKey(process.env.REGISTRY_REQUIRE_API_KEY),
    websiteAccess: loadWebsiteAccess(),
  });

  server.listen(port, host, () => {
    console.log(`TensorBlock MCP Index API listening on ${host}:${port}`);
    console.log(`Loaded ${catalog.length} catalog entries`);
    if (bulkReadBackoff && bulkReadBackoff.until > Date.now()) {
      console.log(`Bulk registry read backoff active until ${new Date(bulkReadBackoff.until).toISOString()}`);
    }
  });
};

const isDirectRun = (): boolean => {
  if (!process.argv[1]) {
    return false;
  }

  return import.meta.url === new URL(`file://${resolve(process.argv[1])}`).href;
};

if (isDirectRun()) {
  main();
}

function emptyBuildInfo(): BuildInfo {
  return {
    commitSha: null,
    builtAt: null,
  };
}

function isNodeFileNotFoundError(error: unknown): error is NodeJS.ErrnoException {
  return error instanceof Error
    && "code" in error
    && (error as NodeJS.ErrnoException).code === "ENOENT";
}
