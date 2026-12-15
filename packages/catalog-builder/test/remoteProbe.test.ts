import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { readRemoteProbeSnapshot } from "../src/remoteProbe.js";

const generatedAt = "2026-12-12T01:00:00.000Z";
const now = Date.parse(generatedAt) + 60_000;
const checkedAt = "2026-12-12T00:59:00.000Z";
const server = {
  id: "sample",
  endpoint: "https://example.com/mcp",
  status: "verified",
  checkedAt,
  verifiedAt: checkedAt,
  previouslyVerified: false,
  consecutiveFailures: 0,
  transportDetected: "streamable-http",
  authDetected: "unknown",
  tools: { names: ["list", "list", "invalid name", null, "x".repeat(65)] },
};
const snapshot = { schemaVersion: 1, generatedAt, abortedByCircuitBreaker: false, servers: { sample: server } };

let directory: string | undefined;
function snapshotFile(value: unknown): NodeJS.ProcessEnv {
  directory = mkdtempSync(join(tmpdir(), "remote-probe-"));
  const path = join(directory, "snapshot.json");
  writeFileSync(path, typeof value === "string" ? value : JSON.stringify(value));
  return { REMOTE_PROBE_SNAPSHOT_PATH: path };
}

afterEach(() => {
  vi.restoreAllMocks();
  if (directory) rmSync(directory, { recursive: true, force: true });
  directory = undefined;
});

describe("readRemoteProbeSnapshot", () => {
  it("requires explicit opt-in and warns when the configured file is unavailable", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(readRemoteProbeSnapshot({}, now).size).toBe(0);
    expect(warn).not.toHaveBeenCalled();
    const env = snapshotFile(snapshot);
    rmSync(env.REMOTE_PROBE_SNAPSHOT_PATH!);
    expect(readRemoteProbeSnapshot(env, now).size).toBe(0);
    expect(warn).toHaveBeenCalledWith("Remote probe snapshot skipped: file could not be read.");
  });

  it("keeps HTTP status from a failed handshake for client diagnostics", () => {
    const failed = { ...server, status: "unreachable", httpStatus: 503 };
    const env = snapshotFile({ ...snapshot, servers: { sample: failed } });
    expect(readRemoteProbeSnapshot(env, now).get("sample")?.httpStatus).toBe(503);
  });

  it("loads a fresh report and retains only schema-compatible probe fields", () => {
    const env = snapshotFile(snapshot);
    const { endpoint, status, verifiedAt, previouslyVerified, consecutiveFailures, transportDetected, authDetected } = server;
    expect(readRemoteProbeSnapshot(env, now).get("sample")).toEqual({
      endpoint, status, checkedAt, verifiedAt, previouslyVerified, consecutiveFailures, transportDetected, authDetected,
      toolNames: ["list"],
    });
  });

  it.each([
    ["invalid JSON", "{"],
    ["unsupported schema version", { ...snapshot, schemaVersion: 2 }],
    ["aborted run", { ...snapshot, abortedByCircuitBreaker: true }],
    ["invalid generated timestamp", { ...snapshot, generatedAt: "2026-11-31T01:00:00Z" }],
    ["future generated timestamp", { ...snapshot, generatedAt: "2026-12-13T01:00:00Z" }],
    ["invalid result", { ...snapshot, servers: { ...snapshot.servers, invalid: { ...server, id: "invalid", checkedAt: "2026-12-12" } } }],
  ])("warns and skips the entire report for %s", (_label, value) => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(readRemoteProbeSnapshot(snapshotFile(value), now).size).toBe(0);
    expect(warn).toHaveBeenCalledOnce();
  });

  it("expires reports after 72 hours by default and honors the configured limit", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const env = snapshotFile(snapshot);
    const expired = Date.parse(generatedAt) + 73 * 3_600_000;
    expect(readRemoteProbeSnapshot(env, expired).size).toBe(0);
    expect(warn).toHaveBeenCalledOnce();
    expect(readRemoteProbeSnapshot({ ...env, REMOTE_PROBE_MAX_AGE_HOURS: "74" }, expired).size).toBe(1);
  });
});
