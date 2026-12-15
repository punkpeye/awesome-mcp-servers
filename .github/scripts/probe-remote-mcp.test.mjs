import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import http from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import {
  buildSnapshot, createPinnedLookup, detectAuth, isPublicIp, parseArgs, probeServer,
  resolveTarget, sanitizeTools, selectTargets, validateLegacyEndpoint, validateRedirect, validateTargetUrl,
} from "./probe-remote-mcp.mjs";

const exec = promisify(execFile);
const protocolVersion = "2025-03-26";
const serverInfo = { name: "Mock MCP", version: "1.0" };
const initialization = { protocolVersion, serverInfo, capabilities: { tools: {} } };
const publicAddresses = [{ address: "8.8.8.8", family: 4 }, { address: "2606:4700::1111", family: 6 }];
const tools = [{ name: "get:item", description: "Get item\u0000", annotations: { readOnlyHint: true }, inputSchema: { required: ["id", "bad field"] } }];

function entry(path = "/mcp", transport = ["unknown"]) {
  return { id: "mock", name: "Mock server", category: "Test", description: "Demo", links: { endpoint: `http://mock.example${path}` }, transport };
}

function reply(id, result) {
  return { jsonrpc: "2.0", id, result };
}

async function readMessage(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function sendJson(response, body, headers) {
  response.writeHead(200, { "Content-Type": "application/json", ...headers }).end(JSON.stringify(body));
}

async function mockServer(t, handle, resolveHost = async () => publicAddresses) {
  const server = http.createServer((request, response) => {
    Promise.resolve().then(() => handle(request, response)).catch((error) => {
      t.diagnostic(error.stack);
      response.destroy(error);
    });
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => new Promise((resolve) => {
    server.close(resolve);
    server.closeAllConnections();
  }));
  return {
    resolveHost,
    // Route a vetted public target to the local fixture at the socket boundary.
    request(url, options, callback) {
      options.lookup(url.hostname, { all: true }, (error, addresses) => {
        assert.ifError(error);
        assert.deepEqual(addresses, publicAddresses);
      });
      return http.request({ ...options, hostname: "127.0.0.1", port: server.address().port,
        path: url.pathname + url.search, lookup: undefined }, callback);
    },
  };
}

test("rejects non-public IPv4 and IPv6 ranges, including mapped IPv4 and Azure runner infrastructure", () => {
  const denied = [
    "0.0.0.1", "10.5.4.3", "100.64.0.1", "100.127.255.255", "127.0.0.1", "168.63.129.16", "169.254.169.254",
    "172.16.0.1", "172.31.255.255", "192.0.0.9", "192.0.2.5", "192.168.1.1", "198.18.0.1", "198.19.0.1",
    "198.51.100.123", "203.0.113.1", "224.0.0.1", "255.255.255.255", "::", "::1", "fc00::1", "fd00::1",
    "fe80::1", "ff00::1", "2001:db8::5", "3fff::1", "::ffff:127.0.0.1", "::ffff:a83f:8110", "64:ff9b::a9fe:a9fe",
    "64:ff9b::1", "2002:7f00:1::1", "::127.0.0.1", "fe80::1%lo0", "not-an-address",
  ];
  for (const ip of denied) assert.equal(isPublicIp(ip), false, ip);
  for (const ip of ["8.8.8.8", "100.128.0.1", "168.63.129.17", "172.32.0.1", "2606:4700::1111", "::ffff:8.8.8.8", "64:ff9b::808:808"]) {
    assert.equal(isPublicIp(ip), true, ip);
  }
});

test("validates scheme, credentials, default ports and canonical IP literals before DNS lookup", async () => {
  const calls = [];
  const resolveHost = async (hostname, options) => {
    calls.push({ hostname, options });
    return publicAddresses;
  };
  for (const url of ["file:///etc/hosts", "https://user@mock.example", "http://u:p@mock.example", "http://mock.example:81",
    "http://mock.example:443", "https://mock.example:80", "http://0x7f000001", "http://2130706433", "http://[::1]", "http://168.63.129.16"]) {
    await assert.rejects(resolveTarget(url, { resolveHost }), { blocked: true });
  }
  assert.deepEqual((await resolveTarget("https://[2606:4700::1111]:443", { resolveHost })).addresses, [publicAddresses[1]]);
  assert.deepEqual(calls, []);
  assert.equal((await resolveTarget("http://mock.example:80", { resolveHost })).url.port, "");
  assert.deepEqual(calls, [{ hostname: "mock.example", options: { all: true } }]);
  await assert.rejects(resolveTarget("https://mock.example", {
    resolveHost: async () => [...publicAddresses, { address: "192.168.1.5", family: 4 }],
  }), { code: "non_public_address" });
});

test("pins both lookup callback forms to validated addresses", () => {
  const pinned = createPinnedLookup(publicAddresses);
  pinned("mock.example", { all: true }, (error, addresses) => {
    assert.ifError(error);
    assert.deepEqual(addresses, publicAddresses);
  });
  pinned("mock.example", {}, (error, address, family) => {
    assert.ifError(error);
    assert.equal(address, "8.8.8.8");
    assert.equal(family, 4);
  });
});

test("rejects HTTPS downgrades, redirect IPs and non-default or cross-origin SSE message endpoints", () => {
  const from = new URL("https://mock.example/sse");
  assert.equal(validateRedirect(from, "/next").href, "https://mock.example/next");
  assert.throws(() => validateRedirect(from, "http://mock.example/next"), { code: "https_downgrade" });
  assert.throws(() => validateRedirect(from, "https://[::ffff:127.0.0.1]/next"), { code: "non_public_address" });
  assert.throws(() => validateLegacyEndpoint(from, "https://other.example/messages"), { code: "cross_origin_endpoint" });
  assert.throws(() => validateLegacyEndpoint(from, "https://mock.example:8080/messages"), { code: "invalid_port" });
  assert.equal(validateLegacyEndpoint(from, "/messages?sessionId=demo").origin, from.origin);
});

test("probes Streamable HTTP with JSON initialization, a session header, and a chunked SSE list response", async (t) => {
  const methods = [];
  const options = await mockServer(t, async (request, response) => {
    const message = await readMessage(request);
    methods.push(message.method);
    assert.equal(request.method, "POST");
    assert.equal(request.headers.host, "mock.example");
    assert.equal(request.headers.accept, "application/json, text/event-stream");
    assert.equal(request.headers["content-type"], "application/json");
    assert.equal(request.headers["mcp-protocol-version"], protocolVersion);
    assert.equal(request.headers["user-agent"], "TensorBlock-MCP-Verifier/1.0");
    if (message.method === "initialize") {
      assert.deepEqual(message.params, { protocolVersion, capabilities: {}, clientInfo: { name: "tensorblock-mcp-verifier", version: "1.0.0" } });
      sendJson(response, reply(message.id, initialization), { "Mcp-Session-Id": "demo" });
      return;
    }
    assert.equal(request.headers["mcp-session-id"], "demo");
    if (message.method === "notifications/initialized") {
      assert.equal(message.id, undefined);
      response.writeHead(503).end();
      return;
    }
    response.writeHead(200, { "Content-Type": "text/event-stream; charset=utf-8" });
    response.write(`: heartbeat\r\ndata: ${JSON.stringify(reply(99, {}))}\r\n\r\n`);
    response.write(`data: ${JSON.stringify(reply(message.id, { tools }))}\r`);
    response.end("\n\r\n");
  });
  const target = { ...entry(), links: { endpoint: "https://mock.example/mcp" } };
  const result = await probeServer(target, {
    ...options,
    request(url, requestOptions, callback) {
      assert.equal(url.protocol, "https:");
      assert.equal(requestOptions.servername, "mock.example");
      return options.request(url, requestOptions, callback);
    },
  });
  assert.deepEqual(methods, ["initialize", "notifications/initialized", "tools/list"]);
  assert.equal(result.status, "verified");
  assert.equal(result.endpointReachable, true);
  assert.equal(result.authDetected, "none");
  assert.equal(result.transportDetected, "streamable-http");
  assert.deepEqual(result.serverInfo, serverInfo);
  assert.deepEqual(result.tools, { count: 1, names: ["get:item"], items: [{ name: "get:item", description: "Get item",
    readOnlyHint: true, hasInputSchema: true, requiredParams: ["id"] }] });
});

test("uses Legacy SSE after a 405, accepts a direct initialize reply and closes the stream after tools/list", async (t) => {
  const requests = [];
  let stream;
  let streamClosed;
  const options = await mockServer(t, async (request, response) => {
    requests.push(`${request.method} ${request.url}`);
    if (request.url === "/mcp" && request.method === "POST") {
      response.writeHead(405).end();
    } else if (request.url === "/mcp") {
      assert.equal(request.headers.accept, "text/event-stream");
      response.writeHead(302, { Location: "/sse" }).end();
    } else if (request.url === "/sse") {
      stream = response;
      streamClosed = once(response, "close");
      response.writeHead(200, { "Content-Type": "text/event-stream" });
      response.write("event: endpoint\ndata: /messages?sessionId=legacy\n\n");
    } else {
      const message = await readMessage(request);
      const legacyVersion = "2024-11-05";
      if (message.method === "initialize") {
        sendJson(response, reply(message.id, { ...initialization, protocolVersion: legacyVersion }));
        return;
      }
      assert.equal(request.headers["mcp-protocol-version"], legacyVersion);
      response.writeHead(202).end("Accepted");
      if (message.method === "tools/list") {
        stream.write(`event: message\ndata: ${JSON.stringify(reply(message.id, { tools }))}\n\n`);
      } else {
        assert.equal(message.method, "notifications/initialized");
      }
    }
  });
  const result = await probeServer(entry(), options);
  assert.equal(result.status, "verified");
  assert.equal(result.transportDetected, "sse");
  assert.equal(result.protocolVersion, "2024-11-05");
  assert.deepEqual(result.tools.names, ["get:item"]);
  assert.deepEqual(requests, ["POST /mcp", "GET /mcp", "GET /sse", ...Array(3).fill("POST /messages?sessionId=legacy")]);
  await streamClosed;
});

test("prefers Legacy SSE only for an SSE-only endpoint ending in /sse and validates the advertised target", async (t) => {
  let requests = 0;
  const options = await mockServer(t, (request, response) => {
    requests++;
    assert.equal(request.method, "GET");
    response.writeHead(200, { "Content-Type": "text/event-stream" });
    response.write("event: endpoint\ndata: http://other.example/messages\n\n");
  });
  const result = await probeServer(entry("/sse", ["sse"]), options);
  assert.equal(requests, 1);
  assert.equal(result.status, "blocked_ssrf");
  assert.equal(result.error, "cross_origin_endpoint");
});

test("only probes public Apify slugs and rejects templates before DNS", async (t) => {
  const options = await mockServer(t, (_request, response) => response.writeHead(401).end());
  const probe = endpoint => probeServer({ ...entry(), links: { endpoint } }, options);
  const actor = "https://mcp.apify.com/?actors=user/project-name";
  assert.equal((await probe(actor)).status, "auth_required");
  for (const url of [actor + "&token=x", actor.replace("apify.com", "example.org"),
    actor.replace("project-name", "<name>"), "https://example.org/{tenant}/mcp", "https://example.org/%3cid%3e"]) {
    assert.equal((await probe(url)).status, "blocked_ssrf");
  }
});

test("does not follow POST redirects and re-resolves each Legacy SSE GET redirect", async (t) => {
  const requests = [];
  const resolutions = [];
  const options = await mockServer(t, (request, response) => {
    requests.push(`${request.method} ${request.url}`);
    response.writeHead(307, { Location: "http://redirect.example/sse" }).end();
  }, async (hostname) => {
    resolutions.push(hostname);
    return hostname === "redirect.example" ? [{ address: "10.0.0.1", family: 4 }] : publicAddresses;
  });
  assert.equal((await probeServer(entry(), options)).httpStatus, 307);
  const result = await probeServer(entry("/sse", ["sse"]), options);
  assert.equal(result.status, "blocked_ssrf");
  assert.deepEqual(requests, ["POST /mcp", "GET /sse"]);
  assert.deepEqual(resolutions, ["mock.example", "mock.example", "redirect.example"]);
});

test("follows at most three GET redirects", async (t) => {
  const requests = [];
  const options = await mockServer(t, (request, response) => {
    requests.push(`${request.method} ${request.url}`);
    if (request.method === "POST") {
      response.writeHead(406).end();
      return;
    }
    response.writeHead(302, { Location: `/redirect-${requests.length}` }).end();
  });
  const result = await probeServer(entry(), options);
  assert.equal(result.error, "too_many_redirects");
  assert.deepEqual(requests, ["POST /mcp", "GET /mcp", "GET /redirect-2", "GET /redirect-3", "GET /redirect-4"]);
});

test("classifies authentication and exposes only a safe error code", async (t) => {
  const options = await mockServer(t, (_request, response) => {
    response.writeHead(401, { "WWW-Authenticate": 'Bearer resource_metadata="https://mock.example/oauth"' });
    response.end("private details");
  });
  const result = await probeServer(entry(), options);
  assert.equal(result.status, "auth_required");
  assert.equal(result.endpointReachable, true);
  assert.equal(result.authDetected, "oauth");
  assert.equal(result.httpStatus, 401);
  assert.equal(result.error, "auth_required");
  assert.equal(detectAuth("Bearer realm=example"), "bearer");
  assert.equal(detectAuth("ApiKey realm=example"), "api-key");
  assert.equal(detectAuth("Basic realm=example"), "unknown");
  const blocked = await probeServer({ ...entry(), links: { endpoint: "http://168.63.129.16/mcp" } });
  assert.equal(blocked.status, "blocked_ssrf");
  assert.equal(blocked.httpStatus, null);
  assert.equal(blocked.error, "non_public_address");
});

test("retries only rejected HTTP initialization once and bounds large tool lists", async (t) => {
  const versions = [];
  const options = await mockServer(t, async (request, response) => {
    const msg = await readMessage(request);
    const version = request.headers["mcp-protocol-version"];
    if (msg.method === "initialize") {
      versions.push(version);
      assert.equal(version, msg.params.protocolVersion);
      if (version === protocolVersion || request.url === "/always400") {
        if (request.url === "/rpc") {
          return sendJson(response, { jsonrpc: "2.0", id: msg.id, error: { message: "Unsupported protocol version" } });
        }
        return response.writeHead(400).end();
      }
      return sendJson(response, reply(msg.id, { ...initialization, protocolVersion: version }));
    }
    assert.equal(version, "2025-11-25");
    if (msg.method === "notifications/initialized") return response.writeHead(202).end();
    assert.equal(msg.method, "tools/list");
    const size = request.url === "/too-large" ? 2 * 1024 * 1024 : 600 * 1024;
    sendJson(response, reply(msg.id, { tools, padding: "x".repeat(size) }));
  });
  for (const path of ["/mcp", "/rpc", "/too-large", "/always400"]) {
    const result = await probeServer(entry(path), options);
    assert.deepEqual(versions.splice(0), [protocolVersion, "2025-11-25"]);
    if (path === "/too-large") assert.equal(result.error, "body_too_large");
    else if (path === "/always400") assert.equal(result.httpStatus, 400);
    else assert.equal(result.status, "verified");
  }
});

test("distinguishes explicit missing API credentials from unrelated RPC errors", async (t) => {
  const options = await mockServer(t, async (request, response) => {
    const msg = await readMessage(request);
    const message = request.url === "/key" ? "Invalid or missing GramClaw API key." :
      request.url === "/token" ? "Missing API token" : "Missing tool";
    sendJson(response, { jsonrpc: "2.0", id: msg.id, error: { code: -32000, message } });
  });
  for (const path of ["/key", "/token"]) {
    const result = await probeServer(entry(path), options);
    assert.equal(result.status, "auth_required");
    assert.equal(result.authDetected, "api-key");
  }
  assert.equal((await probeServer(entry(), options)).error, "rpc_error");
});

test("caps chunked responses and DNS or streaming waits", async (t) => {
  const options = await mockServer(t, (request, response) => {
    if (request.url === "/oversized") {
      response.writeHead(200, { "Content-Type": "application/json" });
      response.write("x".repeat(512 * 1024 + 1));
    } else {
      response.writeHead(200, { "Content-Type": "text/event-stream" });
      response.write(": open indefinitely\n\n");
    }
  });
  assert.equal((await probeServer(entry("/oversized"), options)).error, "body_too_large");
  assert.equal((await probeServer(entry(), { ...options, timeoutMs: 100 })).error, "timeout");
  assert.equal((await probeServer(entry(), { resolveHost: () => new Promise(() => {}), timeoutMs: 30 })).error, "timeout");
});

test("sanitizes tool metadata, deduplicates names and enforces list and text limits", () => {
  const hundreds = Array.from({ length: 105 }, (_, i) => ({ name: `get/${i}` }));
  const required = ["valid", "valid", "invalid name", ...Array.from({ length: 12 }, (_, i) => `p${i}`)];
  const sanitized = sanitizeTools([{ name: "invalid name" }, { name: "x".repeat(65) },
    { name: "demo:tool-1", description: `\u0001${"x".repeat(245)}\u007f`, annotations: { readOnlyHint: false }, inputSchema: { required } },
    { name: "demo:tool-1" }, ...hundreds]);
  assert.equal(sanitized.count, 100);
  assert.equal(sanitized.names[0], "demo:tool-1");
  assert.equal(sanitized.items[0].description, "x".repeat(240));
  assert.equal(sanitized.items[0].readOnlyHint, false);
  assert.equal(sanitized.items[0].hasInputSchema, true);
  assert.deepEqual(sanitized.items[0].requiredParams, ["valid", "p0", "p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8"]);
  assert.equal(sanitized.items[1].readOnlyHint, null);
  assert.equal(sanitized.items[1].hasInputSchema, false);
});

const checkedAt = "2026-12-12T02:00:00.000Z";
function observation(id, status, endpoint = `https://${id}.example/mcp`) {
  return { id, status, endpoint, checkedAt, transportDetected: status === "verified" ? "sse" : null };
}

test("suppresses baseline alerts, tracks three failures once, and resets on recovery or endpoint change", () => {
  const success = observation("one", "verified");
  const failure = observation("one", "unreachable");
  const baseline = buildSnapshot([success], null);
  assert.equal(baseline.baselineMissing, true);
  assert.deepEqual(baseline.newlyVerifiedIds, []);
  assert.deepEqual(baseline.newlyFailingIds, []);
  let previous = baseline;
  for (let count = 1; count <= 4; count++) {
    previous = buildSnapshot([failure], previous);
    assert.equal(previous.servers.one.consecutiveFailures, count);
    assert.equal(previous.servers.one.previouslyVerified, true);
    assert.equal(previous.servers.one.verifiedAt, checkedAt);
    assert.equal(previous.servers.one.transportDetected, count < 3 ? "sse" : null);
    assert.deepEqual(previous.newlyFailingIds, count === 3 ? ["one"] : []);
  }
  const recovered = buildSnapshot([success], previous);
  assert.equal(recovered.servers.one.consecutiveFailures, 0);
  assert.deepEqual(recovered.newlyVerifiedIds, ["one"]);
  const changed = buildSnapshot([observation("one", "unreachable", "https://new.example/mcp")], recovered);
  assert.equal(changed.servers.one.previouslyVerified, false);
  assert.equal(changed.servers.one.consecutiveFailures, 1);
  const auth = buildSnapshot([observation("one", "auth_required")], recovered);
  const failedAfterAuth = buildSnapshot([failure], auth);
  assert.equal(failedAfterAuth.servers.one.transportDetected, null);
});

test("circuit breaker requires ten previously verified entries and strictly more than half failing", () => {
  const verified = Array.from({ length: 10 }, (_, i) => observation(`mock-${i}`, "verified"));
  const results = (failures) => verified.map(({ id }, i) => observation(id, i < failures ? "unreachable" : "verified"));
  const baseline = buildSnapshot(verified, null);
  assert.equal(buildSnapshot(results(5), baseline).abortedByCircuitBreaker, false);
  assert.equal(buildSnapshot(results(6), baseline).abortedByCircuitBreaker, true);
  assert.equal(buildSnapshot(results(10), buildSnapshot(verified.slice(0, 9), null)).abortedByCircuitBreaker, false);
});

test("includes endpoint entries with unknown transport and supports bounded, targeted CLI runs", () => {
  const options = parseArgs(["--ids", "mock, other", "--max-servers", "1", "--concurrency", "99", "--timeout-ms", "20000"]);
  assert.equal(options.concurrency, 20);
  assert.equal(options.timeoutMs, 10000);
  assert.throws(() => parseArgs(["--timeout-ms", "0"]), /positive integer/);
  assert.throws(() => parseArgs(["--catalog"]), /Missing value/);
  assert.deepEqual(selectTargets([{ id: "skip" }, { id: "other", links: { endpoint: "  " } }, entry()], options), [entry()]);
});

test("writes the circuit breaker report and exits 2 without making network requests", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "mcp-probe-test-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const catalogPath = join(dir, "catalog.json");
  const outputPath = join(dir, "snapshot.json");
  const baselinePath = join(dir, "baseline.json");
  const catalog = Array.from({ length: 10 }, (_, i) => ({ ...entry(), id: `mock-${i}`, links: { endpoint: "http://127.0.0.1/mcp" } }));
  const baseline = buildSnapshot(catalog.map(({ id, links }) => observation(id, "verified", links.endpoint)), null);
  await writeFile(catalogPath, JSON.stringify(catalog));
  await writeFile(baselinePath, JSON.stringify(baseline));
  const script = fileURLToPath(new URL("./probe-remote-mcp.mjs", import.meta.url));
  const executable = join(dir, "probe.mjs");
  await symlink(script, executable);
  await assert.rejects(exec(process.execPath, [executable, "--catalog", catalogPath, "--previous", baselinePath, "--output", outputPath]), { code: 2 });
  const report = JSON.parse(await readFile(outputPath, "utf8"));
  assert.equal(report.abortedByCircuitBreaker, true);
  assert.equal(report.summary.blocked_ssrf, 10);
});

test("only authenticated complete baselines round-trip, and an invalid baseline cannot silently reset", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), "protected-probe-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const script = fileURLToPath(new URL("./probe-snapshot.mjs", import.meta.url));
  const key = (await import("node:crypto")).randomBytes(32).toString("hex");
  const env = { REMOTE_PROBE_KEY: key };
  const plain = join(directory, "input.json");
  const sealed = join(directory, "snapshot.enc");
  const restored = join(directory, "restored.json");
  const sample = observation("one", "verified");
  const catalog = join(directory, "catalog.json");
  await writeFile(catalog, JSON.stringify([{ id: sample.id, links: { endpoint: sample.endpoint } }]));
  const baseline = JSON.stringify({ ...buildSnapshot([sample], null), targetCount: 1, skippedCount: 0 });
  await writeFile(plain, baseline);
  const run = (...args) => exec(process.execPath, [script, ...args], { env });
  await assert.rejects(run("seal", plain, sealed, "update", catalog));
  await run("seal", plain, sealed, "initial", catalog);
  await run("open", sealed, restored);
  assert.equal(await readFile(restored, "utf8"), baseline);
  const data = await readFile(sealed);
  data[15] ^= 1;
  await writeFile(sealed, data);
  await assert.rejects(run("open", sealed, join(directory, "invalid.json")));
  await assert.rejects(readFile(join(directory, "invalid.json")), { code: "ENOENT" });
});
