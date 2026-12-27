# Awesome MCP Servers

<a href="#catalog"><img src="https://img.shields.io/badge/servers-1942-brightgreen" alt="Servers"></a>
<a href="https://github.com/mcpHQ/awesome-mcp-servers" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/github/stars/mcpHQ/awesome-mcp-servers?style=flat&logo=github" alt="GitHub stars"></a>
<a href="https://github.com/mcpHQ/awesome-mcp-servers/commits/main" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/github/last-commit/mcpHQ/awesome-mcp-servers" alt="Last commit"></a>
<a href="https://github.com/mcpHQ/awesome-mcp-servers/actions/workflows/link-check.yml" target="_blank" rel="noopener noreferrer"><img src="https://github.com/mcpHQ/awesome-mcp-servers/actions/workflows/link-check.yml/badge.svg" alt="Link check"></a>
<a href="https://modelcontextprotocol.io" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/protocol-MCP-blue" alt="MCP"></a>
<a href="LICENSE" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT"></a>

**A hand-curated, link-checked catalog of <a href="https://modelcontextprotocol.io" target="_blank" rel="noopener noreferrer">Model Context Protocol (MCP)</a> servers, with a <a href="https://mcphq.org/" target="_blank" rel="noopener noreferrer">searchable directory</a> and a [JSON API](#use-the-data).**

<a href="https://mcphq.org/" target="_blank" rel="noopener noreferrer">
  <img src="assets/site-preview.png" alt="mcpHQ: searchable MCP server directory with filters, install configs, and a stack builder">
</a>

<p align="center"><b><a href="https://mcphq.org/" target="_blank" rel="noopener noreferrer">Open the mcpHQ directory →</a></b></p>

MCP is an open protocol that lets AI applications connect to external tools and data through a standardized client-server interface. This list focuses on well-scoped, source-available servers that extend AI workflows with databases, developer tools, browsers, cloud services, and more.

## Why this list

- **Curated, not scraped.** Every entry is reviewed against the [quality criteria](#quality-criteria). Spam, impersonators, and abandoned forks are rejected.
- **No dead links.** Every link is checked on each pull request and again every week. Broken entries get fixed or removed.
- **Structured data.** Every server has a category, language, provider, tags, and a protocol, vendor, or community backing in <a href="data/servers.json" target="_blank" rel="noopener noreferrer">data/servers.json</a>. Repository, license, pricing, transport, auth, install command, and a verified date are recorded when known. The README, category lists in <a href="catalog/" target="_blank" rel="noopener noreferrer">catalog/</a>, <a href="llms.txt" target="_blank" rel="noopener noreferrer">llms.txt</a>, <a href="llms-full.txt" target="_blank" rel="noopener noreferrer">llms-full.txt</a>, and the website are generated from that file.
- **Ready to plug in.** Every server has its own page on the website with configs for Cursor, VS Code, Claude Code, Claude Desktop, and Codex, plus a last-checked date when a reviewer has recorded one. Hosted servers also get one-click install links, and you can merge several into one config with the stack builder.
- **Built to be reused.** You can pull the whole catalog as JSON into your own tools, agents, or dashboards.

If this list saves you time, please ⭐ star the repo. It helps other people find it.

## Quick Links

- <a href="https://mcphq.org/" target="_blank" rel="noopener noreferrer">mcpHQ directory</a>: search, filter, and install servers
- <a href="https://mcphq.org/changelog/" target="_blank" rel="noopener noreferrer">Weekly changelog</a>: new protocol and vendor servers, plus removals
- <a href="https://mcphq.org/stack/" target="_blank" rel="noopener noreferrer">Stack builder</a>: merge several servers into one client config
- [Use the data](#use-the-data): JSON API and LLM catalog files
- <a href="https://mcphq.org/llms.txt" target="_blank" rel="noopener noreferrer">LLM index</a>: short catalog index for agents
- [Listed on mcpHQ badge](#listed-on-mcphq-badge): for server maintainers
- <a href="https://registry.modelcontextprotocol.io/" target="_blank" rel="noopener noreferrer">Official MCP Registry</a>
- <a href="https://modelcontextprotocol.io/specification/latest" target="_blank" rel="noopener noreferrer">MCP Specification</a>
- <a href="https://github.com/modelcontextprotocol/servers" target="_blank" rel="noopener noreferrer">Reference Servers</a>
- <a href="CONTRIBUTING.md" target="_blank" rel="noopener noreferrer">Contributing Guide</a>

## Catalog

1942 servers across 14 categories. Open a category for the full list, or search the <a href="https://mcphq.org/" target="_blank" rel="noopener noreferrer">mcpHQ directory</a>.

- <a id="official-and-reference"></a>🛡️ <a href="catalog/official-and-reference.md" target="_blank" rel="noopener noreferrer">Official and Reference Servers</a> (11)
- <a id="databases-and-storage"></a>🗄️ <a href="catalog/databases-and-storage.md" target="_blank" rel="noopener noreferrer">Databases and Storage</a> (22)
- <a id="developer-tools-and-code-intelligence"></a>🛠️ <a href="catalog/developer-tools-and-code-intelligence.md" target="_blank" rel="noopener noreferrer">Developer Tools and Code Intelligence</a> (194)
- <a id="browsers-search-and-web-automation"></a>🌐 <a href="catalog/browsers-search-and-web-automation.md" target="_blank" rel="noopener noreferrer">Browsers, Search, and Web Automation</a> (193)
- <a id="filesystems-and-documents"></a>📁 <a href="catalog/filesystems-and-documents.md" target="_blank" rel="noopener noreferrer">Filesystems and Documents</a> (58)
- <a id="cloud-and-infrastructure"></a>☁️ <a href="catalog/cloud-and-infrastructure.md" target="_blank" rel="noopener noreferrer">Cloud and Infrastructure</a> (61)
- <a id="communication-and-productivity"></a>💬 <a href="catalog/communication-and-productivity.md" target="_blank" rel="noopener noreferrer">Communication and Productivity</a> (267)
- <a id="ai-agents-and-memory"></a>🤖 <a href="catalog/ai-agents-and-memory.md" target="_blank" rel="noopener noreferrer">AI, Agents, and Memory</a> (188)
- <a id="data-analytics-and-bi"></a>📊 <a href="catalog/data-analytics-and-bi.md" target="_blank" rel="noopener noreferrer">Data, Analytics, and BI</a> (276)
- <a id="legal-and-court-data"></a>⚖️ <a href="catalog/legal-and-court-data.md" target="_blank" rel="noopener noreferrer">Legal and Court Data</a> (25)
- <a id="security-and-identity"></a>🔒 <a href="catalog/security-and-identity.md" target="_blank" rel="noopener noreferrer">Security and Identity</a> (84)
- <a id="finance-commerce-and-business-apps"></a>💳 <a href="catalog/finance-commerce-and-business-apps.md" target="_blank" rel="noopener noreferrer">Finance, Commerce, and Business Apps</a> (421)
- <a id="utilities-and-examples"></a>🧰 <a href="catalog/utilities-and-examples.md" target="_blank" rel="noopener noreferrer">Utilities and Examples</a> (127)
- <a id="logistics-and-shipping"></a>🚚 <a href="catalog/logistics-and-shipping.md" target="_blank" rel="noopener noreferrer">Logistics and Shipping</a> (15)

## Use the Data

The full catalog is published with every website deploy:

| File | URL |
| --- | --- |
| Servers | <a href="https://mcphq.org/api/servers.json" target="_blank" rel="noopener noreferrer">https://mcphq.org/api/servers.json</a> |
| Categories | <a href="https://mcphq.org/api/categories.json" target="_blank" rel="noopener noreferrer">https://mcphq.org/api/categories.json</a> |
| LLM index | <a href="https://mcphq.org/llms.txt" target="_blank" rel="noopener noreferrer">https://mcphq.org/llms.txt</a> |
| LLM full catalog | <a href="https://mcphq.org/llms-full.txt" target="_blank" rel="noopener noreferrer">https://mcphq.org/llms-full.txt</a> |

```bash
curl -s https://mcphq.org/api/servers.json | jq '.[] | select(.backing != "community") | .name'
```

The fields are described in <a href="data/servers.schema.json" target="_blank" rel="noopener noreferrer">data/servers.schema.json</a>. Please link back to this repo if you build on the data.

## Listed on mcpHQ Badge

If your server is in this catalog, you can add this badge to your README:

<a href="https://github.com/mcpHQ/awesome-mcp-servers" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Listed%20on-mcpHQ-8A2BE2" alt="Listed on mcpHQ"></a>

```markdown
[![Listed on mcpHQ](https://img.shields.io/badge/Listed%20on-mcpHQ-8A2BE2)](https://github.com/mcpHQ/awesome-mcp-servers)
```

## Quality Criteria

An entry is accepted if the server is:

- **Purposeful**: clear tools/resources for a real workflow
- **Discoverable**: public repo, docs, or registry listing
- **Maintainable**: recent activity or official backing
- **Safe to evaluate**: no obvious spam or impersonation

An entry is removed if its link stays broken, its repository is archived without a maintained successor, or it turns out to be misleading about what it does or who backs it.

## Contribute

Found a great MCP server? Read <a href="CONTRIBUTING.md" target="_blank" rel="noopener noreferrer">CONTRIBUTING.md</a> and open a PR with an entry in `data/servers.json`.

Then regenerate the README, category lists, and LLM catalog files:

```bash
npm run generate
npm run validate
```

See <a href="site/README.md" target="_blank" rel="noopener noreferrer">site/README.md</a> for how the website is built and how to preview it locally.

## License

This list is released under the <a href="LICENSE" target="_blank" rel="noopener noreferrer">MIT License</a>.
