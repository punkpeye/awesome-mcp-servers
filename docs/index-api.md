# TensorBlock MCP Index API

The TensorBlock MCP Index API exposes the generated catalog as HTTP JSON. It is intended for agents, clients, and lightweight integrations that need to search MCP servers or generate install configs without parsing markdown.

Hosted API:

```text
https://mcp-index.tensorblock.co
```

## Repository moves

For a repository rename, transfer or host change, update the category link and
move the metadata file to the new ID in the same PR. Preserve its claim and
maintainers, set `id` and `source.projectUrl` to the new values, and append the
exact old listing URL to `source.previousProjectUrls` (create the sidecar if
needed). Keep all earlier URLs there too. Link the original project's migration
notice and, for a claimed profile, the maintainer's request or approval.

The catalog exposes those retired IDs as `previousIds` on the single current
profile. Existing profile, badge and install-config links resolve to that
profile. A migration does not itself confer verification.

## Endpoints

Create a free key at [MCP API Keys](https://www.tensorblock.co/mcp/api-keys)
using GitHub sign-in. Send `Authorization: Bearer <your-key>` on search,
recent/updated collections, JSON profiles and install configs (including TOML).
When `REGISTRY_REQUIRE_API_KEY=true`, missing keys return 401 with the keys-page
link. Invalid/revoked keys return 401; a validation outage returns 503, never
anonymous data. Keyed responses are `private, no-store`.

When limits are enabled, Free includes 10 successful requests per UTC minute,
50 per UTC day and 100 returned records per UTC day, shared across all keys and
endpoints for the account. A response that would exceed any limit returns 429
with `Retry-After` in seconds, no results and no charge against usage.
Try a smaller page if only a few records remain. For unlimited Partner access,
submit the free Google Form linked from [MCP API Keys](https://www.tensorblock.co/mcp/api-keys).
Your existing keys keep working. Never enter a key in the form.

Discovery, categories, health, HTML profiles and badges remain public. GitHub
submissions, claims and metadata corrections are unchanged. No payment is needed.

```bash
export MCP_INDEX_API_URL="https://mcp-index.tensorblock.co"
export MCP_REGISTRY_API_KEY="<your-registry-key>"
```

```text
GET /
GET /health
GET /v1
GET /v1/categories
GET /v1/servers?query=&category=&transport=&auth=&limit=
GET /v1/servers/recent?limit=
GET /v1/servers/updated?limit=
GET /v1/servers/{id}
GET /v1/servers/{id}/badge.svg
GET /v1/servers/{id}/install-config?client=claude-desktop|cursor|codex|vscode
GET /v1/servers/{id}/install-config?client=codex&format=toml
```

## Examples

Discover available endpoints:

```bash
curl "$MCP_INDEX_API_URL/"
```

Check API health and deployment fingerprint:

```bash
curl "$MCP_INDEX_API_URL/health"
```

```json
{
  "status": "ok",
  "catalogEntries": 7729,
  "loadedAt": "2026-07-08T00:00:00.000Z",
  "build": {
    "commitSha": "694bc1a8c555e6d6df6dfe2ee1b04b7ae866eee5",
    "builtAt": "2026-07-08T00:11:55.000Z"
  },
  "uptimeSeconds": 60
}
```

Search for Postgres servers:

```bash
curl -H "Authorization: Bearer $MCP_REGISTRY_API_KEY" "$MCP_INDEX_API_URL/v1/servers?query=postgres&limit=5"
```

Filter by category and transport:

```bash
curl -H "Authorization: Bearer $MCP_REGISTRY_API_KEY" "$MCP_INDEX_API_URL/v1/servers?category=Databases&transport=stdio"
```

Fetch recently added servers:

```bash
curl -H "Authorization: Bearer $MCP_REGISTRY_API_KEY" "$MCP_INDEX_API_URL/v1/servers/recent?limit=12"
```

Fetch recently updated catalog entries:

```bash
curl -H "Authorization: Bearer $MCP_REGISTRY_API_KEY" "$MCP_INDEX_API_URL/v1/servers/updated?limit=12"
```

Server summaries include `sourcePullRequest` when known and `lastUpdatedAt` when the catalog builder can derive it from git history. The `recent` and `updated` collections sort by `lastUpdatedAt`, using source pull request numbers as an additional ordering signal when timestamps tie.

Fetch a full server profile:

```bash
curl -H "Authorization: Bearer $MCP_REGISTRY_API_KEY" "$MCP_INDEX_API_URL/v1/servers/github-crystaldba-postgres-mcp-22e80ea8"
```

Open a shareable website profile page:

```text
https://tensorblock.co/mcp/servers/github-crystaldba-postgres-mcp-22e80ea8
```

The API also keeps `GET /servers/{id}` as a lightweight HTML fallback, but the canonical community profile is hosted on the TensorBlock website.

Embed an MCP Index badge in a project README:

```markdown
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-crystaldba-postgres-mcp-22e80ea8/badge.svg)](https://tensorblock.co/mcp/servers/github-crystaldba-postgres-mcp-22e80ea8)
```

Generate an install config:

```bash
curl -H "Authorization: Bearer $MCP_REGISTRY_API_KEY" "$MCP_INDEX_API_URL/v1/servers/github-crystaldba-postgres-mcp-22e80ea8/install-config?client=claude-desktop"
```

## Railway Deployment

The API is designed to run as a Railway service from this repository.

Build command:

```bash
npm run catalog:build && npm run profiles:build && npm run build
```

Start command:

```bash
npm run start
```

The service reads `data/catalog.json` on startup and keeps it in memory. Every deploy includes the latest generated catalog from the repository. API Key validation and per-user usage use the Forge backend; public website reads use an independently authenticated, rate-limited website service credential. See [access rollout](registry-access.md) before enabling mandatory keys.

## Automatic Refresh

The deployment workflow runs on every push to `main` that touches the catalog, docs, API package, schema, or Railway config. It rebuilds `data/catalog.json` and `data/profiles/*.json`, writes `data/build-info.json`, and verifies the live `/health` deployment fingerprint before finishing, so newly merged server entries are reflected by the live API after the Railway deployment succeeds.

The workflow requires a GitHub repository secret named `RAILWAY_TOKEN` with deploy access to the Railway project.


### Native client output

The JSON response preserves `config.mcpServers` for API consumers. For preview and
copy use `nativeConfig.content`. If absent, read `notes` instead of copying a placeholder.

| Client | Native destination |
| --- | --- |
| Claude Desktop | Local: `claude_desktop_config.json`. Remote: HTTPS URL for [Connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp), not a JSON file. |
| Cursor | `.cursor/mcp.json` |
| VS Code | [Copilot user config](https://code.visualstudio.com/docs/agents/reference/mcp-configuration) in `~/.copilot/mcp-config.json`, not the legacy editor file |
| Codex | `config.toml` for stdio or Streamable HTTP |

`nativeConfig.format` is `json`, `toml`, or `url`. File-based outputs include
`filename`. The Codex content is a TOML MCP section, not a whole configuration
file. Merge the section into the existing file; do not replace other settings.
See the [official Codex MCP configuration documentation](https://learn.chatgpt.com/docs/extend/mcp).

For directly copyable text, request:

```sh
curl -H "Authorization: Bearer $MCP_REGISTRY_API_KEY" "$MCP_INDEX_API_URL/v1/servers/github-crystaldba-postgres-mcp-22e80ea8/install-config?client=codex&format=toml"
```

This opt-in response is `text/plain; charset=utf-8`. Other client targets retain
JSON output. Unsupported format/client combinations return a JSON 400 error.
Requesting TOML without a compatible target returns a JSON 422 error.
Environment values remain placeholders from the catalog; the generator does not
read local credentials, contact MCP servers, or change install-confidence scores.

Run `npm run catalog:build` then `npm run config:audit` (Python 3.11+ for TOML).
CI checks every client output without running catalog commands. Missing metadata
and review hints are non-blocking; broken output and falsely ready placeholders fail CI.

Example paths and URL parameters are editable templates, not install-ready targets.
Remote notes use the scheduled probe for the same URL. Only a fresh successful
handshake and `tools/list` count as verified; an auth challenge is not a pass.
This does not verify a local command on the same profile.

`npm run config:handshake` requires Docker. It compares two reviewed stdio targets
with expected arguments and runs pinned versions offline after image build.
It never executes catalog input or calls tools.
