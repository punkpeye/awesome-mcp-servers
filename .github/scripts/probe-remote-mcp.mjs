import { lookup } from "node:dns/promises";
import { mkdir, readFile, realpath, writeFile } from "node:fs/promises";
import http from "node:http";
import https from "node:https";
import { BlockList, isIP } from "node:net";
import { dirname } from "node:path";
import { StringDecoder } from "node:string_decoder";
import { pathToFileURL } from "node:url";

const PROTOCOL_VERSION = "2025-03-26";
const USER_AGENT = "TensorBlock-MCP-Verifier/1.0";
const MAX_BODY = 512 * 1024;
const MAX_TOOLS_BODY = 2 * 1024 * 1024;
const MAX_TIMEOUT_MS = 10_000;
const MAX_CONCURRENCY = 20;
const FAILURE_THRESHOLD = 3;
const GET_REDIRECTS = new Set([301, 302, 303, 307, 308]);
const SSE_FALLBACK_STATUSES = new Set([404, 405, 406]);
const TOOL_NAME = /^[A-Za-z0-9_.:/-]{1,64}$/;

function subnetList(subnets, type) {
  const list = new BlockList();
  for (const [address, prefix] of subnets) list.addSubnet(address, prefix, type);
  return list;
}

const NON_PUBLIC_IPV4 = subnetList([
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8],
  ["168.63.129.16", 32], ["169.254.0.0", 16], ["172.16.0.0", 12],
  ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.88.99.0", 24], ["192.168.0.0", 16],
  ["198.18.0.0", 15], ["198.51.100.0", 24], ["203.0.113.0", 24],
  ["224.0.0.0", 4], ["240.0.0.0", 4],
], "ipv4");
const NON_PUBLIC_IPV6 = subnetList([
  ["2001::", 23], ["2001:db8::", 32], ["2002::", 16], ["3fff::", 20],
], "ipv6");
const GLOBAL_IPV6 = subnetList([["2000::", 3]], "ipv6");

export function isPublicIp(address) {
  const family = isIP(address);
  if (family === 4) return !NON_PUBLIC_IPV4.check(address, "ipv4");
  if (family !== 6 || address.includes("%")) return false;

  const canonical = new URL(`http://[${address}]/`).hostname.slice(1, -1);
  const mapped = canonical.match(/^(?:::ffff:|64:ff9b::)([\da-f]{1,4}:)?([\da-f]{1,4})?$/);
  if (mapped) {
    const high = parseInt(mapped[1] ?? "0", 16);
    const low = parseInt(mapped[2] ?? "0", 16);
    return isPublicIp([high >> 8, high & 255, low >> 8, low & 255].join("."));
  }
  // Global unicast only. This excludes unspecified, loopback, ULA,
  // link-local, multicast, and other addresses with local scope.
  return GLOBAL_IPV6.check(address, "ipv6") && !NON_PUBLIC_IPV6.check(address, "ipv6");
}

class ProbeError extends Error {
  constructor(code, details = {}) {
    super(code);
    this.code = code;
    Object.assign(this, details);
  }
}

function blocked(code) {
  return new ProbeError(code, { blocked: true });
}

export function validateTargetUrl(input, base) {
  let url;
  try {
    url = new URL(input, base);
  } catch {
    throw blocked("invalid_url");
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") throw blocked("invalid_scheme");
  if (url.username || url.password) throw blocked("url_credentials");
  // URL normalizes each scheme's default port to the empty string.
  if (url.port) throw blocked("invalid_port");
  const hostname = url.hostname.replace(/^\[|\]$/g, "");
  if (isIP(hostname) && !isPublicIp(hostname)) throw blocked("non_public_address");
  return url;
}

export function validateRedirect(from, location) {
  const url = validateTargetUrl(location, from);
  if (from.protocol === "https:" && url.protocol === "http:") throw blocked("https_downgrade");
  return url;
}

export function validateLegacyEndpoint(from, endpoint) {
  const url = validateTargetUrl(endpoint, from);
  if (url.origin !== from.origin) throw blocked("cross_origin_endpoint");
  return url;
}

function untilAborted(promise, signal) {
  if (!signal) return promise;
  return new Promise((resolve, reject) => {
    const abort = () => reject(signal.reason);
    signal.addEventListener("abort", abort, { once: true });
    if (signal.aborted) abort();
    promise.then(resolve, reject).finally(() => signal.removeEventListener("abort", abort));
  });
}

export async function resolveTarget(input, { resolveHost = lookup, signal } = {}) {
  const url = validateTargetUrl(input);
  const hostname = url.hostname.replace(/^\[|\]$/g, "");
  const literalFamily = isIP(hostname);
  signal?.throwIfAborted();
  const addresses = literalFamily
    ? [{ address: hostname, family: literalFamily }]
    : await untilAborted(resolveHost(hostname, { all: true }), signal);
  if (!addresses.length) throw new ProbeError("dns_error");
  if (addresses.some(({ address, family }) => family !== isIP(address) || !isPublicIp(address))) {
    throw blocked("non_public_address");
  }
  return { url, hostname, addresses };
}

export function createPinnedLookup(addresses) {
  return (_hostname, options, callback) => {
    if (options?.all) {
      callback(null, addresses);
    } else {
      const { address, family } = addresses[0];
      callback(null, address, family);
    }
  };
}

function openResponse(target, method, headers, body, context) {
  context.signal.throwIfAborted();
  const { url, hostname, addresses } = target;
  const request = context.request ?? (url.protocol === "https:" ? https.request : http.request);
  return new Promise((resolve, reject) => {
    const req = request(url, {
      agent: false,
      method,
      headers: { Host: url.host, "User-Agent": USER_AGENT, ...headers },
      lookup: createPinnedLookup(addresses),
      signal: context.signal,
      ...(url.protocol === "https:" && !isIP(hostname) ? { servername: hostname } : {}),
    }, (response) => {
      context.httpStatus = response.statusCode ?? null;
      resolve(response);
    });
    req.on("error", reject);
    req.end(body);
  });
}

function checkStatus(response) {
  const status = response.statusCode;
  if (status >= 200 && status < 300) return;
  response.destroy();
  if (status === 401 || status === 403) {
    throw new ProbeError("auth_required", { status, auth: detectAuth(response.headers["www-authenticate"]) });
  }
  throw new ProbeError("http_error", { status });
}

export function detectAuth(header) {
  const challenge = (header ?? "").toLowerCase();
  if (/\boauth2?\b|\bresource_metadata\s*=/.test(challenge)) return "oauth";
  if (/\bbearer\b/.test(challenge)) return "bearer";
  if (/\bapi[-_ ]?key\b/.test(challenge)) return "api-key";
  return "unknown";
}

async function* bodyChunks(response, limit = MAX_BODY) {
  if (Number(response.headers["content-length"]) > limit) {
    response.destroy();
    throw new ProbeError("body_too_large");
  }
  let size = 0;
  for await (const chunk of response) {
    size += chunk.length;
    if (size > limit) {
      response.destroy();
      throw new ProbeError("body_too_large");
    }
    yield chunk;
  }
}

async function readJson(response, limit) {
  const chunks = [];
  for await (const chunk of bodyChunks(response, limit)) chunks.push(chunk);
  const text = Buffer.concat(chunks).toString("utf8");
  if (!text.trim()) return null;
  try {
    return JSON.parse(text);
  } catch {
    throw new ProbeError("invalid_json");
  }
}

async function* sseLines(response, limit) {
  const decoder = new StringDecoder("utf8");
  let line = "";
  let skipLf = false;
  let firstChunk = true;
  for await (const chunk of bodyChunks(response, limit)) {
    let text = decoder.write(chunk);
    if (firstChunk && text) {
      text = text.replace(/^\uFEFF/, "");
      firstChunk = false;
    }
    let start = 0;
    if (text && skipLf) {
      if (text[0] === "\n") start = 1;
      skipLf = false;
    }
    for (let index = start; index < text.length; index++) {
      if (text[index] !== "\n" && text[index] !== "\r") continue;
      yield line + text.slice(start, index);
      line = "";
      if (text[index] === "\r") {
        if (text[index + 1] === "\n") index++;
        else if (index === text.length - 1) skipLf = true;
      }
      start = index + 1;
    }
    line += text.slice(start);
  }
}

async function* sseEvents(response, limit) {
  let event = "message";
  let data = [];
  for await (const line of sseLines(response, limit)) {
    if (!line) {
      if (data.length) yield { event, data: data.join("\n") };
      event = "message";
      data = [];
    } else if (line.startsWith("event:")) {
      event = line.slice(6).replace(/^ /, "");
    } else if (line.startsWith("data:")) {
      data.push(line.slice(5).replace(/^ /, ""));
    }
  }
}

function isSse(response) {
  return response.headers["content-type"]?.split(";", 1)[0].trim().toLowerCase() === "text/event-stream";
}

function matchingRpc(value, id) {
  const messages = Array.isArray(value) ? value : [value];
  return messages.find((message) => message?.jsonrpc === "2.0" && message.id === id
    && (Object.hasOwn(message, "result") || Object.hasOwn(message, "error")));
}

async function readSseRpc(events, id) {
  // Keep the iterator open after a match so the legacy GET can deliver the next reply.
  for (let next = await events.next(); !next.done; next = await events.next()) {
    if (next.value.event !== "message") continue;
    let value;
    try {
      value = JSON.parse(next.value.data);
    } catch {
      continue;
    }
    const message = matchingRpc(value, id);
    if (message) return message;
  }
  throw new ProbeError("missing_rpc_response");
}

function rpcResult(message) {
  if (!message) throw new ProbeError("missing_rpc_response");
  if (Object.hasOwn(message, "error")) {
    const reason = message.error?.message;
    if (typeof reason === "string" && /\bmissing (?:[\w-]+ )?api (?:key|token)\b/i.test(reason)) {
      throw new ProbeError("auth_required", { auth: "api-key" });
    }
    throw new ProbeError("rpc_error", { versionRejected: /unsupported protocol version/i.test(reason) });
  }
  return message.result;
}

async function postRpc(target, context, message, sessionId, protocolVersion, legacyEvents) {
  const body = JSON.stringify({ jsonrpc: "2.0", ...message });
  const response = await openResponse(target, "POST", {
    Accept: "application/json, text/event-stream",
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(body),
    "MCP-Protocol-Version": protocolVersion,
    ...(sessionId ? { "Mcp-Session-Id": sessionId } : {}),
  }, body, context);
  try {
    checkStatus(response);
    if (message.id === undefined) return {};
    const limit = message.method === "tools/list" ? MAX_TOOLS_BODY : MAX_BODY;
    const reply = await readPostReply(response, message.id, legacyEvents, limit);
    return { result: rpcResult(reply), sessionId: response.headers["mcp-session-id"] };
  } finally {
    response.destroy();
  }
}

async function readPostReply(response, id, legacyEvents, limit) {
  if (isSse(response)) {
    const events = sseEvents(response, limit);
    try {
      return await readSseRpc(events, id);
    } finally {
      await events.return();
    }
  }
  // Legacy servers commonly acknowledge POST with a plain-text 202 Accepted.
  const isLegacyAcknowledgment = legacyEvents && response.statusCode === 202
    && !response.headers["content-type"]?.toLowerCase().includes("application/json");
  if (!isLegacyAcknowledgment) {
    const reply = matchingRpc(await readJson(response, limit), id);
    if (reply || !legacyEvents) return reply;
  }
  response.destroy();
  return readSseRpc(legacyEvents, id);
}

function cleanText(value, maxLength) {
  return typeof value === "string" ? value.replace(/[\p{Cc}\p{Cf}]/gu, "").trim().slice(0, maxLength) : "";
}

export function sanitizeTools(tools) {
  const names = new Set();
  const items = [];
  for (const tool of tools) {
    if (typeof tool?.name !== "string" || !TOOL_NAME.test(tool.name) || names.has(tool.name)) continue;
    const hasInputSchema = isRecord(tool.inputSchema);
    const required = hasInputSchema && Array.isArray(tool.inputSchema.required) ? tool.inputSchema.required : [];
    names.add(tool.name);
    items.push({
      name: tool.name,
      description: cleanText(tool.description, 240),
      readOnlyHint: typeof tool.annotations?.readOnlyHint === "boolean" ? tool.annotations.readOnlyHint : null,
      ...(tool.annotations?.destructiveHint === true ? { destructiveHint: true } : {}),
      hasInputSchema,
      requiredParams: [...new Set(required.filter((name) => typeof name === "string" && TOOL_NAME.test(name)))].slice(0, 10),
    });
    if (items.length === 100) break;
  }
  return { count: items.length, names: [...names], items };
}

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

async function handshake(target, context, legacyEvents) {
  const initialize = (version) => postRpc(target, context, {
    method: "initialize",
    id: 1,
    params: {
      protocolVersion: version,
      capabilities: {},
      clientInfo: { name: "tensorblock-mcp-verifier", version: "1.0.0" },
    },
  }, null, version, legacyEvents);
  // Some HTTP servers reject older initialize requests instead of negotiating a version.
  const { result, sessionId } = await initialize(PROTOCOL_VERSION).catch(error => {
    if (legacyEvents || (error.status !== 400 && !error.versionRejected)) throw error;
    return initialize("2025-11-25");
  });
  const protocolVersion = result?.protocolVersion;
  const serverInfo = {
    name: cleanText(result?.serverInfo?.name, 120),
    version: cleanText(result?.serverInfo?.version, 64),
  };
  if (typeof protocolVersion !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(protocolVersion)
    || !serverInfo.name || !serverInfo.version || !isRecord(result.capabilities)) {
    throw new ProbeError("invalid_initialize");
  }
  try {
    const signal = AbortSignal.any([context.signal, AbortSignal.timeout(1_000)]);
    await postRpc(target, { ...context, signal }, { method: "notifications/initialized" }, sessionId, protocolVersion);
  } catch {
    // A notification has no response to validate. Listing tools still has to succeed.
  }
  const { result: listing } = await postRpc(target, context, {
    method: "tools/list",
    id: 2,
  }, sessionId, protocolVersion, legacyEvents);
  if (!Array.isArray(listing?.tools)) throw new ProbeError("invalid_tools_list");
  const tools = sanitizeTools(listing.tools);
  if (listing.nextCursor || tools.count !== listing.tools.length) tools.truncated = true;
  return { protocolVersion, serverInfo, tools };
}

async function openLegacyStream(endpoint, context) {
  let url = endpoint;
  for (let hops = 0; ; hops++) {
    const target = await resolveTarget(url, context);
    const response = await openResponse(target, "GET", { Accept: "text/event-stream" }, undefined, context);
    const { location } = response.headers;
    if (GET_REDIRECTS.has(response.statusCode) && location) {
      response.destroy();
      if (hops === 3) throw new ProbeError("too_many_redirects");
      url = validateRedirect(target.url, location);
      continue;
    }
    checkStatus(response);
    if (!isSse(response)) {
      response.destroy();
      throw new ProbeError("invalid_sse_content_type");
    }
    return { response, url: target.url };
  }
}

async function probeLegacy(endpoint, context) {
  const { response, url } = await openLegacyStream(endpoint, context);
  const events = sseEvents(response);
  try {
    for (let next = await events.next(); !next.done; next = await events.next()) {
      if (next.value.event !== "endpoint" || !next.value.data.trim()) continue;
      const advertised = validateLegacyEndpoint(url, next.value.data.trim());
      const target = await resolveTarget(advertised, context);
      return await handshake(target, context, events);
    }
    throw new ProbeError("missing_sse_endpoint");
  } finally {
    response.destroy();
    await events.return();
  }
}

async function probeTransport(endpoint, preferLegacy, context) {
  if (preferLegacy) {
    context.transport = "sse";
    try {
      return await probeLegacy(endpoint, context);
    } catch (error) {
      if (error.blocked || error.auth || context.signal.aborted) throw error;
      // Some endpoints ending in /sse also accept Streamable HTTP.
    }
  }
  context.transport = "streamable-http";
  try {
    return await handshake(await resolveTarget(endpoint, context), context);
  } catch (error) {
    if (preferLegacy || !SSE_FALLBACK_STATUSES.has(error.status)) throw error;
    context.transport = "sse";
    return await probeLegacy(endpoint, context);
  }
}

export async function probeServer(entry, { timeoutMs = 8_000, resolveHost, request } = {}) {
  const startedAt = Date.now();
  const deadlineAt = startedAt + Math.min(timeoutMs, MAX_TIMEOUT_MS);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new ProbeError("timeout")), deadlineAt - startedAt);
  const context = { signal: controller.signal, resolveHost, request, httpStatus: null, transport: null };
  let outcome;
  try {
    const url = validateTargetUrl(entry.links.endpoint);
    // Only allow a single public Apify actor slug, never tokens or template parameters.
    const publicActor = /^https:\/\/mcp\.apify\.com\/\?(actors|tools)=[\w-]+\/[\w-]+$/.test(url.href);
    if ((url.search && !publicActor) || url.hash || /%(3c|3e|7b|7d)/i.test(url.pathname)) throw blocked("unsafe_endpoint");
    const preferLegacy = url.pathname.replace(/\/+$/, "").endsWith("/sse")
      && entry.transport?.length === 1 && entry.transport[0] === "sse";
    const result = await probeTransport(url, preferLegacy, context);
    controller.signal.throwIfAborted();
    if (Date.now() >= deadlineAt) throw new ProbeError("timeout");
    outcome = { status: "verified", endpointReachable: true, authDetected: "none", error: null, ...result };
  } catch (error) {
    const auth = error instanceof ProbeError && error.auth;
    const status = error instanceof ProbeError && error.blocked ? "blocked_ssrf" : auth ? "auth_required" : "unreachable";
    outcome = {
      status,
      endpointReachable: status === "auth_required",
      authDetected: auth || "unknown",
      error: controller.signal.aborted ? "timeout" : error instanceof ProbeError ? error.code : "network_error",
    };
  } finally {
    controller.abort();
    clearTimeout(timer);
  }

  return {
    id: entry.id,
    name: entry.name,
    category: entry.category,
    description: entry.description,
    endpoint: entry.links.endpoint,
    repo: entry.links.repo ?? null,
    homepage: entry.links.homepage ?? null,
    transportDetected: outcome.status === "verified" || outcome.status === "auth_required" ? context.transport : null,
    authDetected: "unknown",
    protocolVersion: null,
    serverInfo: null,
    latencyMs: Date.now() - startedAt,
    httpStatus: context.httpStatus,
    checkedAt: new Date().toISOString(),
    tools: sanitizeTools([]),
    ...outcome,
  };
}

export function selectTargets(catalog, { ids, maxServers } = {}) {
  const targets = catalog.filter((entry) => typeof entry.links?.endpoint === "string"
    && entry.links.endpoint.trim() && (!ids || ids.has(entry.id)));
  return targets.slice(0, maxServers ?? targets.length);
}

function effectiveVerification(server) {
  return server?.status === "verified"
    || (server?.status === "unreachable" && server.previouslyVerified && server.verifiedAt
      && server.transportDetected && server.consecutiveFailures < FAILURE_THRESHOLD);
}

export function buildSnapshot(results, previous, generatedAt = new Date().toISOString()) {
  const previousServers = previous?.servers ?? {};
  const baselineMissing = previous == null;
  const summary = { total: results.length, verified: 0, auth_required: 0, unreachable: 0, blocked_ssrf: 0 };
  const servers = Object.create(null);
  const newlyVerifiedIds = [];
  const newlyFailingIds = [];
  const previouslyVerifiedCount = Object.values(previousServers).filter(effectiveVerification).length;
  let checkedPreviouslyVerified = 0;
  let failedPreviouslyVerified = 0;
  for (const result of results) {
    const old = Object.hasOwn(previousServers, result.id) ? previousServers[result.id] : null;
    const prior = old?.endpoint === result.endpoint ? old : null;
    if (result.skipped && prior) {
      servers[result.id] = { ...prior, skipped: true };
      summary[prior.status]++;
      continue;
    }
    const previouslyVerified = prior?.status === "verified" || prior?.previouslyVerified === true;
    const priorFailures = prior?.consecutiveFailures ?? 0;
    const consecutiveFailures = result.status === "unreachable" ? priorFailures + 1 : 0;
    const verifiedAt = result.status === "verified" ? result.checkedAt : prior?.verifiedAt ?? null;
    const keepVerification = result.status === "unreachable" && effectiveVerification(prior)
      && consecutiveFailures < FAILURE_THRESHOLD;
    if (effectiveVerification(prior)) {
      checkedPreviouslyVerified++;
      if (result.status !== "verified") failedPreviouslyVerified++;
    }
    if (!baselineMissing && result.status === "verified" && !effectiveVerification(prior)) {
      newlyVerifiedIds.push(result.id);
    }
    if (!baselineMissing && previouslyVerified && consecutiveFailures >= FAILURE_THRESHOLD && priorFailures < FAILURE_THRESHOLD) {
      newlyFailingIds.push(result.id);
    }
    summary[result.status]++;
    servers[result.id] = {
      ...result,
      ...(keepVerification ? { transportDetected: prior.transportDetected, tools: prior.tools } : {}),
      verifiedAt,
      previouslyVerified,
      consecutiveFailures,
    };
  }
  return {
    schemaVersion: 1,
    generatedAt,
    baselineMissing,
    abortedByCircuitBreaker: previouslyVerifiedCount >= 10 && failedPreviouslyVerified > checkedPreviouslyVerified / 2,
    summary,
    newlyVerifiedIds,
    newlyFailingIds,
    servers,
  };
}

export function parseArgs(args) {
  const options = {
    catalog: "data/catalog.json",
    output: "data/remote-probe-snapshot.json",
    concurrency: 10,
    timeoutMs: 8_000,
  };
  const numbers = { "--max-servers": ["maxServers"], "--concurrency": ["concurrency", MAX_CONCURRENCY],
    "--timeout-ms": ["timeoutMs", MAX_TIMEOUT_MS] };
  for (let index = 0; index < args.length; index += 2) {
    const [flag, value] = args.slice(index, index + 2);
    if (!value || value.startsWith("--")) throw new Error(`Missing value for ${flag}`);
    if (flag === "--catalog" || flag === "--output" || flag === "--previous") {
      options[flag.slice(2)] = value;
    } else if (flag === "--ids") {
      options.ids = new Set(value.split(",").map((id) => id.trim()).filter(Boolean));
      if (!options.ids.size) throw new Error("Expected at least one ID for --ids");
    } else if (Object.hasOwn(numbers, flag)) {
      const [key, max] = numbers[flag];
      const number = Number(value);
      if (!/^\d+$/.test(value) || !Number.isSafeInteger(number) || number < 1) {
        throw new Error(`Expected a positive integer for ${flag}`);
      }
      options[key] = Math.min(number, max ?? number);
    } else {
      throw new Error(`Unknown option: ${flag}`);
    }
  }
  return options;
}

async function readBaseline(path) {
  if (!path) return null;
  try {
    const previous = JSON.parse(await readFile(path, "utf8"));
    if (previous?.schemaVersion !== 1 || previous.abortedByCircuitBreaker || !isRecord(previous.servers)
      || !Object.values(previous.servers).every((server) => isRecord(server) && typeof server.endpoint === "string"
        && ["verified", "auth_required", "unreachable", "blocked_ssrf"].includes(server.status)
        && Number.isSafeInteger(server.consecutiveFailures) && server.consecutiveFailures >= 0)) {
      throw new Error("invalid_baseline");
    }
    return previous;
  } catch {
    throw new Error("Cannot read the requested probe baseline. Refusing to reset history.");
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const [catalog, previous] = await Promise.all([
    readFile(options.catalog, "utf8").then(JSON.parse),
    readBaseline(options.previous),
  ]);
  const targets = selectTargets(catalog, options);
  const results = new Array(targets.length);
  const byHost = new Map();
  const seen = new Map();
  const limited = new Set();
  async function check(entry) {
    const url = URL.canParse(entry.links.endpoint) ? new URL(entry.links.endpoint) : null;
    const host = url?.hostname;
    const prior = byHost.get(host);
    if (prior) await prior;
    if (limited.has(host)) {
      // Do not count a skipped endpoint as a fresh success or a failed check.
      return { skipped: true };
    }
    const result = await probeServer(entry, options);
    if (result.httpStatus === 429) limited.add(host);
    return result;
  }
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(options.concurrency, targets.length) }, async () => {
    while (next < targets.length) {
      const index = next++;
      const entry = targets[index];
      const endpoint = entry.links.endpoint;
      if (!seen.has(endpoint)) {
        const host = URL.canParse(endpoint) ? new URL(endpoint).hostname : undefined;
        const pending = check(entry);
        seen.set(endpoint, pending);
        byHost.set(host, pending);
      }
      const result = await seen.get(endpoint);
      if (result.skipped && previous?.servers[entry.id]?.endpoint !== endpoint) continue;
      results[index] = { ...result, endpoint, id: entry.id, name: entry.name, category: entry.category,
        description: entry.description, repo: entry.links.repo ?? null, homepage: entry.links.homepage ?? null };
    }
  }));
  const snapshot = buildSnapshot(results.filter(Boolean), previous);
  snapshot.targetCount = targets.length;
  snapshot.skippedCount = targets.length - results.filter((r) => r && !r.skipped).length;
  await mkdir(dirname(options.output), { recursive: true });
  await writeFile(options.output, `${JSON.stringify(snapshot, null, 2)}\n`, { mode: 0o600 });
  console.log(`Remote probe: ${JSON.stringify(snapshot.summary)}`);
  console.log("Targets: %d, skipped: %d, newly verified: %d, newly failing: %d",
    snapshot.targetCount, snapshot.skippedCount, snapshot.newlyVerifiedIds.length, snapshot.newlyFailingIds.length);
  if (snapshot.abortedByCircuitBreaker) {
    console.error("Remote probe circuit breaker tripped. Preserve the previous release snapshot.");
    process.exitCode = 2;
  }
}

const entrypoint = process.argv[1] && await realpath(process.argv[1]).catch(() => null);
if (entrypoint && import.meta.url === pathToFileURL(entrypoint).href) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
