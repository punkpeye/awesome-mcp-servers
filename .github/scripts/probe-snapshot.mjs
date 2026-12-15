// The repository is public. Keep catalog data out of release assets and workflow logs.
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { selectTargets } from "./probe-remote-mcp.mjs";
import { readFileSync, writeFileSync } from "node:fs";

const [mode, source, destination] = process.argv.slice(2);
const secret = process.env.REMOTE_PROBE_KEY;
if (!/^[a-f0-9]{64}$/i.test(secret ?? "")) throw new Error("REMOTE_PROBE_KEY must be 32 hex-encoded bytes");
const key = Buffer.from(secret, "hex");
const input = readFileSync(source);
let output;
if (mode === "seal") {
  if (!["initial", "update"].includes(process.argv[5])) throw new Error("Expected initial or update");
  const snapshot = JSON.parse(input);
  const targets = selectTargets(JSON.parse(readFileSync(process.argv[6], "utf8")));
  const checked = Object.values(snapshot.servers).filter((r) => !r.skipped);
  const ids = new Map(targets.map((t) => [t.id, t.links.endpoint]));
  if (ids.size !== targets.length || snapshot.targetCount !== targets.length ||
      !Number.isSafeInteger(snapshot.skippedCount) || snapshot.skippedCount < 0 ||
      snapshot.skippedCount * 2 > targets.length ||
      checked.length + snapshot.skippedCount !== targets.length || !checked.some((s) => s.status === "verified") ||
      Object.entries(snapshot.servers).some(([id, r]) => r.id !== id || ids.get(id) !== r.endpoint) ||
      snapshot.schemaVersion !== 1 || snapshot.abortedByCircuitBreaker !== false ||
      !snapshot.summary?.verified || snapshot.summary.total !== Object.keys(snapshot.servers).length ||
      snapshot.baselineMissing !== (process.argv[5] === "initial")) {
    throw new Error("Refusing an empty, invalid, interrupted or unexpectedly reset snapshot");
  }
  const nonce = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, nonce);
  output = Buffer.concat([nonce, cipher.update(input), cipher.final(), cipher.getAuthTag()]);
} else if (mode === "open") {
  const decipher = createDecipheriv("aes-256-gcm", key, input.subarray(0, 12));
  decipher.setAuthTag(input.subarray(-16));
  output = Buffer.concat([decipher.update(input.subarray(12, -16)), decipher.final()]);
} else {
  throw new Error("Expected seal or open");
}
writeFileSync(destination, output, { mode: 0o600, flag: "wx" });
