import { readFileSync } from "node:fs";
import type { CatalogEntry } from "./types.js";

type ProbeStatus = "verified" | "auth_required" | "unreachable" | "blocked_ssrf";
type ProbeTransport = "streamable-http" | "sse";
type ProbeAuth = "none" | "oauth" | "bearer" | "api-key" | "unknown";

export interface RemoteProbeResult {
  endpoint: string;
  status: ProbeStatus;
  checkedAt: string;
  httpStatus?: number;
  verifiedAt: string | null;
  previouslyVerified: boolean;
  consecutiveFailures: number;
  transportDetected: ProbeTransport | null;
  authDetected: ProbeAuth;
  toolNames: string[];
}

const MAX_AGE_HOURS = 72;
const MS_PER_HOUR = 3_600_000;
const FAILURE_THRESHOLD = 3;
export const VERIFIED_NOTE = "Remote MCP handshake and tools/list verified by TensorBlock MCP Index.";
const TOOL_NAME = /^[A-Za-z0-9_.:/-]{1,64}$/;

// A manual verification is independent of the current remote handshake.
// Expire the badge even when a scheduled rebuild was missed.
export function hasFreshRemoteVerification(entry: CatalogEntry, now = Date.now()): boolean {
  if (entry.verification.status !== "verified" || !entry.verifiedAt ||
      !entry.verification.notes.includes(VERIFIED_NOTE)) return false;
  const age = now - Date.parse(entry.verifiedAt);
  return age >= 0 && age <= MAX_AGE_HOURS * MS_PER_HOUR;
}

export function readRemoteProbeSnapshot(
  env: NodeJS.ProcessEnv = process.env,
  now = Date.now(),
): Map<string, RemoteProbeResult> {
  const results = new Map<string, RemoteProbeResult>();
  const path = env.REMOTE_PROBE_SNAPSHOT_PATH;
  if (!path) return results;

  const configuredAge = Number(env.REMOTE_PROBE_MAX_AGE_HOURS);
  const maxAge = Number.isFinite(configuredAge) && configuredAge > 0 ? configuredAge : MAX_AGE_HOURS;
  try {
    const snapshot: unknown = JSON.parse(readFileSync(path, "utf8"));
    if (!isRecord(snapshot) || snapshot.schemaVersion !== 1 || snapshot.abortedByCircuitBreaker !== false
      || !isRecord(snapshot.servers)) {
      throw new Error("invalid snapshot structure");
    }
    const generatedAt = isoDateTime(snapshot.generatedAt);
    if (!generatedAt) throw new Error("invalid generation time");
    const age = now - Date.parse(generatedAt);
    if (age < 0 || age > maxAge * MS_PER_HOUR) throw new Error("snapshot is outside the freshness window");

    for (const [id, server] of Object.entries(snapshot.servers)) {
      const result = parseServer(server, id, generatedAt);
      if (!result) throw new Error("invalid server result");
      if (now - Date.parse(result.checkedAt) <= maxAge * MS_PER_HOUR) results.set(id, result);
    }
  } catch (error) {
    const reason = error instanceof SyntaxError ? "invalid JSON"
      : error instanceof Error && !("code" in error) ? error.message : "file could not be read";
    console.warn(`Remote probe snapshot skipped: ${reason}.`);
    results.clear();
  }
  return results;
}

function parseServer(value: unknown, id: string, generatedAt: string): RemoteProbeResult | null {
  if (!isRecord(value) || value.id !== id || typeof value.endpoint !== "string" || !value.endpoint.trim()) return null;
  const { status, previouslyVerified, consecutiveFailures } = value;
  if (status !== "verified" && status !== "auth_required" && status !== "unreachable" && status !== "blocked_ssrf") return null;
  if (typeof previouslyVerified !== "boolean" || typeof consecutiveFailures !== "number"
    || !Number.isSafeInteger(consecutiveFailures) || consecutiveFailures < 0) return null;
  const checkedAt = isoDateTime(value.checkedAt);
  const verifiedAt = value.verifiedAt === null ? null : isoDateTime(value.verifiedAt);
  if (!checkedAt || checkedAt > generatedAt || (value.verifiedAt !== null && (!verifiedAt || verifiedAt > checkedAt))) return null;

  const transport = value.transportDetected;
  const auth = value.authDetected;
  const toolNames = isRecord(value.tools) && Array.isArray(value.tools.names) ? value.tools.names : [];
  return {
    endpoint: value.endpoint,
    status,
    checkedAt,
    ...(typeof value.httpStatus === "number" && Number.isInteger(value.httpStatus) &&
      value.httpStatus >= 100 && value.httpStatus <= 599 ? { httpStatus: value.httpStatus } : {}),
    verifiedAt,
    previouslyVerified,
    consecutiveFailures,
    transportDetected: transport === "streamable-http" || transport === "sse" ? transport : null,
    authDetected: auth === "none" || auth === "oauth" || auth === "bearer" || auth === "api-key" ? auth : "unknown",
    toolNames: [...new Set(toolNames.filter((name): name is string => typeof name === "string" && TOOL_NAME.test(name)))].slice(0, 100),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isoDateTime(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const match = /^(\d{4}-\d{2}-\d{2})T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.exec(value);
  if (!match) return null;
  const date = new Date(`${match[1]}T00:00:00Z`);
  const timestamp = Date.parse(value);
  if (!Number.isFinite(timestamp) || Number.isNaN(date.getTime()) || !date.toISOString().startsWith(match[1])) return null;
  const normalized = new Date(timestamp).toISOString();
  return normalized.length === 24 ? normalized : null;
}

export function applyRemoteProbe(entry: CatalogEntry, result: RemoteProbeResult | undefined): CatalogEntry {
  if (!result || entry.links.endpoint !== result.endpoint || result.status === "blocked_ssrf") return entry;

  const updated: CatalogEntry = {
    ...entry,
    health: {
      ...entry.health,
      handshake: result.status,
      ...(result.status === "unreachable" && result.httpStatus ? { httpStatus: result.httpStatus } : {}),
      endpointReachable: result.status !== "unreachable",
      lastCheckedAt: result.checkedAt,
    },
  };
  const manuallyVerified = entry.verification.status === "verified";
  if (result.status === "auth_required") {
    if (entry.auth.type === "unknown" && result.authDetected !== "unknown") {
      updated.auth = { ...entry.auth, type: result.authDetected };
    }
    if (!manuallyVerified && (entry.verification.status === "unknown" || entry.verification.status === "self_reported"
      || result.previouslyVerified)) {
      updated.verification = { ...entry.verification, status: "partial" };
    }
    return updated;
  }
  if (result.status === "unreachable") {
    if (!result.previouslyVerified || manuallyVerified) return updated;
    if (result.consecutiveFailures >= FAILURE_THRESHOLD) {
      updated.verification = { ...entry.verification, status: "failing" };
      return updated;
    }
    // The runner retains the last successful transport only during the grace period.
    if (!result.verifiedAt || !result.transportDetected) return updated;
  }

  updated.verifiedAt = result.status === "verified" ? result.checkedAt : result.verifiedAt;
  updated.verification = {
    status: "verified",
    notes: [...new Set([...entry.verification.notes, VERIFIED_NOTE])],
  };
  if (result.transportDetected) {
    updated.transport = [...new Set([...entry.transport.filter((item) => item !== "unknown"), result.transportDetected])];
  }
  if (entry.auth.type === "unknown") updated.auth = { ...entry.auth, type: "none" };
  if (result.toolNames.length) {
    updated.tools = { count: result.toolNames.length, names: result.toolNames, source: "verified" };
  }
  return updated;
}
