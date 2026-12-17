import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildCatalogFromMarkdown } from "./buildCatalog.js";
import { readMetadataSidecars } from "./metadata.js";
import { hasFreshRemoteVerification, readRemoteProbeSnapshot } from "./remoteProbe.js";
import { readGitLineMetadata } from "./sourceMetadata.js";

const readme = readFileSync("README.md", "utf8");
const docsByPath = new Map<string, string>();

for (const file of readdirSync("docs")) {
  if (file.endsWith(".md")) {
    const path = join("docs", file);
    docsByPath.set(path, readFileSync(path, "utf8"));
  }
}

const sourceMetadataByLocation = readGitLineMetadata([
  "README.md",
  ...Array.from(docsByPath.keys()),
]);
const metadata = readMetadataSidecars();
const result = buildCatalogFromMarkdown(
  readme,
  docsByPath,
  metadata,
  sourceMetadataByLocation,
  readRemoteProbeSnapshot(),
);

const ids = new Set(result.entries.map(entry => entry.id));
for (const [id, sidecar] of metadata) {
  if (sidecar.source?.previousProjectUrls && !ids.has(id)) {
    throw new Error(`Missing profile migration target: ${id}`);
  }
}

// Railway rebuilds from the upload. Reject a missing, stale or mismatched
// probe on that second build even if its build context omitted the input file.
const requireProbe = process.env.REMOTE_PROBE_SNAPSHOT_PATH === "data/build-probe.json" ||
  (existsSync("data/build-info.json") && JSON.parse(readFileSync("data/build-info.json", "utf8")).requireProbe === true);
if (requireProbe && !result.entries.some((entry) => hasFreshRemoteVerification(entry))) {
  throw new Error("No current remote verification in a probe-enabled build.");
}

mkdirSync("data", { recursive: true });
writeFileSync("data/catalog.json", `${JSON.stringify(result.entries, null, 2)}\n`);
writeFileSync("data/catalog-errors.json", `${JSON.stringify(result.errors, null, 2)}\n`);

console.log(`Catalog entries: ${result.entries.length}`);
console.log(`Catalog errors: ${result.errors.length}`);
