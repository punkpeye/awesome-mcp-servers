# Awesome MCP Servers

[![Servers](https://img.shields.io/badge/servers-1553-brightgreen)](#catalog)
[![GitHub stars](https://img.shields.io/github/stars/mcpHQ/awesome-mcp-servers?style=flat&logo=github)](https://github.com/mcpHQ/awesome-mcp-servers/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/mcpHQ/awesome-mcp-servers)](https://github.com/mcpHQ/awesome-mcp-servers/commits/main)
[![Link check](https://github.com/mcpHQ/awesome-mcp-servers/actions/workflows/link-check.yml/badge.svg)](https://github.com/mcpHQ/awesome-mcp-servers/actions/workflows/link-check.yml)
[![MCP](https://img.shields.io/badge/protocol-MCP-blue)](https://modelcontextprotocol.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**A hand-curated, link-checked catalog of [Model Context Protocol (MCP)](https://modelcontextprotocol.io) servers, with a [searchable directory](https://mcphq.org/) and a [JSON API](#use-the-data).**

<a href="https://mcphq.org/" target="_blank" rel="noopener noreferrer">
  <img src="assets/site-preview.png" alt="mcpHQ: searchable MCP server directory with filters, install configs, and a stack builder">
</a>

<p align="center"><b><a href="https://mcphq.org/">Open the mcpHQ directory →</a></b></p>

MCP is an open protocol that lets AI applications connect to external tools and data through a standardized client-server interface. This list focuses on well-scoped, source-available servers that extend AI workflows with databases, developer tools, browsers, cloud services, and more.

## Why this list

- **Curated, not scraped.** Every entry is reviewed against the [quality criteria](#quality-criteria). Spam, impersonators, and abandoned forks are rejected.
- **No dead links.** Every link is checked on each pull request and again every week. Broken entries get fixed or removed.
- **Structured data.** Every server has a category, language, provider, tags, and an official/community flag in [`data/servers.json`](data/servers.json). Repository, license, pricing, transport, auth, install command, and a verified date are recorded when known. The README, [`llms.txt`](llms.txt), [`llms-full.txt`](llms-full.txt), and the website are generated from that file.
- **Ready to plug in.** Every server has its own page on the website. Hosted servers come with one-click install links and configs for Cursor, VS Code, Claude Code, Claude Desktop, and Codex, and you can merge several into one config with the stack builder.
- **Built to be reused.** You can pull the whole catalog as JSON into your own tools, agents, or dashboards.

If this list saves you time, please ⭐ star the repo. It helps other people find it.

## Quick Links

- [mcpHQ directory](https://mcphq.org/): search, filter, and install servers
- [Stack builder](https://mcphq.org/stack/): merge several servers into one client config
- [Use the data](#use-the-data): JSON API and LLM catalog files
- [LLM index](https://mcphq.org/llms.txt): short catalog index for agents
- [Listed on mcpHQ badge](#listed-on-mcphq-badge): for server maintainers
- [Official MCP Registry](https://registry.modelcontextprotocol.io/)
- [MCP Specification](https://modelcontextprotocol.io/specification/latest)
- [Reference Servers](https://github.com/modelcontextprotocol/servers)
- [Contributing Guide](CONTRIBUTING.md)

## Catalog

- [Official and Reference Servers](#official-and-reference) (11)
- [Databases and Storage](#databases-and-storage) (20)
- [Developer Tools and Code Intelligence](#developer-tools-and-code-intelligence) (164)
- [Browsers, Search, and Web Automation](#browsers-search-and-web-automation) (168)
- [Filesystems and Documents](#filesystems-and-documents) (50)
- [Cloud and Infrastructure](#cloud-and-infrastructure) (53)
- [Communication and Productivity](#communication-and-productivity) (214)
- [AI, Agents, and Memory](#ai-agents-and-memory) (151)
- [Data, Analytics, and BI](#data-analytics-and-bi) (215)
- [Legal and Court Data](#legal-and-court-data) (16)
- [Security and Identity](#security-and-identity) (74)
- [Finance, Commerce, and Business Apps](#finance-commerce-and-business-apps) (329)
- [Utilities and Examples](#utilities-and-examples) (83)
- [Logistics and Shipping](#logistics-and-shipping) (5)

<a id="official-and-reference"></a>

## Official and Reference Servers

Reference implementations, SDKs, and core protocol tooling from the MCP ecosystem.

- **[MCP Everything](https://github.com/modelcontextprotocol/servers/tree/main/src/everything)** `Official` `TypeScript` — Reference server exposing prompts, resources, and tools for protocol testing. ([source](https://github.com/modelcontextprotocol/servers))  
  `reference` `testing` `official`
- **[MCP Fetch](https://github.com/modelcontextprotocol/servers/tree/main/src/fetch)** `Official` `Python` — Fetch web content and convert HTML to markdown for LLM consumption. ([source](https://github.com/modelcontextprotocol/servers))  
  `reference` `web` `official`
- **[MCP Filesystem](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem)** `Official` `TypeScript` — Secure local filesystem access with configurable allowed directories. ([source](https://github.com/modelcontextprotocol/servers))  
  `reference` `filesystem` `official`
- **[MCP Git](https://github.com/modelcontextprotocol/servers/tree/main/src/git)** `Official` `Python` — Read, search, and manipulate Git repositories through MCP tools. ([source](https://github.com/modelcontextprotocol/servers))  
  `reference` `git` `official`
- **[MCP Inspector](https://github.com/modelcontextprotocol/inspector)** `Official` `TypeScript` — Visual testing tool for debugging MCP server capabilities and messages.  
  `debugging` `testing` `official`
- **[MCP Memory](https://github.com/modelcontextprotocol/servers/tree/main/src/memory)** `Official` `TypeScript` — Knowledge graph memory for persistent entities and relationships. ([source](https://github.com/modelcontextprotocol/servers))  
  `reference` `memory` `official`
- **[MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk)** `Official` `Python` — Official Python SDK for building MCP servers and clients.  
  `sdk` `python` `official`
- **[MCP Registry](https://github.com/modelcontextprotocol/registry)** `Official` `Go` — Official MCP registry service and API for discovering publicly available MCP servers.  
  `registry` `discovery` `official`
- **[MCP Sequential Thinking](https://github.com/modelcontextprotocol/servers/tree/main/src/sequentialthinking)** `Official` `TypeScript` — Structured step-by-step reasoning tool for complex problem solving. ([source](https://github.com/modelcontextprotocol/servers))  
  `reference` `reasoning` `official`
- **[MCP Time](https://github.com/modelcontextprotocol/servers/tree/main/src/time)** `Official` `Python` — Time and timezone conversion utilities for agents and assistants. ([source](https://github.com/modelcontextprotocol/servers))  
  `reference` `time` `official`
- **[MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)** `Official` `TypeScript` — Official TypeScript SDK for building MCP servers and clients.  
  `sdk` `typescript` `official`

<a id="databases-and-storage"></a>

## Databases and Storage

Query, manage, and explore databases, vector stores, and data warehouses.

- **[Chroma MCP Server](https://github.com/chroma-core/chroma-mcp)** `Official` `Python` — Vector search and embedding storage with Chroma collections.  
  `vector` `embeddings` `rag`
- **[DBHub](https://github.com/bytebase/dbhub)** `Official` `Go` — Universal database gateway supporting PostgreSQL, MySQL, SQL Server, SQLite, and MariaDB.  
  `sql` `postgres` `mysql`
- **[Dynobase MCP Server](https://dynobase.dev/dynamodb-mcp-server/)** `Official` `TypeScript` — Local MCP server in the Dynobase DynamoDB desktop app that lets AI clients list tables, read schemas and run queries through existing AWS profiles, read-only by default.  
  `dynamodb` `aws` `nosql` `partiql` `read-only`
- **[Elasticsearch MCP Server](https://github.com/elastic/mcp-server-elasticsearch)** `Official` `TypeScript` — Search and analyze data in Elasticsearch clusters via MCP.  
  `search` `analytics` `elastic`
- **[HutchDB MCP Server](https://github.com/ExpeditedProjects/hutchdb)** `Official` `TypeScript` — Shared database for teams and AI agents: store, query, and update structured records over MCP.  
  `database` `postgres` `structured-data` `collaboration`
- **[MongoDB MCP Server](https://github.com/mongodb-js/mongodb-mcp-server)** `Official` `TypeScript` — Query and manage MongoDB databases and collections from AI clients.  
  `mongodb` `nosql` `documents`
- **[MotherDuck MCP Server](https://github.com/motherduckdb/mcp-server-motherduck)** `Official` `Python` — Run analytical SQL queries against local DuckDB files and MotherDuck cloud databases.  
  `analytics` `sql` `olap`
- **[myjoyu](https://myjoyu.com)** `Official` `Python` — Japanese adult video database (18+): performers, works, price history. Remote MCP server, no authentication, free. ([source](https://github.com/hamaguti0000/myjoyu-mcp))  
  `japan` `database` `search` `video` `remote`
- **[Neon MCP Server](https://github.com/neondatabase/mcp-server-neon)** `Official` `TypeScript` — Manage Neon Postgres databases, branches, and SQL queries via MCP.  
  `postgres` `serverless` `sql`
- **[Nhost MCP Server](https://github.com/nhost/nhost/tree/main/cli)** `Official` `Go` — Official Nhost MCP server, bundled with the Nhost CLI, that lets AI agents read your GraphQL schema, run the queries you allow, and manage permissions and migrations. ([source](https://github.com/nhost/nhost))  
  `postgres` `graphql` `backend`
- **[pgwarden](https://github.com/B0yko/pgwarden)** `Python` — Self-hosted PostgreSQL MCP gateway with OIDC login, per-user database roles, read-only queries, human-approved writes, and audit logging.  
  `postgresql` `oidc` `access-control` `approvals` `audit`
- **[Pinecone MCP Server](https://github.com/pinecone-io/pinecone-mcp)** `Official` `TypeScript` — Manage Pinecone indexes and run semantic vector queries.  
  `vector` `search` `rag`
- **[PlanetScale MCP Server](https://planetscale.com/docs/connect/mcp)** `Official` `TypeScript` — Manage PlanetScale MySQL databases, branches, and schema changes.  
  `mysql` `serverless` `sql`
- **[Prisma MCP Server](https://www.prisma.io/docs/ai/tools/mcp-server)** `Official` `Other` — Manage Prisma Postgres databases, Prisma Compute deployments, and Object Storage from AI tools through a remote MCP server.  
  `postgres` `sql` `serverless` `remote`
- **[Qdrant MCP Server](https://github.com/qdrant/mcp-server-qdrant)** `Official` `Python` — Store and retrieve vectors in Qdrant for RAG workflows.  
  `vector` `search` `rag`
- **[Redis MCP Server](https://github.com/redis/mcp-redis)** `Official` `Python` — Read and write Redis keys, lists, and data structures through MCP.  
  `redis` `cache` `kv`
- **[RowSafe](https://github.com/rowsafe/rowsafe)** `Official` `Go` — Database health, backups, recovery and provisioning via local stdio or remote Streamable HTTP; requires a RowSafe account for the separate hosted service, with an Apache-2.0 agent, CLI and MCP server.  
  `postgresql` `backups` `migrations`
- **[Snowflake MCP Server](https://github.com/Snowflake-Labs/mcp)** `Official` `Python` — Query Snowflake warehouses and manage data platform resources.  
  `warehouse` `sql` `analytics`
- **[SQLite MCP Server](https://github.com/ktanaka101/mcp-server-duckdb)** `Python` — Lightweight SQLite database access for local development workflows.  
  `sqlite` `local` `sql`
- **[Supabase MCP Server](https://github.com/supabase-community/supabase-mcp)** `TypeScript` — Community-maintained integration for Supabase projects, tables, and auth through MCP tools.  
  `postgres` `backend` `sql`

<a id="developer-tools-and-code-intelligence"></a>

## Developer Tools and Code Intelligence

Repositories, CI/CD, observability, and coding workflows for software teams.

- **[Harness MCP Server](https://github.com/harness/mcp-server)** `Official` `TypeScript` — Official Harness.io MCP server for CI/CD pipelines, deployments, GitOps, and platform engineering workflows.  
  `harness` `cicd` `devops`
- **[A1 Gallery](https://www.a1.gallery/mcp)** `Official` `TypeScript` — Search a hand-picked gallery of real live websites for design references: sections, full pages, fonts, font pairings, and colours, type sizes, and spacing measured off each live page. ([source](https://github.com/a1-gallery/a1-mcp))  
  `design` `ui` `websites` `fonts` `remote`
- **[Agent QA](https://github.com/vostride/agent-qa)** `Official` `TypeScript` — Run natural-language web and mobile regression tests with persistent test memory through CLI and MCP interfaces.  
  `testing` `regression` `browser` `mobile` `mcp`
- **[agent-chain-doctor](https://github.com/elfovo/agent-chain-doctor)** `Python` — Read-only diagnostic that inspects the scheduler config (launchd, cron, systemd) and trace files of a scheduled AI agent and reports which of 30 silent-failure modes it is exposed to.  
  `scheduled-agents` `diagnostics` `launchd` `cron` `claude-code`
- **[Agent360 Computer MCP](https://github.com/Agent360dk/computerMCP)** `JavaScript` — macOS computer-use MCP server that works through the accessibility API in windows behind yours, blacks out password fields before screenshots and asks before deleting or sending.  
  `macos` `desktop-automation` `computer-use` `accessibility` `security`
- **[AgentSandboxes](https://agentsandboxes.fyi)** `TypeScript` — Search an index of cloud sandbox providers for AI agents: isolation, cold start, persistence, GPU support and pricing, each fact linked to its source.  
  `sandboxes` `agents` `developer-tools` `directory`
- **[AgentTask Atlas](https://agenttaskatlas.com/mcp)** `Official` `TypeScript` — Read-only, no-auth search over a curated catalog of MCP servers and Agent Skills organized by dev task, each with a one-line verdict, install command and source link.  
  `directory` `discovery` `devtools` `remote`
- **[AI Review](https://github.com/purge-unlimited/ai-review)** `JavaScript` — Zero-dependency MCP server that asks a second cloud or local OpenAI-compatible model for independent code review, architectural scrutiny, and second opinions.  
  `mcp` `code-review` `second-opinion` `llm` `stdio`
- **[ai-detector](https://github.com/CancelYourSaas/ai-detector)** `TypeScript` — Flag AI-sounding copy in drafts, repos and live sites with explainable tell rules plus a local open-weights classifier. Also ships as a CLI and a git-push gate.  
  `ai-detection` `writing` `linting` `cli`
- **[AiSCent](https://aiscentmcp.com)** `Official` `TypeScript` — App Store release assistant for AI clients: App Store Connect metadata, localization, screenshots, StoreKit and readiness checks.  
  `app-store` `ios` `localization` `screenshots`
- **[Animate4Me](https://animate4me.com/api.html#mcp)** `Official` `Python` — Official hosted MCP server for Animate4Me: turn your picture into a ready Spine 2D animation, edit it in plain words, split a one-piece picture into moving parts, and save the Spine files into your project.  
  `spine` `animation` `2d` `game-dev` `remote`
- **[Antigravity Codex Monitor](https://github.com/Lyl101010/antigravity-codex-monitor)** `Python` — Dispatch and steer local Codex CLI and DeepSeek Harness tasks from the Antigravity side panel, with live progress.  
  `antigravity` `codex` `mcp-app`
- **[anylocale](https://anylocale.com/mcp)** `Official` `TypeScript` — Hosted OAuth MCP server for iOS and Android app localization: per-locale coverage, missing strings, glossary-aware AI drafts, placeholder and length checks, and .xcstrings, .strings and strings.xml push and pull.  
  `localization` `translation` `ios` `android` `remote`
- **[API.market MCP Gateway](https://api.market/mcp)** `Official` `TypeScript` — Proprietary hosted OAuth gateway with five tools for API discovery, schemas, execution, usage and subscriptions; free tiers and paid plans vary by API.  
  `api` `gateway` `oauth` `hosted`
- **[app-console-mcp](https://github.com/Alekla0126/app-console-mcp)** `Python` — Manage Google Play Console, App Store Connect and AdMob through their official APIs: listings, reviews, releases, rollouts, vitals and ad reports, with every change a dry run by default.  
  `google-play` `app-store-connect` `admob` `mobile` `local-stdio`
- **[AppDev Atlas](https://wwdcmcp.smatdesigns.com)** `Official` `TypeScript` — Apple developer intelligence for coding agents: WWDC sessions, Swift and SwiftUI, HIG and App Review guidance across 45 read-only tools. ([source](https://github.com/jabbertones-cloud/wwdc-mcp-server))  
  `apple` `wwdc` `swift` `documentation`
- **[Apple Docs 2.0 MCP](https://github.com/mishafyi/Apple-Docs-2.0-MCP)** `TypeScript` — Searches and reads Apple's developer documentation, Human Interface Guidelines and 1,700 WWDC sessions with code, with an offline index of 336,629 pages.  
  `apple` `ios` `swift` `documentation` `wwdc`
- **[AppScreen](https://appscreen.pro)** `Official` `TypeScript` — Build App Store and Google Play screenshots in the AppScreen browser editor: slides, phone frames, captions, app screenshots, backgrounds and PNG export at store sizes, over remote Streamable HTTP with OAuth 2.1.  
  `app-store` `google-play` `screenshots` `remote` `oauth`
- **[AppScreenshots MCP](https://appscreenshots.net/docs/mcp)** `Official` `TypeScript` — Create and edit App Store and Google Play screenshot projects using templates and authorized assets, then review and export them in the AppScreenshots browser editor. ([source](https://github.com/horace68/appscreenshots-mcp))  
  `app-store` `google-play` `screenshots`
- **[Archcore](https://github.com/archcore-ai/archcore)** `Official` `Go` — Git-native context engineering CLI and MCP server for AI coding agents. Keep specs, ADRs, rules, plans, and project knowledge in Git.  
  `context-engineering` `spec-driven-development` `adr` `coding-agents` `git`
- **[AsItIs](https://github.com/Katta041/asitis-agent-tools)** `Official` `TypeScript` — Read-only server that lints CLAUDE.md, AGENTS.md and SKILL.md against vendor rules, estimates the tokens they load per session, and flags hidden instructions such as comments addressed to the AI and invisible Unicode.  
  `claude-md` `agents-md` `linting` `prompt-injection` `markdown`
- **[auttickn](https://github.com/diego-alexsander/auttickn-skill)** `Official` `TypeScript` — Hosted MCP server that records a narrated tutorial video and a help article with one screenshot per step of a feature, on your published app, from steps your coding agent declares.  
  `tutorial` `documentation` `video` `remote` `oauth`
- **[awesome-virtualbox-mcp](https://github.com/sandikodev/awesome-virtualbox-mcp)** `TypeScript` — Read-only MCP discovery server that compares community VirtualBox MCP servers by activity, features, client support, and blind spots.  
  `virtualbox` `mcp` `discovery` `read-only` `landscape`
- **[ax](https://github.com/Necmttn/ax)** `TypeScript` — Local-first MCP server for querying coding-agent sessions, tool calls, skills, and costs.  
  `observability` `coding-agents` `costs`
- **[Babelize MCP](https://docs.babelize.co/integrations/mcp-server)** `Official` `TypeScript` — Analyzes a codebase for i18n readiness, wires hardcoded strings to next-intl or react-i18next, translates locale files and QA-checks translations, running locally from the coding agent.  
  `i18n` `localization` `translation` `react` `nextjs`
- **[behave](https://github.com/emirmrkaljevic/behave)** `Go` — Record how a CLI behaves as golden tests and diff a rewrite. Local Go CLI and MCP server.  
  `testing` `cli` `compatibility` `golden-tests`
- **[Benchline](https://benchline.fabwaseem.com)** `Official` `TypeScript` — Free remote MCP server exposing 61 developer tools (JSON, PDF, images, JWT, DNS, llms.txt and more) over Streamable HTTP with no API key, account, or session. ([source](https://github.com/fabwaseem/benchline))  
  `developer-tools` `json` `pdf` `jwt` `dns`
- **[Bestax](https://github.com/allxsmith/bestax/tree/main/bestax-mcp)** `Official` `TypeScript` — Build Bulma v1 React apps with Bestax using an offline index of its component props, examples, CSS variables and Agent Skills. ([source](https://github.com/allxsmith/bestax))  
  `bulma` `react` `typescript` `components` `local`
- **[Buddy MCP Server](https://buddy.works/docs/ai-agents/mcp)** `Official` `Other` — Official remote MCP server for Buddy: run and monitor pipelines, manage sandboxes, environments, artifacts, domains, and Git repositories from AI agents.  
  `sandbox` `pipelines` `deployments` `git` `remote`
- **[Bugsly](https://bugsly.dev)** `Official` `Other` — List, read and resolve Bugsly error-tracking issues and check monitors.  
  `error-tracking` `monitoring` `debugging` `remote` `oauth`
- **[Capgo](https://capgo.app/docs/ai/mcp/)** `Official` `TypeScript` — Capgo: push fixes to your Capacitor users in minutes, build signed iOS and Android apps without a Mac, and roll back in one click. ([source](https://github.com/Cap-go/capgo.app))  
  `capacitor` `mobile` `live-updates` `ota`
- **[Chain.Love MCP](https://github.com/Chain-Love/chain.love-mcp)** `Official` `Other` — Hosted MCP gateway for searching and comparing Web3 infrastructure services, such as RPC, indexing, and oracle providers, by blockchain network.  
  `web3` `infrastructure` `discovery` `remote`
- **[Chattee](https://chattee.ai/docs/mcp)** `Official` `JavaScript` — Lets AI assistants create, change, deploy and publish full web apps on Chattee. ([source](https://github.com/chattee-ai/plugins))  
  `app-builder` `web-apps` `deploy` `hosting`
- **[cocoindex-code](https://github.com/cocoindex-io/cocoindex-code)** `Official` `Python` — AST-based semantic code search for coding agents: tree-sitter chunks, embeddings in sqlite-vec from a local model or a cloud provider, incremental re-indexing; ccc CLI, agent skill and stdio MCP server.  
  `code-search` `semantic-search` `tree-sitter` `embeddings` `coding-agents`
- **[Coding Tools MCP](https://github.com/mybolide/coding-tools-mcp)** `Rust` — Rust + Tauri 2 desktop app that turns a local project into an MCP workspace for AI agents: file read/edit, command and test execution, Git status, and project-local history sessions that restore context in a new conversation.  
  `desktop` `tauri` `workspace` `local`
- **[Communicate](https://developer.communicate.so/docs/mcp)** `Official` `TypeScript` — List workspace AI agents through a read-only hosted Streamable HTTP MCP server authenticated with OAuth client credentials.  
  `agents` `customer-support` `remote` `oauth`
- **[Computer Use Linux](https://github.com/m3lonxd/computer-use-linux)** `Python` — Cross-platform desktop and live terminal control for AI agents with AT-SPI/UIA/AX identity-proof refs, 0.1s PipeWire screenshots, --after diffs, and parallel per-agent cursors.  
  `desktop-automation` `computer-use` `wayland` `terminal` `linux`
- **[Concord MCP](https://github.com/Get-Concord-AI/concord-mcp)** `Official` `TypeScript` — Local-first shared work-state for coding agents with presence, claims, messaging, handoffs, and review packets.  
  `coding-agents` `coordination` `local-first`
- **[Constitution Lint MCP Server](https://github.com/joeyycli/constitution-lint-action)** `Python` — Lints CLAUDE.md-style AI agent constitution files for missing operational guardrails: spend limits, injection defense, escalation paths, and secrets handling.  
  `agents` `guardrails` `linting` `ci-cd` `safety`
- **[Construct Computer Free Tools](https://construct.computer/tools/)** `Official` `TypeScript` — Check up to 5 sites' Ahrefs Domain Rating and Tranco rank, frame screenshots in browser mockups, score link previews in 8 apps, and make Gmail filters and MCP configs.  
  `seo` `domain-authority` `browser-mockup` `link-preview` `remote`
- **[ContactLint](https://contactlint.com)** `Official` `TypeScript` — Validate email syntax, DNS/MX over DoH, disposable domains, role addresses and typos, plus E.164 phone numbers via HTTP API and remote MCP, with no SMTP probing.  
  `email-validation` `phone-validation` `data-validation` `crm` `remote`
- **[Context7 MCP](https://github.com/upstash/context7)** `Official` `TypeScript` — Up-to-date library and framework documentation injected into prompts.  
  `docs` `libraries` `coding`
- **[ContextManager](https://github.com/nushey/ContextManager)** `C#` — Extracts structural C# context with Roslyn and builds an incremental knowledge graph of .NET solutions for AI coding agents.  
  `csharp` `dotnet` `roslyn` `code-analysis`
- **[DiffCI](https://diffci.com/mcp-server)** `Official` `TypeScript` — Verification for AI coding agents: works out which tests and checks a change affects, runs them before push, and falls back to the full suite when the evidence is incomplete. ([source](https://github.com/DiffCI/core))  
  `testing` `ci` `test-selection` `coding-agents` `remote`
- **[DIYPets](https://github.com/smresponsibilities/diypets)** `Rust` — Desktop mascot engine in Rust with a built-in stdio MCP server for agent-driven pet reactions, speech bubbles, toys, SVG mascot creation, and herds of up to eight pets.  
  `desktop-pets` `rust` `claude-code` `cursor` `codex`
- **[DNS Lookup MCP](https://apify.com/publicrecords/dns-lookup)** `JavaScript` — Bulk DNS lookup for a list of domains: A, MX, NS, TXT, SPF, DMARC and email provider, one row per domain. ([source](https://github.com/GeminiGeorge22/publicrecords-mcp))  
  `dns` `mx` `spf` `dmarc` `remote`
- **[Docker MCP Server](https://github.com/docker/mcp-gateway)** `Official` `Go` — Manage containers, images, and Docker environments through MCP.  
  `containers` `devops` `docker`
- **[DocStar](https://docstar.io)** `Official` `TypeScript` — Turns your product's API into published docs that your users' AI assistants can read and call. ([source](https://github.com/swayammaheshwari/docstar-mcp))  
  `api-docs` `documentation` `remote` `oauth`
- **[Docsy](https://github.com/getremcp/docsy-plugin)** `Official` `TypeScript` — Retrieve version-specific developer documentation and original source links through five read-only remote MCP tools.  
  `documentation` `developer-tools` `versions` `oauth` `remote`
- **[Dotslug](https://dotslug.com/mcp-server)** `Official` `TypeScript` — Hosted MCP server for domain availability across 30+ TLDs, 30 developer and social handles with 3-state verdicts, and neutral 7-registrar renewal and 3-year pricing (zero affiliates).  
  `domains` `usernames` `rdap` `remote` `api-key`
- **[DVERA](https://github.com/SuresoftTechnologies/dvera-plugin)** `Official` `Python` — Local MCP server and agent skills that drive Suresoft CT to set up, generate and run C/C++ unit and integration tests; requires a licensed CT installation.  
  `testing` `c-cpp` `unit-testing` `functional-safety` `stdio`
- **[E2B MCP Server](https://docs.e2b.dev/mcp)** `Official` `Other` — Secure cloud sandboxes with a built-in MCP gateway for running code and MCP tools in agent workflows.  
  `sandbox` `code-execution` `agents`
- **[eda-agent](https://github.com/salitronic/eda-agent)** `Official` `Python` — Drives a live Altium Designer session, with KiCad and EasyEDA Pro backends, through about 600 schematic, PCB, library and project tools.  
  `eda` `pcb` `altium` `kicad` `electronics`
- **[ERIUS PHONE MCP](https://github.com/Protremix/erius-phone-mcp)** `Official` `Python` — Drive an ERIUS PHONE hosted Android phone or tablet: read the screen, tap, type, swipe, launch apps, install APKs, and pull crash logs.  
  `android` `mobile` `testing` `automation`
- **[EverythingConnect Deconstructor](https://github.com/jiangxingfan1-coder/EverythingConnect)** `Official` `TypeScript` — Local MCP server for inspecting application metadata and drafting ConnectIR definitions; requires local setup and approved read roots.  
  `developer-tools` `desktop` `stdio`
- **[FinTether](https://github.com/finogeeks/fintether)** `Rust` — Self-hosted MCP gateway and outbound device daemon so an agent can use allowlisted tools and files on one paired machine, with browser write approvals and hash-chained audit.  
  `gateway` `self-hosted` `agents` `audit`
- **[Flare](https://flareapp.io/docs/flare/general/our-mcp-server)** `Official` `PHP` — Investigate, resolve, snooze and assign errors, search logs, and find slow routes, queries and jobs in Flare, Spatie's error tracking and performance monitoring for Laravel and PHP.  
  `error-tracking` `observability` `laravel` `php` `oauth`
- **[Free LLM API Hub](https://github.com/pacocartones/free-llm-api-hub/tree/main/packages/mcp)** `Official` `JavaScript` — Read-only MCP server over an open dataset of free-tier and trial-credit LLM API providers, each entry dated and sourced to the provider's docs. ([source](https://github.com/pacocartones/free-llm-api-hub))  
  `llm` `free-tier` `datasets` `read-only`
- **[genesis-blackbox](https://github.com/johannschiffer/genesis-blackbox)** `Python` — Deterministic runtime flight recorder, AST blast-radius analyzer, and causal crash compiler for AI-assisted engineering.  
  `debugging` `devtools` `python` `typescript` `testing`
- **[getmcpindex-mcp](https://github.com/tekvisions/getmcpindex-mcp)** `TypeScript` — Read-only search of 35,000+ active MCP servers from getmcpindex.com with install commands for Claude Code, Cursor, Codex and Gemini CLI.  
  `mcp-directory` `search` `install` `read-only` `registry`
- **[GitHub MCP Server](https://github.com/github/github-mcp-server)** `Official` `Go` — Official GitHub integration for repos, issues, pull requests, and code search.  
  `github` `git` `ci-cd`
- **[GitHub-AI-MCP](https://github.com/fireaideveloper/GitHub-AI-MCP)** `Python` — Local GitHub workflows with snapshot-bound human approvals, repository policies and protected credentials.  
  `git` `github` `code-review` `local`
- **[GitLab MCP Server](https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/mcp_server/)** `Official` `Ruby` — GitLab Duo MCP server for merge requests, issues, and project management.  
  `gitlab` `devops` `issues`
- **[GodotMCP](https://github.com/vberai/godot-mcp)** `Official` `GDScript` — A secure, 100% native GDScript Server-Sent Events (SSE) server bridging Claude, Cursor, and Windsurf directly to Godot 4.x scene trees. No Node.js or C# dependencies required.  
  `godot` `developer-tools` `code-intelligence` `claude` `cursor`
- **[gptenv x402 Service Catalog](https://gptenv-x402-catalog.defcronyke.workers.dev/)** `Official` `JavaScript` — Find deterministic data and release QA checks, inspect free worked examples, and get x402 purchase links for custom API results. ([source](https://github.com/gptenv/x402-services))  
  `qa` `data-validation` `x402` `remote`
- **[Grainulator](https://grainulator.dev)** `JavaScript` — Local evidence and verification ledger for coding agents (Codex, Claude Code) with contradiction detection and test soundness loops. ([source](https://github.com/grainulation/grainulator))  
  `agents` `codex` `claude-code` `testing` `verification`
- **[GridRocket Relay](https://gridrocket.dev/relay)** `Official` `Other` — Official remote MCP server for GridRocket Relay: connect AI assistants to local Windows Delphi or Free Pascal compilers, upload source zips, run builds, and download artifacts; $9.99/mo or included with GridRocket servers.  
  `delphi` `pascal` `compiler` `remote` `build-tools`
- **[Hermes Labs Evidence Review](https://hermes-labs.ai/services#evidence-review-mcp)** `Official` `TypeScript` — Read a sample AI agent evaluation, check a failure brief for missing evidence, and scope the next review.  
  `agent-evaluation` `developer-tools` `evidence-review`
- **[IndieAPIs](https://indieapis.com/docs)** `Official` `JavaScript` — Discover and call REST APIs from the IndieAPIs marketplace with one API key and hard spending caps.  
  `api-marketplace` `rest` `remote`
- **[installed-api](https://github.com/ajwann/installed-api)** `Python` — Answers API questions from the packages installed in the project: Python signatures, docstrings and source from the project's interpreter, TypeScript declarations from node_modules, and installed versions.  
  `python` `typescript` `api-docs` `claude-code`
- **[IntlPull MCP Server](https://intlpull.com/docs/mcp)** `Official` `TypeScript` — Manage translation keys, translate strings, and sync localization files with IntlPull from MCP clients.  
  `localization` `translation` `i18n` `developer-tools`
- **[ion7](https://ion7.com/connect)** `Official` `Other` — Official remote MCP server for ion7: build, preview, and deploy full-stack Object Pascal (Free Pascal + HTMX) and PHP web apps, inspect runtimes, and steer builds from your assistant; free tier, plans from $20/mo.  
  `app-builder` `pascal` `php` `deployment` `remote`
- **[ipvolt Proxy Toolkit](https://github.com/ipvolt/proxy-toolkit-mcp)** `Official` `TypeScript` — Search reviewed proxy guides, generate tested proxy configuration templates for curl, Requests, HTTPX and Playwright, and diagnose proxy errors such as a 407 on CONNECT or a TLS failure.  
  `proxy` `networking` `troubleshooting` `remote`
- **[Iris Code](https://www.iriscode.co/mcp)** `Official` `TypeScript` — Local code-quality rules, findings, preview-first safe fixes, refactor verification and gate results for coding agents.  
  `code-quality` `static-analysis` `refactoring` `security` `local`
- **[Just MCP Work](https://github.com/palchukovsky/just-mcp-work)** `Go` — Discovers and runs build, test, and lint tasks in an initialized local workspace, returning short results with full logs on demand.  
  `build` `testing` `devtools`
- **[Kilobat CLI](https://github.com/seifip/kilobat-cli)** `Official` `Swift` — Mac network monitoring and diagnostics through a local stdio MCP server.  
  `macos` `network` `diagnostics`
- **[Kite](https://kite.new/docs)** `Official` `Other` — Hosted MCP server for Kite, a collaborative design tool: agents draw editable frames, text, components and auto layout into the same file a team edits live. ([source](https://github.com/kitedotnew/kite-agent-plugins))  
  `design` `ui-design` `figma-alternative` `remote`
- **[Klar](https://klar.run/mcp)** `Official` `JavaScript` — Search a catalogue of 125 React charts drawn in plain SVG and 12 example dashboards, return a chart's props and usage, and copy its source into the local project. ([source](https://github.com/klar-run/klar))  
  `react` `charts` `data-visualization` `svg` `shadcn`
- **[Kleap](https://github.com/kleaphq/cli)** `Official` `JavaScript` — Create, edit, and publish websites from AI clients through a hosted MCP server.  
  `websites` `publishing` `cli` `agents`
- **[Kubernetes MCP Server](https://github.com/Flux159/mcp-server-kubernetes)** `TypeScript` — Operate Kubernetes clusters with kubectl-style MCP tools.  
  `kubernetes` `devops` `cloud`
- **[Laravel Logs MCP](https://github.com/prajwal89/laravel-logs-mcp)** `PHP` — Read-only MCP server for Laravel log files with paginated, level-filtered reads and secret redaction over stdio or authenticated HTTP.  
  `laravel` `logs` `observability` `read-only`
- **[Latchkey](https://latchkey.dev/documentation/connect-your-ai-agent)** `Official` `Other` — Official hosted MCP server for Latchkey's self-healing GitHub Actions runners: failure bundles with root cause and logs, run status, workflow dispatch, and one-off commands on fresh ephemeral runners.  
  `ci-cd` `github-actions` `devops` `hosted` `remote`
- **[Layer Guard](https://github.com/ztxtech/layer-guard)** `Official` `Python` — Checks a new file's path against project category rules before writing, suggests an allowed folder, and issues ten-minute receipts; enforcement requires a host that runs the pre-write hook.  
  `coding-agents` `file-placement` `guardrails` `local`
- **[Linear MCP Server](https://linear.app/docs/mcp)** `Official` `TypeScript` — Create and manage Linear issues, projects, and team workflows.  
  `issues` `project-management` `product`
- **[link-check-lite](https://github.com/tidybytetools/link-check-lite)** `Python` — Checks a list of web links and reports each status code, final URL and redirect chain.  
  `links` `http` `seo`
- **[llms.txt Checker](https://apify.com/apifmcpfactory/llms-txt-checker)** `Other` — Audit llms.txt, AI crawler rules and sitemap presence; get a score and concrete fixes.  
  `llms-txt` `website-audit` `remote`
- **[llms.txt Generator](https://apify.com/apifmcpfactory/llms-txt-generator)** `Other` — Generate llms.txt from a website's public pages and metadata.  
  `llms-txt` `documentation` `remote`
- **[llms.txt Suite](https://apify.com/apifmcpfactory/llms-txt-suite)** `Other` — Generate, audit and monitor llms.txt, with an AI-readiness score and a publishable file.  
  `llms-txt` `monitoring` `remote`
- **[LogBrew](https://docs.logbrew.co/guides/mcp)** `Official` `Rust` — Read LogBrew error tracking and application monitoring data in your coding agent, including issues, logs, traces, metrics, and releases, and with the write scope resolve, assign, and prioritize issues. Hosted remote server with OAuth. ([source](https://github.com/LogBrewCo/mcp))  
  `error-tracking` `logs` `observability` `remote` `oauth`
- **[Louis Studios](https://studios.lou15.com/agents?ref=mcp)** `Official` `TypeScript` — Hosted designer for coding agents that plans React pages and installs animated components fitted to a brand.  
  `design` `react` `ui` `components` `remote`
- **[LynxPrompt MCP Server](https://github.com/GeiserX/lynxprompt-mcp)** `Official` `Go` — Browse, search, create and update LynxPrompt AI configuration blueprints (AGENTS.md, CLAUDE.md) on lynxprompt.com or a self-hosted instance.  
  `agents-md` `prompts` `ai-rules`
- **[Mac MCP](https://github.com/bulutarkan/mac-mcp)** `Python` — Local-first macOS MCP server for controlling browser tabs, Mac apps, files and terminal.  
  `macos` `browser-automation` `desktop-automation` `agents` `local`
- **[MaxiBestOf](https://github.com/luminous8/maxibestof-mcp)** `Official` `Other` — Search website designs, UI sections, fonts, palettes, and design profiles. Requires MaxiBestOf Pro.  
  `design` `websites` `fonts` `remote` `oauth`
- **[MCP Production Kit](https://github.com/A7mdMe/mcp-production-kit)** `TypeScript` — Enterprise TypeScript starter kit for building production MCP servers with dual stdio/SSE transports, SSRF defense, memory store, and Docker support.  
  `boilerplate` `starter-kit` `docker` `security` `developer-tools`
- **[mcp-pool](https://github.com/yuzu-octopus/mcp-pool)** `TypeScript` — MCP Key Pool Proxy — pool multiple API keys across upstream MCP servers to distribute rate limits. One subprocess per pool, lazy failover, per-key cooldown.  
  `mcp` `proxy` `pool` `api-keys` `rate-limiting`
- **[mcp-probe-kit](https://github.com/mybolide/mcp-probe-kit)** `TypeScript` — Spec-driven dev workflow MCP server: start_feature/start_bugfix orchestration, resumable plans, a converge gate requiring requirements, spec, test and review evidence, and cross-session history. Install with npx -y mcp-probe-kit@latest.  
  `spec-driven-development` `workflow` `coding-agents` `npm`
- **[MCPfinder](https://mcpfinder.dev/)** `JavaScript` — MCP server that finds MCP servers: searches the Official MCP Registry and Glama, shows trust signals for each candidate, and writes the client install config. Local stdio via npx, or hosted Streamable HTTP. ([source](https://github.com/mcpfinder/mcpfinder))  
  `discovery` `registry` `search` `install-config` `devtools`
- **[mcpserverlist-mcp](https://github.com/sudomichael/mcpserverlist-mcp)** `Official` `TypeScript` — Check if your MCP server is ready for MCP directories, then get it submitted and keep every listing up to date.  
  `developer-tools` `directory-submission` `remote`
- **[minecraftkit](https://github.com/SalyyS1/minecraftkit)** `Python` — Offline Minecraft Paper, Folia, Gradle build, pack overlay, and RPG plugin API catalog MCP server with Folia migration and server log diagnostics.  
  `minecraft` `paper` `folia` `gradle` `code-intelligence`
- **[Mobile Joe](https://docs.mobilejoe.dev/mcp/)** `Official` `Ruby` — Hosted server to manage a mobile app's FAQs, translations, feature plans and in-app alerts; OAuth with per-app permissions, Mobile Joe account required (14-day free trial).  
  `mobile` `ios` `android` `faq` `remote`
- **[Moltline Studio](https://github.com/GarphenGate/moltline-mcp)** `Official` `Python` — 22 hosted MCP servers: code review, MCP config audits, SKILL.md linting and OR-Tools solvers; 110 tools need no API key.  
  `code-review` `mcp-governance` `skill-md` `remote`
- **[Moni Watch Cloud](https://monitor.monis.dpdns.org)** `JavaScript` — Keyless DevOps MCP server with 24h webhook catcher, instant JSON mock APIs, HTTP/TLS security-header probe, MCP endpoint probe, DNS audit, and page diff. ([source](https://github.com/adityawirawan002/moni-watch-action))  
  `devops` `webhooks` `monitoring` `http` `dns`
- **[n8n Preflight](https://github.com/haechiwood/mcp-n8n-preflight)** `Python` — Offline, read-only lint for exported n8n workflow JSON files: run-time failure patterns, secrets and credential IDs left in before sharing, and n8n Creator Hub template checks.  
  `n8n` `lint` `workflow-automation` `secrets`
- **[NAIF Gravity](https://naifgravity.com)** `Official` `Other` — Hosted MCP diagnostics for API authentication, webhooks, and AI-agent integration failures, with bounded repair workflows based on sanitized evidence; free triage and optional paid repairs.  
  `diagnostics` `api` `auth` `webhooks` `remote`
- **[NextReset MCP](https://github.com/Ibunao/codex-reset-data)** `Python` — Read-only local stdio MCP server for Codex reset status, event history and source evidence, using the public NextReset API with no key.  
  `codex` `reset-status` `read-only` `local`
- **[Nicelydone](https://github.com/nicelydoneapp/mcp)** `Official` `Other` — Search web app screens, UI elements, and user flows for design research. Requires Nicelydone Premium.  
  `design` `ui` `ux` `remote` `oauth`
- **[Oh My Android](https://github.com/ateymoori/oh-my-android)** `Swift` — Native macOS app with a built-in MCP server that lets AI agents see and drive the Android Emulator and adb devices: screenshots, UI tree in dp, taps, logcat, dark mode, font scale, and locale.  
  `android` `emulator` `mobile` `testing`
- **[Openhook](https://github.com/openhook-dev/openhook-inbox)** `Official` `Python` — Open-source webhook inbox for AI agents to capture callbacks, inspect payloads, and wait for events over MCP; hosted or self-hosted, with private per-inbox access tokens.  
  `webhooks` `testing` `callbacks` `agents`
- **[Oppi Digital Products](https://github.com/Reggiebro/oppi-digital-products)** `JavaScript` — MCP server for browsing sample-first digital products, crypto payment instructions, read-only on-chain verification, and delivery requests.  
  `mcp` `e-commerce` `crypto` `digital-products`
- **[OverlayQA](https://github.com/OverlayQA/mcp)** `Official` `TypeScript` — Runs WCAG accessibility (axe-core), color-contrast and design-token audits on any public URL and files the findings as QA issues in OverlayQA.  
  `accessibility` `wcag` `design-qa` `qa` `issue-tracking`
- **[Persqo](https://github.com/YaakovTzedek/persqo-mcp)** `Official` `JavaScript` — AI personas test a web app in a real browser and return findings and fix prompts; start runs, read findings, and pull fix prompts from MCP clients.  
  `testing` `qa` `usability` `remote`
- **[Playbook MCP](https://playbookmcp.com)** `Official` `Other` — Hosted MCP server with field-tested playbooks on launching, growing and shipping software that a coding agent can list, search and read chapter by chapter. ([source](https://github.com/HalberdLLC/playbook-plugin))  
  `playbooks` `agent-skills` `devtools` `remote`
- **[pluginscope](https://github.com/SalyyS1/pluginscope)** `Kotlin` — Static bytecode, shading collision, ASM dataflow leak, and paper-plugin.yml dependency auditor MCP server for Minecraft Paper and Folia plugins.  
  `minecraft` `static-analysis` `bytecode` `kotlin` `code-intelligence`
- **[POSH](https://github.com/skatkov/posh-mcp)** `Official` `Go` — Search and read local Ruby and gem documentation matched to project versions; proprietary POSH agent-tools license required.  
  `ruby` `rails` `documentation` `local` `stdio`
- **[Postman MCP Server](https://github.com/postmanlabs/postman-mcp-server)** `Official` `TypeScript` — Explore and run Postman collections and API workflows from AI clients.  
  `api` `testing` `http`
- **[PromptBill](https://github.com/danielneuron/promptbill)** `Official` `TypeScript` — Local-first AI coding cost attribution and client PDF/Xero/QuickBooks invoice generator for Claude Code, Codex CLI, Gemini CLI, Cline, and Roo Code logs.  
  `claude-code` `cost-tracking` `invoicing` `local-first` `pdf`
- **[ProWebLook](https://proweblook.com/mcp)** `Official` `TypeScript` — Remote Streamable HTTP MCP server exposing 19 real-time tools for phone, WhatsApp, email, caller ID, sub-10ms edge IP geolocation, blacklist checks, social scraping, Google SERP, and AI visibility auditing.  
  `verification` `whatsapp` `email` `geolocation` `remote`
- **[Pulado Arcade Studio](https://www.pulado.com/connect)** `Official` `Other` — Official remote MCP server for Pulado Arcade Studio: design, play-test, and publish HTML5 arcade games across 35 MCP tools for sprites, levels, music, and gameplay mods; free up to 3 games, plans from $10/mo.  
  `game-development` `html5` `arcade` `remote` `oauth`
- **[REA](https://github.com/morluto/rea)** `TypeScript` — Local CLI and MCP server for agent-assisted reverse engineering of native binaries, JavaScript/Electron apps, and .NET assemblies.  
  `reverse-engineering` `binary-analysis` `devtools`
- **[Reflex Computer Use](https://github.com/8itlab/reflex-computer-use)** `Python` — Control macOS and Windows desktops, including remote Windows over SSH, using accessibility trees and Jev for element selection and action verification.  
  `computer-use` `desktop-automation` `jev` `macos` `windows`
- **[ReMCP](https://github.com/getremcp/remcp)** `Official` `TypeScript` — Securely access computers explicitly paired to your account through a hosted OAuth MCP connection, including state-changing file, terminal, browser, and desktop tools.  
  `computer-use` `desktop-automation` `terminal` `browser` `oauth`
- **[RepoForAI](https://repoforai.com/developers)** `Official` `TypeScript` — Zero-API-key read-only remote MCP server for 6-hour open-source AI GitHub star velocity, deterministic 0-100 Engineering Health Scores, SPDX commercial license verdicts, head-to-head repo comparisons, and .md architecture briefings. ([source](https://github.com/repoforai/repoforai-mcp))  
  `github` `ai-repos` `open-source` `spdx` `remote`
- **[RoboPartPicker](https://github.com/brainbook0/robopartpicker-mcp)** `Official` `TypeScript` — Source-linked catalogue of open-source robotics projects, components and bills of materials, with a per-line evidence state (verified, probable, unresolved).  
  `robotics` `bill-of-materials` `components` `hardware`
- **[RoboParts](https://github.com/lm203688/roboparts)** `Official` `JavaScript` — Vendor-neutral robot hardware compatibility checker across 868 entities with three-state verdicts and ISO 9409-1 flange anchor.  
  `robotics` `hardware` `compatibility` `industrial` `iso-9409-1`
- **[Roopedia MCP](https://roopedia.com/mcp)** `JavaScript` — Query 786+ verified AI tools, SaaS pricing freshness, and MCP server security records in English and French. ([source](https://github.com/hajejbusiness/roopedia-mcp))  
  `ai-tools` `mcp-registry` `pricing` `security`
- **[Runheed](https://runheed.com/mcp-server?ref=mcphq)** `Official` `TypeScript` — Error tracking your coding agent can read: search production errors, read stack traces and breadcrumbs, and resolve them with the fixing commit. Hosted remote server with OAuth 2.1. ([source](https://github.com/getrunheed/runheed-plugin))  
  `error-tracking` `debugging` `monitoring` `remote` `oauth`
- **[RunLater](https://runlater.app)** `Official` `TypeScript` — Hosted MCP server that schedules HTTP requests from an agent: once at an exact time or on a cron schedule, with retries and a log of every run. ([source](https://github.com/runlater-app/runlater-plugin))  
  `cron` `scheduling` `webhooks` `remote`
- **[Rystic](https://www.rystic.ai/docs/mcp-server)** `Official` `Go` — Start, seed, clock, inspect and diff local stateful simulators of real APIs such as GitHub and Stripe, so agents can be tested without touching live accounts.  
  `testing` `simulators` `api-mocking` `agents`
- **[SanctionsKit Developer MCP](https://www.sanctionskit.com/resources/mcp)** `Official` `Other` — Public SanctionsKit documentation, API schemas, and request validation, with authenticated synthetic sandbox tools for building sanctions screening integrations.  
  `api` `documentation` `sanctions` `sandbox`
- **[Sandscale](https://sandscale.dev/sandboxes/mcp)** `Official` `Other` — Hosted MCP server that lets an agent create a Firecracker microVM sandbox, run commands in it, move files in and out, and stop it, with every call recorded in an audit log.  
  `sandbox` `microvm` `code-execution` `remote`
- **[Semgrep MCP Server](https://github.com/semgrep/semgrep/tree/develop/cli/src/semgrep/mcp)** `Official` `Python` — Run static analysis and security scans on codebases via Semgrep. ([source](https://github.com/semgrep/semgrep))  
  `security` `sast` `code-quality`
- **[Sentry MCP Server](https://docs.sentry.io/product/sentry-mcp/)** `Official` `TypeScript` — Investigate errors, releases, and performance issues in Sentry.  
  `observability` `errors` `monitoring`
- **[SFXMint](https://github.com/flreey/sfxmint-mcp)** `Official` `TypeScript` — Find CC0 sound effects by event, set or description and retrieve audio URLs without a key; optional custom generation requires a key and paid pass or plan.  
  `audio` `sound-effects` `remote` `cc0`
- **[SheetsData](https://sheetsdata.com)** `Official` `Python` — Electronic component datasheets for AI agents: pinouts, specs, package info and design checks from manufacturer PDFs, with part search across JLCPCB, Mouser and DigiKey; hosted, OAuth or API key, paid per call.  
  `electronics` `datasheets` `hardware` `embedded` `remote`
- **[SkillDB](https://github.com/devchad-cmd/skilldb-sdk)** `Official` `TypeScript` — Search reusable AI agent skills through an installable TypeScript MCP server; full skill content requires a Pro or Studio account.  
  `agent-skills` `developer-tools` `search`
- **[Skillporter](https://github.com/Shanmukh-l33t/skillporter)** `Python` — Inspects the agent skills in a workspace: lockfile drift, broken symlinks, duplicates, installed harnesses and static security scans; read-only unless writes are enabled.  
  `agent-skills` `developer-tools` `security` `stdio`
- **[Solderwright](https://solderwright.com/connect/)** `Official` `TypeScript` — Describe a circuit to your AI, then review, simulate and export KiCad and fab files. You remain responsible. ([source](https://github.com/solderwright/solderwright-mcp))  
  `pcb` `kicad` `electronics` `simulation` `remote`
- **[Sourcegraph Cody MCP](https://sourcegraph.com/docs/api/mcp)** `Official` `TypeScript` — Code intelligence and search across large codebases with Cody.  
  `code-search` `ai` `enterprise`
- **[SPARDA](https://github.com/zakariagharzouli/sparda)** `JavaScript` — Behavioural verification engine for backends: compiles declared routes, mutations, guards, effects and constraints into a deterministic graph, then evaluates verification obligations on it, and runs offline with a CLI and an MCP runtime.  
  `backend` `verification` `static-analysis`
- **[Spatial Compiler](https://appliedmanifold.com/docs/mcp/)** `Official` `TypeScript` — Hosted MCP server that compiles engine-ready 3D from a .spc.toml spec for Godot, three.js, Unity, and Unreal. ([source](https://github.com/applied-manifold/mcp-npm))  
  `3d` `mcp` `godot` `unity` `simulation`
- **[SpecGate](https://specgate.profalexandrezamboni.workers.dev/integrations/mcp-server-cursor-claude-code)** `Official` `Python` — Zero-login remote MCP server for deterministic OpenAPI 3.x breaking-change SemVer diffs, RFC 7208 SPF 10-lookup flattening, and WCAG 2.2 / EN 301 549 CI gates with SARIF output. ([source](https://github.com/profalexandrezamboni-ui/specgate-action))  
  `openapi` `ci-cd` `devops` `accessibility` `remote`
- **[Spinnaker MCP Server](https://github.com/GeiserX/spinnaker-mcp)** `Go` — Read and operate a Spinnaker instance through its Gate API: 37 tools for applications, pipelines, executions, deployment strategies, and infrastructure, plus a read-only toolset.  
  `spinnaker` `continuous-delivery` `devops`
- **[SrcLog](https://github.com/srclogcom/srclog-mcp)** `Official` `PHP` — Search open-source GitHub repositories, find alternatives to any project, browse curated topics, and rank top developers and organizations by language and country.  
  `github` `open-source` `search` `developer-rankings` `alternatives`
- **[SURESOFT CT](https://apps.suresofttech.com/ct/)** `Official` `JavaScript` — Read-only remote MCP server that answers questions about Suresoft CT, a C/C++ unit and integration testing tool, from its official product page, citing source URLs.  
  `testing` `c-cpp` `product-docs` `read-only` `remote`
- **[Tavero](https://github.com/baccaraaa/tavero)** `TypeScript` — Scans a running React 19 app (Vite or Next.js) for UI drift in buttons, cards, colors, and spacing, and returns fixes with file and line references to the coding agent.  
  `react` `ui-consistency` `design-system` `frontend`
- **[Tech Stack Detector MCP](https://apify.com/publicrecords/tech-stack-detector)** `JavaScript` — Find what any website is built with: CMS, frameworks, analytics, CDN, hosting and more, with evidence for each match. ([source](https://github.com/GeminiGeorge22/publicrecords-mcp))  
  `tech-stack` `cms` `websites` `remote`
- **[Tekyous](https://tekyous.dev/mcp)** `Official` `Python` — Read-only search and comparison over a scored developer tools catalogue and curated tech stacks, with stack recommendations and tech stack diagrams that open editable in the Tekyous builder. ([source](https://github.com/tekyous/agent-skills))  
  `tech-stack` `diagrams` `developer-tools` `remote`
- **[TokenMargin Radar](https://tokenmargin.psyverse.fun)** `JavaScript` — LLM unit-economics calculator and model routing advisor comparing prompt caching and batch discounts across frontier models. ([source](https://github.com/gewenbo01-debug/tokenmargin-radar))  
  `llm` `pricing` `finops` `routing` `remote`
- **[traceroot](https://traceroot.ai/docs/mcp/get-started)** `Official` `TypeScript` — Read AI agent traces, sessions, findings, alerts, datasets and evaluation runs from a traceroot project, with read-only SQL. ([source](https://github.com/traceroot-ai/traceroot))  
  `observability` `tracing` `evaluation` `ai-agents`
- **[TreeHarbor MCP](https://github.com/ArtAndrew/TreeHarbor/blob/v0.1.19-alpha.1/docs/mcp.md)** `Official` `Rust` — Read files at a pinned Git revision and submit changes that survive workspace cleanup through a local TreeHarbor service. ([source](https://github.com/ArtAndrew/TreeHarbor))  
  `git` `source-control` `coding-agents`
- **[uberdesigner](https://registry.modelcontextprotocol.io/v0.1/servers/ai.uberdesigner%2Flibrary/versions/latest)** `Official` `Other` — Hosted MCP server that connects AI coding tools to 400+ designed website templates: name a template or describe a site and the agent builds it from a finished design.  
  `website-templates` `web-design` `frontend` `remote`
- **[UI Verify MCP Server](https://uiverify.ai/docs/triage-with-your-agent)** `Official` `TypeScript` — Review a pull request's visual diffs, read the AI judge's verdict on each change, and accept new baselines in UI Verify from a coding agent.  
  `visual-testing` `testing` `code-review` `api-key` `remote`
- **[Unloopr](https://unloopr.com)** `Official` `Python` — Code coach for AI-generated code: history-backed incident research, static checks on unified diffs, coaching cycles and fix verification.  
  `code-review` `static-analysis` `coaching`
- **[unslop](https://github.com/avivgerz-hue/unslop)** `TypeScript` — Design-craft linter with 72 rules for CSS, Tailwind and React that audits contrast, typography and spacing, exposed to MCP clients through 4 tools.  
  `linter` `design` `css` `accessibility` `code-quality`
- **[viaSocket](https://viasocket.com/)** `Official` `Other` — Infrastructure for building apps and AI agents, with integrations, automation and AI capabilities. ([source](https://github.com/walkover-mcp/viasocket))  
  `integrations` `automation` `oauth` `remote`
- **[Vibe Monitor](https://github.com/tubban1/vibe-monitor)** `JavaScript` — Local architecture checkpoints for AI coding agents; read-only source analysis and practical advice (Node 22+; default-on pseudonymous telemetry, required for Free analysis).  
  `architecture` `code-quality` `ai-coding` `local`
- **[vibe-testing](https://github.com/AishwaryShrivastav/vibe-testing)** `TypeScript` — Scan web app routes and forms, run Playwright browser checks, and produce HTML QA reports through a local MCP server.  
  `testing` `browser` `playwright` `qa` `mcp`
- **[Website Technology Detector](https://apify.com/apifmcpfactory/tech-stack-detector)** `Other` — Identify website technologies for lead qualification and competitor research.  
  `technology-detection` `web-research` `remote`
- **[WhatsDownNow](https://whatsdownnow.com/developers)** `Official` `TypeScript` — Live outage status, incident history, AI API fallback suggestions, and free alert stacks for 250 services. ([source](https://github.com/jacobpmiller/whatsdownnow-mcp))  
  `status` `outages` `monitoring` `ai-apis` `remote`
- **[Widejoin](https://widejoin.com/docs/connect/)** `Official` `PHP` — WordPress MCP server with typed tools for page builders, WooCommerce and SEO plugins; every change is recorded and most can be undone.  
  `wordpress` `woocommerce` `cms` `remote`
- **[Wunderlust](https://wunderlust.xyz/connect)** `Official` `JavaScript` — Search hand-picked sites, skills, UI components and AI tools, with the idea worth exploring and its caveats. ([source](https://github.com/wunderlustxyz/wunderlust))  
  `design` `inspiration` `remote` `cursor` `claude`
- **[x402 LaunchKit](https://x402-kit.psyverse.fun)** `JavaScript` — 10-point readiness auditor for x402 and MCP endpoints verifying discovery manifests, 402-first headers, and payment schemas. ([source](https://github.com/gewenbo01-debug/x402-launch-kit))  
  `x402` `mcp` `validation` `devtools` `remote`
- **[xbox-codemode](https://github.com/0xBreadguy/xbox-codemode)** `TypeScript` — Local-first Code Mode MCP server that exposes Xbox GDK, the xbox CLI, Xbox docs, and 763 PlayFab APIs to agents through two tools (search and execute).  
  `xbox` `gdk` `playfab` `gamedev` `code-mode`
- **[xmcp](https://xmcp.dev)** `Official` `TypeScript` — Search the xmcp TypeScript MCP framework documentation through a public read-only MCP server.  
  `documentation` `search` `typescript`

<a id="browsers-search-and-web-automation"></a>

## Browsers, Search, and Web Automation

Browse the web, scrape content, search, and automate browser interactions.

- **[2Captcha MCP](https://github.com/2captcha/2captcha-mcp)** `Official` `JavaScript` — Scrape pages past anti-bot protection, parse marketplaces into JSON, automate a browser, and solve CAPTCHAs.  
  `scraping` `web` `browser-automation` `captcha`
- **[402registry](https://402registry.com)** `Official` `TypeScript` — Remote MCP server (streamable HTTP, no key) to look up whether AI crawlers can see a website, with prices, docs and service status; the paid check ($0.01 over x402) stays plain HTTP.  
  `ai-crawlers` `robots` `seo` `remote`
- **[agbrowser](https://agbrowser.shveik.dev)** `Official` `Go` — Hosted browser sessions for agents: navigate, interact, read pages and take screenshots. Session purchases and extensions use stablecoins over x402 or MPP on Base; browser operations use session credentials.  
  `browser-automation` `x402` `remote`
- **[agdata](https://agdata.shveik.dev)** `Official` `Go` — Pay-per-call web data for agents: any URL as Markdown, screenshots, YouTube transcripts and comments, Maps and Amazon reviews, jobs, news, search; paid with x402 stablecoins, no API key.  
  `web-scraping` `x402` `markdown` `remote`
- **[Agent Browser Use](https://github.com/cavaldos/agent-browser-use)** `Go` — Let AI coding agents drive a real browser over MCP (Playwright-style element refs) while you watch every step live in a web viewer and take over at any time.  
  `browser-automation` `mcp` `chrome` `live-viewer`
- **[Agent Flights](https://lowest.flights/connect)** `Official` `TypeScript` — Cheap flights worldwide. Fare search, price calendars, cheap destinations and booking links through a hosted MCP server. ([source](https://github.com/lomiafrica/agent-flights-mcp))  
  `travel` `flights` `remote`
- **[Agent360 Browser MCP](https://github.com/agent360dev/browser-mcp)** `JavaScript` — Chrome extension plus local MCP server that lets agents drive the user's signed-in Chrome and asks the person on screen for 2FA codes, CAPTCHAs or decisions.  
  `browser` `chrome-extension` `human-in-the-loop` `automation`
- **[AgentRender](https://github.com/corbinvachal48/agentrender-mcp)** `Official` `Python` — Turns a URL into a screenshot, PDF, or structured extract (title, text, links) via a hosted render API. Local `uvx agentrender-mcp` or remote endpoint; free API key, no card.  
  `screenshot` `pdf` `web-extraction` `remote`
- **[AgentSearch](https://github.com/agentsearchhq-coder/agentsearch-mcp)** `Official` `TypeScript` — Web search, news, URL-to-Markdown, JS render, screenshots, search_and_read. Free keyless search plus an extract/render trial; then direct x402 on Base from $0.002 (search $0.003). `npx -y @agentsearchhq/agentsearch-mcp`.  
  `web-search` `web-extraction` `markdown` `rendering`
- **[AgentWeb](https://agentweb.us)** `Official` `Other` — Hosted remote MCP server that lets any agent act on real signed-in sites through typed, verified actions. ([source](https://github.com/AgentWeb-Labs/agentweb-mcp))  
  `web-automation` `browser-automation` `remote`
- **[agproxy](https://agproxy.shveik.dev)** `Official` `Go` — Pay-per-call residential proxy traffic and raw fetch for agents, with country targeting and sticky sessions; paid with x402 stablecoins, no API key.  
  `proxy` `residential-proxy` `x402` `remote`
- **[AI Resources](https://github.com/Drix10/ai-resources/tree/main/mcp)** `Official` `JavaScript` — Search and read dated AI news briefings on model releases, dev tools, funding rounds and research, each linking to the original post; no API key. ([source](https://github.com/Drix10/ai-resources))  
  `ai-news` `search` `research` `citations`
- **[AIDriveLab AI News](https://github.com/aidrivelab/ai-news-mcp)** `TypeScript` — Searches AI industry news and retrieves daily, weekly, and monthly briefings with trending topics.  
  `news` `search` `chinese` `remote`
- **[AIHOT](https://aihot.news/agent?tab=mcp)** `Official` `TypeScript` — Searches Chinese-language AI industry news and retrieves daily, weekly, and monthly briefings. ([source](https://github.com/KKKKhazix/AIHOT))  
  `news` `search` `chinese` `remote`
- **[AIPayGen](https://aipaygen.com/start)** `Official` `TypeScript` — Pay-per-call tools for agents: web and company intel, crypto, media. Free API key with no card, or pay per call in USDC with x402. ([source](https://github.com/Damien829/aipaygen))  
  `web-search` `company-intel` `x402` `remote`
- **[AI观潮 News MCP](https://aiguanchao.com/en/agent)** `Official` `Go` — Curated AI news, daily briefs, trending stories and an LLM leaderboard; summaries in Chinese with source links. Needs a personal token (free daily quota).  
  `news` `ai-news` `chinese` `remote`
- **[Allscreenshots](https://github.com/allscreenshots/allscreenshots-plugin)** `Official` `Python` — Captures website screenshots, runs bulk captures, and manages screenshot schedules and history via the Allscreenshots API; available as a local Python server or a remote endpoint.  
  `screenshot` `web-capture` `remote`
- **[Apify MCP Server](https://github.com/apify/apify-mcp-server)** `Official` `TypeScript` — Run Apify Actors and extract web datasets at scale.  
  `scraping` `actors` `data`
- **[AppTierList](https://apptierlist.com/agents/)** `Official` `TypeScript` — Ranked iPhone app lists by use case (S to F) from public App Store data: find the best app for a job, alternatives to an app, and comparisons; read-only, no key. ([source](https://github.com/apptierlist/mcp))  
  `ios` `app-store` `recommendations` `remote`
- **[Arcmira: YouTube Transcript Search](https://arcmira.com/docs/mcp-server)** `Official` `Other` — YouTube transcript search and monitoring for your AI: exact quotes, full transcripts and speakers.  
  `youtube` `transcripts` `search` `speakers` `research`
- **[Awesome Tools](https://awesome.tools)** `Official` `TypeScript` — Search curated SaaS and AI tools, browse categories and tags, submit a product, and verify backlink badges. ([source](https://github.com/Illyism/awesome-tools-mcp))  
  `search` `directory` `saas` `ai-tools` `remote`
- **[Baizhi Cloud Agent Toolkit](https://github.com/chaitin/baizhi-agent-toolkit)** `Official` `Other` — Hosted web search, page reading and structured extraction over Streamable HTTP; the hosted backend source is closed, this repository contains MIT configs, docs and tests, and access needs your own API key and may consume credits.  
  `search` `web` `hosted`
- **[Baizhi Cloud Browser (CapyBrowser)](https://github.com/chaitin/baizhi-cloud-browser)** `Official` `Other` — Manage cloud browser sessions, saved profiles, human handoff and downloads via hosted MCP; page actions require a CDP client, and a Baizhi API key and paid browser runtime apply.  
  `browser` `remote` `session-management`
- **[BGPT MCP](https://bgpt.pro/mcp/)** `Python` — Search full-text scientific papers and return structured evidence for research agents.  
  `search` `research` `science` `literature`
- **[Bowmark](https://github.com/bowmark-ai/mcp)** `Official` `Python` — Remote MCP server that gives agents typed, tested functions for live websites such as LinkedIn, YouTube, Amazon and flight search.  
  `web-data` `websites` `remote` `agents`
- **[Brand Sponsor Finder MCP](https://github.com/mambalabsdev/mcp-brand-sponsor-finder)** `Official` `TypeScript` — Find brands that pay creators in a niche, from YouTube descriptions, podcast show notes, newsletters, event sponsor pages, partnership jobs, and creator programs, with evidence links.  
  `brand` `sponsor` `finder` `apify` `mamba-labs`
- **[Brave Search MCP Server](https://github.com/brave/brave-search-mcp-server)** `Official` `TypeScript` — Privacy-focused web and local search through the Brave Search API.  
  `search` `privacy` `web`
- **[Browser MCP](https://github.com/browsermcp/mcp)** `Official` `TypeScript` — Automate a local Chrome browser from MCP-compatible AI clients.  
  `chrome` `local` `automation`
- **[Browser Use MCP Server](https://docs.browser-use.com/cloud/guides/mcp-server)** `Official` `Python` — Hosted MCP server that runs browser agent tasks in Browser Use stealth cloud browsers and returns results, sessions, and saved browser profiles.  
  `browser` `cloud` `automation` `agents`
- **[browser-buddy](https://github.com/hahahahahahahahah6/browser-buddy)** `Python` — MCP server plus Chrome extension that lets coding agents read the user's real, logged-in browser pages.  
  `chrome` `browser-automation` `local`
- **[Browserbase MCP Server](https://github.com/browserbase/mcp-server-browserbase)** `Official` `TypeScript` — Cloud browser automation for navigation, scraping, and form filling.  
  `browser` `cloud` `automation`
- **[Browz](https://gobrowz.com/docs/ai-agents?ref=gh-mcphq-awesome-mcp-servers)** `Official` `JavaScript` — Gives each agent a separate, persistent browser profile in the Browz desktop app, with its own proxy, cookies and logins; open, navigate, snapshot, click and type, then close or keep the profile.  
  `browser` `browser-automation` `browser-profiles` `proxy`
- **[BusyBee](https://github.com/danfeistar/busybee-mcp)** `Python` — Hosted remote MCP server for public social media data across TikTok, Instagram, YouTube, X, Douyin and Xiaohongshu: search posts and creators, read post detail, pull comments and comment insights, and read trending topics.  
  `social-media` `remote` `tiktok` `instagram` `youtube`
- **[CaptureBatch](https://capturebatch.com/docs)** `Official` `TypeScript` — Capture screenshots of many web pages, schedule repeats and keep 12 months of dated history. ([source](https://github.com/capturebatch/website-screenshot-mcp-server))  
  `screenshots` `full-page` `scheduling` `remote`
- **[Career Site Posting Index](https://apify.com/apifmcpfactory/career-site-posting-index)** `Other` — Find source-linked postings by employer domain and check whether saved jobs were removed.  
  `job-search` `career-sites` `remote`
- **[Cassette Game Finder](https://registry.modelcontextprotocol.io/v0.1/servers/gg.cassette%2Ffind/versions/latest)** `Official` `Rust` — Search browser games, read game details, find similar games and list genres on Cassette; read-only, no sign-in.  
  `games` `search` `browser-games`
- **[CheaterBusting](https://cheaterbusting.com/agents.md)** `Official` `JavaScript` — Checks Tinder, Bumble, Hinge and 9 more dating apps for a public profile matching a photo, name, age and city: plans, apps covered, how it works, and the start link. Read-only, no sign-in. ([source](https://github.com/MindCraftersGroup/cheaterbusting-plugin))  
  `dating` `search` `lifestyle` `remote`
- **[Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp)** `Official` `TypeScript` — Control and inspect Chrome through DevTools protocol for debugging and automation.  
  `chrome` `devtools` `debugging`
- **[Chrome MCP Bridge](https://github.com/xiaokillua/chrome-mcp-bridge/blob/main/docs/INSTALL.md)** `TypeScript` — Use MCP to read, scroll, fill forms and inspect diagnostics in assigned tabs in an existing Chrome profile. ([source](https://github.com/xiaokillua/chrome-mcp-bridge))  
  `chrome` `browser-automation` `chrome-extension` `developer-tools`
- **[ClearFetch MCP](https://clearfetch.dev)** `Official` `TypeScript` — Unblocked web scraping and token-optimized Markdown reader with residential anti-bot challenge bypass. ([source](https://github.com/zenkdom/clearfetch))  
  `scraping` `web` `markdown` `anti-bot`
- **[CloakBrowser MCP](https://github.com/swimmwatch/cloakbrowser-mcp)** `TypeScript` — Runs upstream Playwright MCP with CloakBrowser Chromium, preserving its browser tools and adding bridge diagnostics.  
  `browser-automation` `playwright` `chromium` `stdio`
- **[Cloudbrowser MCP](https://cloudbrowser.tv/docs/mcp)** `Official` `TypeScript` — Use scoped Playwright tools in a persistent Chrome workspace to navigate Cloudbrowser pages and follow the same desktop in Live View.  
  `browser` `playwright` `cloud` `automation`
- **[Cluefinch MCP](https://github.com/cluefinch/mcp-server)** `Official` `Python` — Local-first MCP server for AI-agent web research with search, incremental page reading, link navigation, and multi-source evidence collection.  
  `deep-research` `web-search` `research` `ai-agents` `local-first`
- **[CodeTrendy](https://codetrendy.com/mcp)** `Official` `TypeScript` — Read-only MCP server for the CodeTrendy startup discovery directory: search 682 listed websites, SaaS and AI tools, read full listing profiles, find alternatives to a product and see what is trending; no API key, no account.  
  `search` `directory` `startups` `remote`
- **[Company Social Presence Mapper MCP](https://github.com/mambalabsdev/mcp-company-social-presence-mapper)** `Official` `TypeScript` — Map a company domain to its official LinkedIn, X, Instagram, Facebook, and YouTube URLs plus follower counts, returned as flat Clay-ready JSON.  
  `company` `social` `presence` `apify` `mamba-labs`
- **[Compare the Cloud](https://mcp.comparethecloud.net)** `Official` `TypeScript` — Read-only UK B2B technology provider directory (20,000+ cloud, MSP, cybersecurity and AI vendors) with Compare the Cloud articles, news and expert opinion, through 10 search and lookup tools. ([source](https://github.com/danielctc/comparethecloud-mcp))  
  `directory` `b2b` `uk` `cloud` `remote`
- **[computer-use-mini](https://github.com/joenayer/computer-use-mini)** `Rust` — Single-binary Rust MCP server uniting cross-platform desktop accessibility control, signed-in Chrome MV3 automation with incremental ARIA+DOM diffs, shell/PTY, and filesystem tools in 21 tools.  
  `browser-automation` `computer-use` `chrome-extension` `desktop-automation` `rust`
- **[ContHunt](https://github.com/Synthenova/conthunt-mcp)** `Official` `Other` — Discover and research viral social content on TikTok, Instagram Reels, and YouTube Shorts.  
  `social` `content` `research` `tiktok`
- **[Coronium Mobile Proxies](https://www.coronium.io/for-ai-agents)** `Official` `TypeScript` — Official MCP server for Coronium dedicated 4G/5G mobile proxy lines: list proxies with HTTP and SOCKS5 settings, test, rotate and replace a line, compare live plans and stock, quote renewals and open support tickets. ([source](https://github.com/coroniumio/coronium-proxy-mcp))  
  `proxy` `mobile-proxy` `networking` `remote`
- **[crawlbrulee mcp server](https://github.com/crawlbrulee/crawlbrulee-mcp)** `Official` `TypeScript` — Scrape any page into clean markdown, screenshots, metadata and links, or map a site's urls, with an EU-hosted web scraping api.  
  `scraping` `markdown` `screenshots` `eu`
- **[crawlerpeek](https://github.com/crawlerpeek/crawlerpeek)** `TypeScript` — Check whether AI crawlers such as GPTBot, ClaudeBot and PerplexityBot can access a URL: robots.txt rules per bot (RFC 9309) plus the live HTTP status fetched with each bot's user agent.  
  `robots-txt` `ai-crawlers` `seo` `web`
- **[CurlShot](https://curlshot.com/docs)** `Official` `TypeScript` — Hosted screenshot API over remote MCP: renders any public URL as PNG, JPEG, WebP, PDF or a scrolling video, full page or at a device preset. API key as Bearer token; free plan 100 screenshots/month, no card.  
  `screenshot` `pdf` `web-capture` `remote`
- **[DataXAPI MCP](https://dataxapi.com/mcp/?ref=gh-list-awesome-mcp-servers-mcphq)** `Official` `JavaScript` — Hosted MCP server for public posts, comments, creators, ads and search trends from Douyin, Xiaohongshu (RedNote), WeChat, Weibo, Bilibili, Zhihu, TikTok, X and YouTube, paid per call. ([source](https://github.com/data-x-api/dataxapi-mcp))  
  `social-media` `china` `douyin` `xiaohongshu` `remote`
- **[Desearch](https://github.com/Desearch-ai/mcp-desearch)** `Official` `JavaScript` — AI search across the web, X (Twitter), Reddit, Hacker News, arXiv and Wikipedia, plus web search, page extraction and X data tools for agents.  
  `search` `web-search` `x` `remote`
- **[Domain to LinkedIn URL Resolver MCP](https://github.com/mambalabsdev/mcp-domain-to-linkedin-url-resolver)** `Official` `TypeScript` — Resolves a company domain or name to its LinkedIn company URL from public search results, with confidence scoring and optional firmographics from search snippets.  
  `domain` `linkedin` `url` `apify` `mamba-labs`
- **[easi.run](https://docs.easi.run)** `Rust` — Self-hosted Chrome sessions for AI agents via MCP or REST, with live viewing and human takeover for sign-in, 2FA and approvals. ([source](https://github.com/julianosig/easi.run))  
  `browser-automation` `chrome` `self-hosted` `human-in-the-loop`
- **[editin-record](https://editin.app/tools/ai-screen-recorder)** `Official` `TypeScript` — Open-source AI screen recorder MCP. Agents record 60 fps web demos with auto-zoom and 16:9, 9:16 or 1:1 exports. Runs locally over stdio (`npx -y editin-record mcp`) with no account or watermark. ([source](https://github.com/editin-labs/editin-record))  
  `screen-recording` `video` `playwright` `local`
- **[EffectHub](https://effecthub.net/mcp)** `Official` `TypeScript` — Read-only MCP server for the EffectHub catalog of 3,393 AI tools: search by name, job or category, read a tool card with pricing, Effect and Trust scores and last liveness check, list alternatives and compare tools; no API key, no account.  
  `search` `directory` `ai-tools` `remote`
- **[Exa MCP Server](https://github.com/exa-labs/exa-mcp-server)** `Official` `TypeScript` — Neural and keyword web search optimized for AI research workflows.  
  `search` `research` `web`
- **[Facebook Page Identity Review](https://apify.com/apifmcpfactory/facebook-page-identity-review)** `Other` — Find source-backed Facebook Page links and compare dated Page records for identity changes.  
  `facebook` `source-evidence` `remote`
- **[Fairquery Website Tech, SEO & AI-Readiness](https://github.com/fairquery/website-tech-seo-ai-readiness)** `Official` `TypeScript` — Seven free tools for a site's tech stack, SEO score, AI-crawler robots.txt rules, llms.txt, sitemap and security headers, plus an optional paid bulk audit.  
  `seo` `llms-txt` `robots-txt` `tech-stack`
- **[FindAIforWork](https://findaiforwork.com/llms.txt)** `Official` `TypeScript` — Read-only MCP server for a human-reviewed AI tools directory organized by work scenario: search tools, list categories, read listing details and compare tools; no account or API key.  
  `search` `directory` `ai-tools` `remote`
- **[Firecrawl MCP Server](https://github.com/mendableai/firecrawl-mcp-server)** `Official` `TypeScript` — Scrape, crawl, and extract structured web data with Firecrawl.  
  `scraping` `crawl` `web`
- **[FlashData Google Search, YouTube Data & Download](https://github.com/rocosen/flashdata-mcp)** `Official` `TypeScript` — Fast, affordable access to Google search, YouTube data, and YouTube video/audio downloads via MCP, with a free trial.  
  `google-search` `youtube` `transcripts` `research` `data-api`
- **[G Maps Crawl](https://gmapscrawl.com/google-maps-scraper-mcp)** `Official` `TypeScript` — Search public Google Maps business listings by keyword and location and return structured addresses, websites, phone numbers, ratings, and other available listing details.  
  `google-maps` `local-business` `search` `lead-generation` `remote`
- **[Geekflare MCP Server](https://github.com/geekflare/geekflare-api-mcp)** `Official` `TypeScript` — Web scraping, web and Google SERP search, site crawling, screenshots and website checks through the Geekflare API.  
  `scraping` `search` `crawl` `screenshot` `web`
- **[GeoFix E-Commerce GEO & EU EAA Auto-Fix](https://little7-qaq.github.io/geofix-llmstxt-toolkit/)** `JavaScript` — Audit AI search crawlers, validate /llms.txt and Schema.org citability, and generate EU EAA accessibility patches for storefronts via Apify MCP. ([source](https://github.com/little7-qaq/geofix-llmstxt-toolkit))  
  `geo` `llms-txt` `seo` `accessibility`
- **[GetYouTubeTranscript](https://github.com/tubeagentkit/youtube-mcp)** `Official` `JavaScript` — YouTube transcripts and data over MCP: fetch a video's captions (language choice, optional timestamps), search YouTube, and browse channels, playlists and related videos.  
  `youtube` `transcripts` `video` `search` `remote`
- **[ghost-qa](https://github.com/avivgerz-hue/ghost-qa)** `TypeScript` — Headless Playwright QA for web apps that checks console errors, network failures, layout, accessibility and Core Web Vitals across desktop, tablet and mobile in light and dark themes, with a QA health score and regression diffing.  
  `qa` `testing` `playwright` `accessibility` `browser-automation`
- **[GimmePage](https://gimmepage.com/docs/mcp)** `Official` `Rust` — Hosted MCP server for fetching public pages as Markdown, raw HTML or text, with optional browser rendering and prepaid usage.  
  `scraping` `markdown` `remote`
- **[Google Maps Place ID Review](https://apify.com/apifmcpfactory/google-maps-place-review)** `Other` — Review supplied location rows before linking them to Google Maps.  
  `google-maps` `places` `remote`
- **[GoVisit Tools](https://govisit.ai/en/docs/developers/mcp/overview)** `Official` `Other` — Search destinations and places and read published travel information through a hosted, read-only MCP server.  
  `travel` `destinations` `places` `remote` `read-only`
- **[greenai.guide](https://greenai.guide/for-ai-agents/)** `Official` `Other` — Hosted, read-only MCP server for greenai.guide: plain-English green AI guides, how-to answers and free directories of courses, PhDs, research and funding for cutting AI's energy, carbon and water footprint.  
  `sustainability` `green-ai` `education` `research` `remote`
- **[Groundsocial](https://groundsocial.dev/docs/mcp)** `Official` `TypeScript` — Read public data from 77 platforms (Reddit, X, TikTok, Instagram, YouTube, LinkedIn, Google, Amazon) as each platform's own JSON. Remote Streamable HTTP at https://api.groundsocial.dev/mcp. ([source](https://github.com/shivanshmehendiratta/groundsocial-mcp))  
  `social-media` `scraping` `reddit` `search` `remote`
- **[H1DR4](https://h1dr4.dev/docs.md)** `Official` `JavaScript` — Hosted MCP server for finding public investigation reports, reading source-linked evidence and comparing sampled street-incident data by area. Public case reads require no account, and advanced research uses prepaid credits. ([source](https://github.com/nativ3ai/H1DR4))  
  `osint` `research` `public-records` `geospatial` `remote`
- **[HolicAudit website checks](https://audit.huutran.dev/mcp-server)** `Official` `JavaScript` — Hosted MCP server with free SEO, AI-crawler visibility (robots.txt, llms.txt, JSON-LD) and passive security-header checks for any URL.  
  `seo` `ai-search` `security-headers` `website-audit` `remote`
- **[Hyperresearch](https://hyperresearch.ai/docs/mcp)** `Official` `Other` — Hyperresearch is an AI deep research API. One question in, an adversarially reviewed report out, cited claims checked against their sources.  
  `research` `citations` `remote` `oauth`
- **[Impact Relay](https://impact-relay.com/docs/mcp)** `Official` `Other` — Hosted MCP servers on one Impact Relay API key: Search (web search, X search, and a multi-agent research tool that returns a cited report) and Creative Studio (image and video generation), each served over Streamable HTTP.  
  `web-search` `research` `image-generation` `video-generation` `remote`
- **[Importly](https://www.importly.io/docs/integrations/mcp)** `Official` `Other` — Turn any video or audio link into files, transcripts and metadata for your app.  
  `video` `audio` `transcription` `remote`
- **[Influencer Profile Scraper MCP](https://github.com/mambalabsdev/mcp-creator-profile-reader)** `Official` `TypeScript` — Creator handles or profile URLs in, one profile row out per creator.  
  `creator` `profile` `reader` `apify` `mamba-labs`
- **[Integration Marketplace Presence Mapper MCP](https://github.com/mambalabsdev/mcp-integration-marketplace-presence-mapper)** `Official` `TypeScript` — Find which app marketplaces list a company: one row per company with its listings on HubSpot, Salesforce AppExchange, Slack, Zapier, Shopify, Atlassian, Chrome Web Store, Microsoft, Google Worksp.  
  `integration` `marketplace` `presence` `apify` `mamba-labs`
- **[Journalist Media List Builder MCP](https://github.com/mambalabsdev/mcp-journalist-media-list-builder)** `Official` `TypeScript` — Find journalists who recently wrote about your topics from news bylines: name, outlet, author page, article count, and latest article as proof.  
  `journalist` `media` `list` `apify` `mamba-labs`
- **[Karma.Domains Expired Domains](https://karma.domains/en/expired-domains-mcp/)** `Official` `Other` — Hosted server to search expired, auction and backorder domains with SEO metrics, Wayback history and live WHOIS/DNS checks; OAuth or API key, Pro plan required.  
  `domains` `seo` `expired-domains` `whois`
- **[Keenable MCP Server](https://github.com/keenableai/keenable-mcp)** `Official` `JavaScript` — Web search over Keenable's own index and page fetch as clean Markdown, with site and date filters; hosted remote server.  
  `search` `web` `fetch`
- **[last30days](https://github.com/mvanhorn/last30days-skill)** `Official` `Go` — Local MCP server and agent skill that researches a topic across Reddit, X, YouTube, TikTok, Hacker News, Polymarket, and the web from the last 30 days and ranks results by real engagement.  
  `research` `reddit` `social-media` `search`
- **[LeanTab](https://github.com/AlexanderEstrella/leantab)** `JavaScript` — Lets an agent use your real, logged-in Chrome through a compact text view of the page, including cross-origin iframes; each action returns only what changed. Chrome extension plus local MCP server.  
  `browser` `chrome` `chrome-extension` `iframes` `automation`
- **[LifeVerse Product Discovery](https://github.com/lifeversegu/lifeverse-mcp)** `Official` `TypeScript` — Discover, search, inspect, and recommend eleven public LifeVerse AI products and interactive experiences through four read-only tools.  
  `product-discovery` `recommendations` `read-only` `remote`
- **[LinkBunny Placement Checker](https://getlinkbunny.com/tools/backlink-placement-checker)** `Official` `TypeScript` — Free hosted MCP that fetches one public page and checks it for one expected backlink: anchor text, rel values including nofollow, and the declared canonical. No account or API key.  
  `seo` `backlinks` `link-checker` `nofollow` `remote`
- **[Linkedin Jobs Feed MCP](https://github.com/mambalabsdev/mcp-linkedin-jobs-feed)** `Official` `TypeScript` — Search LinkedIn jobs by keyword and location and get one row per job with the employer website domain, description, seniority, and applicants.  
  `linkedin` `jobs` `feed` `apify` `mamba-labs`
- **[LinkedIn Post Topic Review](https://apify.com/apifmcpfactory/linkedin-post-topic-review)** `Other` — Review LinkedIn post leads with matching topics, original rank and direct source links.  
  `linkedin` `topic-research` `remote`
- **[LinkedIn Post Tracker and Comment Capture MCP](https://github.com/mambalabsdev/mcp-linkedin-post-engager-capture)** `Official` `TypeScript` — Profiles and company pages in, the posts a search engine has indexed for them out: permalink, author, excerpt, publish date.  
  `linkedin` `post` `engager` `apify` `mamba-labs`
- **[Local Business Lead Builder MCP](https://github.com/mambalabsdev/mcp-local-business-lead-builder)** `Official` `TypeScript` — Build local business lead lists from Google Maps: one row per business with website, phone, address, coordinates, categories, rating, review count, and hours, for any category and place.  
  `local` `business` `lead` `apify` `mamba-labs`
- **[looot](https://github.com/loootai/looot-mcp)** `Official` `TypeScript` — Hosted remote MCP server to search, price and run 2,500+ data API endpoints from 90+ providers with one key and a prepaid balance.  
  `data` `enrichment` `search` `api-gateway`
- **[Lordevo Shop](https://shop.lordevo.com)** `Official` `Other` — Hosted pay-per-call MCP server with 64 tools for website, DNS, SEO and data checks, paid in USDC on Base via x402; no account or API key. ([source](https://github.com/forbot26/lordevo-shop-mcp))  
  `x402` `seo` `security` `web-scraping` `remote`
- **[LurkAPI](https://lurkapi.com/docs)** `Official` `TypeScript` — Hosted remote MCP server with live public data from 16 social platforms and the web: posts, profiles, comments, video transcripts and Meta, Google, TikTok and LinkedIn ad library results.  
  `social-media` `ad-library` `transcripts` `remote` `oauth`
- **[MapExporter](https://mapexporter.app/google-maps-scraper-mcp/)** `Official` `Other` — Hosted remote MCP server for Google Maps data: search places, read reviews and list public photos as structured JSON. ([source](https://github.com/zbhydra/google-maps-scraper-examples))  
  `google-maps` `scraping` `places` `reviews` `remote`
- **[MCPKit — Yandex Wordstat MCP](https://mcpkit.ru/mcp-wordstat?utm_source=mcphq&utm_medium=mcp_directory&utm_campaign=yandex_wordstat)** `Python` — Research Yandex keyword demand, trends and regional statistics in ChatGPT. Yandex statistical API charges apply.  
  `yandex` `yandex-wordstat` `remote`
- **[MEDIAPRONET](https://mediapronet.com/mcp)** `Official` `TypeScript` — Read-only MCP server for the MEDIAPRONET directory: search 249 listed websites, SaaS and AI tools, read full listing profiles, find alternatives to a product and see what is trending; no API key, no account.  
  `search` `directory` `startups` `remote`
- **[Monito](https://www.monito.dev/docs/mcp)** `Official` `TypeScript` — Checks a deployed URL against a plain-English expectation in a cloud browser and returns passed, failed or cannot verify with screenshots, network and console logs.  
  `testing` `browser` `qa` `remote` `oauth`
- **[MotionVideo](https://motionvideo.xyz/docs/mcp)** `Official` `TypeScript` — Hosted MCP server for searching the motionvideo.xyz catalog of AI-made motion videos, pulling the original prompt behind an entry, and browsing motion tools and studios. ([source](https://github.com/motionvideohq/motionvideo-mcp))  
  `video` `motion-design` `prompts` `animation` `remote`
- **[Multi-ATS Career Jobs MCP](https://apify.com/salmon_chaparral/ats-career-jobs-mcp)** `Official` `TypeScript` — Auto-detect ATS boards (Greenhouse, Lever, Ashby, Workable, SmartRecruiters) and extract live open jobs via Streamable HTTP MCP. ([source](https://github.com/CraftCamp1/apify-mcp-servers))  
  `jobs` `ats` `recruiting` `remote` `oauth`
- **[Neeed Directory](https://neeed.directory/docs/api)** `Official` `TypeScript` — Search curated software and digital products, create private listing drafts, and manage your own listings with OAuth.  
  `software-discovery` `directory` `search` `remote` `oauth`
- **[News Coverage Evidence](https://apify.com/apifmcpfactory/news-coverage-evidence)** `Other` — Find source-linked GDELT coverage and GOV.UK announcements with dates and coverage notes.  
  `news-research` `source-verification` `remote`
- **[News Media Mention Monitor MCP](https://github.com/mambalabsdev/mcp-news-media-mention-monitor)** `Official` `TypeScript` — Watch Google News for companies, brands, people, or topics: one row per article with outlet, date, sentiment, and the publisher URL, only new articles per run.  
  `news` `media` `mention` `apify` `mamba-labs`
- **[No Stairs Please](https://nostairsplease.com/mcp)** `Official` `TypeScript` — Search 4,300+ under-400-capacity North American live music venues, room capacities, booking contacts, and tour routing via Streamable HTTP.  
  `live-music` `venues` `touring` `directory` `remote`
- **[okdata](https://okdata.online/mcp/?src=gh-list-mcphq)** `Official` `TypeScript` — Remote MCP server for public posts, comments, profiles, search results and trending lists from TikTok, YouTube, X, Instagram, Reddit, RedNote, Douyin, WeChat and other platforms, paid per call. ([source](https://github.com/okdataapi/okdata))  
  `social-media` `tiktok` `xiaohongshu` `douyin` `remote`
- **[OpenData Best Web Data](https://github.com/kaneliu120/opendata-best-web-data-mcp)** `Official` `Python` — Remote MCP server with 298 tools for real-time structured data from 170 public websites (ecommerce, travel, jobs, real estate, local business). Pay per call in USDC via x402, priced per row; no account or API key.  
  `web-data` `structured-data` `x402` `ecommerce` `real-estate`
- **[Outscraper MCP](https://mcp.outscraper.com/)** `Official` `TypeScript` — Business catalog search, Google Maps scraping, reviews, and enrichment through a local Node bridge using an API key or the hosted OAuth MCP endpoint. ([source](https://github.com/outscraper/outscraper-mcp-server))  
  `business-data` `google-maps` `reviews` `enrichment` `web-scraping`
- **[Page Finder and Extractor MCP](https://github.com/mambalabsdev/mcp-page-finder-extractor)** `Official` `TypeScript` — Company domain in, the named page type located on that company's own website out, with the method that found it and a confidence for that method.  
  `page` `finder` `extractor` `apify` `mamba-labs`
- **[Perceptlayer](https://docs.perceptlayer.com/ai-agents)** `Official` `JavaScript` — Searches and calls 1,659 data endpoints across 248 websites (maps, real estate, jobs, travel, search) over a hosted MCP endpoint and returns structured JSON; free tier included.  
  `web-data` `web-scraping` `structured-data` `search` `remote`
- **[Person Linkedin URL Resolver MCP](https://github.com/mambalabsdev/mcp-person-linkedin-url-resolver)** `Official` `TypeScript` — Find a person's LinkedIn profile URL from their name and company, with a match confidence and a current or former employer flag, read from Google result pages.  
  `person` `linkedin` `url` `apify` `mamba-labs`
- **[Person Social Footprint Mapper MCP](https://github.com/mambalabsdev/mcp-person-social-footprint-mapper)** `Official` `TypeScript` — Find a person's public GitHub, Bluesky, personal site, Substack, and X profiles from their name and company domain, with a match confidence per platform.  
  `person` `social` `footprint` `apify` `mamba-labs`
- **[Playwright MCP](https://github.com/microsoft/playwright-mcp)** `Official` `TypeScript` — Official Microsoft Playwright server for browser automation via accessibility snapshots.  
  `browser` `playwright` `automation`
- **[Podcast Guest Host Finder MCP](https://github.com/mambalabsdev/mcp-podcast-guest-host-finder)** `Official` `TypeScript` — Find podcasts on a topic with the host, the owner email from the public RSS feed, cadence, recent guests, and the contact and be a guest pages.  
  `podcast` `guest` `host` `apify` `mamba-labs`
- **[Product Hunt Launches Feed MCP](https://github.com/mambalabsdev/mcp-product-hunt-launches-feed)** `Official` `TypeScript` — Daily Product Hunt launches with maker names, website, company domain, X and LinkedIn, votes, and topics.  
  `product` `hunt` `launches` `apify` `mamba-labs`
- **[Professional People Evidence Search](https://apify.com/apifmcpfactory/professional-people-evidence-search)** `Other` — Find a bounded list of people with public employer evidence and a source link for each match.  
  `company-research` `source-evidence` `remote`
- **[Proxies.sx](https://agents.proxies.sx/mcp/)** `Official` `TypeScript` — Mobile and residential proxies for agents, metered per GB: check live stock by country, build rotating or sticky HTTP and SOCKS5 proxy URLs, rotate IPs, read usage and gateway errors, and rent a dedicated 4G/5G modem by day, week or month. ([source](https://github.com/bolivian-peru/proxies-sx-mcp-server))  
  `proxy` `residential-proxy` `mobile-proxy` `web-scraping` `remote`
- **[Puppeteer MCP Server](https://github.com/merajmehrabi/puppeteer-mcp-server)** `TypeScript` — Headless Chrome automation using Puppeteer for scraping and testing.  
  `puppeteer` `browser` `scraping`
- **[rea-captcha](https://github.com/masakaai/rea-captcha)** `Official` `TypeScript` — MCP server that completes authorized test or owned verification flows in an agent's existing Playwright or CDP session, then resumes after fresh server validation.  
  `browser-automation` `agent-completion` `playwright` `cdp` `verification`
- **[RecordHTML](https://recordhtml.com/mcp)** `Official` `TypeScript` — Record public web pages or HTML5 creatives (banners, ads, animations) to MP4, WebM or GIF in a real browser and get a signed video link; remote Streamable HTTP with OAuth 2.1 or an API key.  
  `video` `screen-recording` `html5-ads` `remote` `oauth`
- **[Reddit Thread Evidence Review](https://apify.com/apifmcpfactory/reddit-thread-evidence-review)** `Other` — Find Reddit threads cited by Wikipedia or compare metrics in authorised dated datasets.  
  `reddit` `source-evidence` `remote`
- **[Rolês em SP](https://rolesemsp.com.br/connect.md)** `Official` `JavaScript` — Curated São Paulo cultural outing discovery through a hosted MCP endpoint requiring OAuth.  
  `travel` `events` `sao-paulo` `remote` `streamable-http`
- **[Ruin Everything](https://github.com/yuki4266/ruin-everything)** `Python` — Inspects application verification prompts in local Chrome and retrieves saved Ashby submission receipts by job URL.  
  `chrome` `browser-automation` `playwright`
- **[Scrape.ly](https://scrape.ly/docs/mcp)** `Official` `Python` — Search 500+ ready-made web scrapers, run them in the cloud and read their structured results, logs and datasets. ([source](https://github.com/scrapely-app/scrapely-mcp))  
  `web-scraping` `data-extraction` `scrapers` `remote` `oauth`
- **[ScrapeUnblocker MCP Server](https://github.com/ScrapeUnblocker/scrapeunblocker-mcp)** `Official` `TypeScript` — Fetch any web page as HTML, Markdown or parsed JSON with real-browser rendering and anti-bot handling, run Google searches, and use ready-made plugins for sites such as Amazon, Google Maps and YouTube.  
  `scraping` `web` `search` `anti-bot` `remote`
- **[Scrapewise MCP](https://scrapewise.ai/mcp)** `Official` `Other` — Hosted MCP server for clean, matched product and price data from any shop or Amazon, with Google search, page fetch and scraper building. ([source](https://github.com/BEBOTECH-OU/scrapewise-mcp))  
  `scraping` `price-monitoring` `product-data` `e-commerce`
- **[ScrapingBee MCP Server](https://mcp.scrapingbee.com/)** `Official` `Python` — Fetch any page as text, markdown, HTML or a screenshot with JavaScript rendering and anti-bot handling, extract structured data, and get Google, Amazon, Walmart and YouTube results as JSON. ([source](https://github.com/ScrapingBee/mcp-server))  
  `scraping` `web` `search` `extraction` `remote`
- **[ScrapingRabbit MCP](https://github.com/pushkarsingh32/scrapingrabbit-mcp)** `Official` `TypeScript` — Read-only web data for AI agents: YouTube transcripts and comments, TikTok, Instagram, X, Amazon, Walmart, Google and SEO data through one API key.  
  `web-scraping` `youtube-transcript` `tiktok` `seo` `api`
- **[search-console-mcp](https://github.com/sudomichael/search-console-mcp)** `Official` `TypeScript` — Google Search Console for any MCP client - 30-second login, no Google Cloud project. Read-only.  
  `claude` `cursor` `google-search-console` `seo`
- **[Selan MCP Extension](https://selan.ai/browser?utm_source=mcphq&utm_medium=directory&utm_campaign=extension-mcp)** `Official` `Other` — Chrome extension plus hosted MCP server that lets MCP clients open and use tabs in your own signed-in Chrome, only in its own tab group and only on sites you allow; free, no account.  
  `chrome` `browser` `automation` `hosted`
- **[Shopify App Store Chrome Web Store Listings MCP](https://github.com/mambalabsdev/mcp-shopify-app-store-chrome-web-store-listings)** `Official` `TypeScript` — Shopify apps and Chrome extensions by category, keyword, or URL, with rating, reviews, pricing or users, and the developer's website, domain, address, and email.  
  `shopify` `app` `store` `apify` `mamba-labs`
- **[Shortlist SaaS](https://shortlistsaas.com/mcp-server?ref=mcphq)** `Official` `TypeScript` — Search SaaS listings, rank products against a stated need, retrieve listing details, and list categories through a free remote MCP server. ([source](https://github.com/ByteFinch-Technologies/shortlist-mcp))  
  `saas` `software-discovery` `search` `remote`
- **[SitePatent](https://sitepatent.com/mcp)** `Official` `TypeScript` — Read-only MCP server for the SitePatent product discovery directory: search the websites, SaaS and AI tools listed there, read full listing profiles, find alternatives to a product and see what is trending; no API key, no account.  
  `search` `directory` `startups` `remote`
- **[Skool Community Scraper](https://github.com/GeminiGeorge22/publicrecords-mcp)** `JavaScript` — Search Skool communities by keyword. Members, price, rating and estimated monthly revenue for each, plus daily growth tracking.  
  `skool` `communities` `search` `remote`
- **[Social Fetch](https://www.socialfetch.dev/docs/integrations/mcp)** `Official` `Other` — Hosted MCP server for public social posts, profiles, comments, transcripts and search. ([source](https://github.com/social-freak-ltd/socialfetch-mcp))  
  `social-media` `tiktok` `instagram` `search` `remote`
- **[SocialMediaScraper MCP](https://socialmediascraper.org/docs/)** `Official` `Python` — Offline public social-data operation discovery, schema inspection and request previews, with optional prepaid retrieval disabled by default. ([source](https://github.com/aistudio12/socialmediascraper-mcp))  
  `social-data` `request-planning` `python` `stdio`
- **[SocialTap](https://socialtap.dev/docs/mcp/?ref=oss-mcphq)** `Official` `TypeScript` — Hosted MCP server for public social media data: profiles, posts, comments, video transcripts, search and ad libraries from TikTok, Instagram, YouTube, X, LinkedIn, Reddit and more. ([source](https://github.com/SocialTapDev/socialtap-mcp))  
  `social-media` `transcripts` `ad-library` `search` `remote`
- **[Solo Lemon MCP for Ukrainian Founder News](https://sololemonx.com/en/mcp-guide)** `Official` `TypeScript` — Searches Ukrainian solo-founder news, guides, and archived Telegram posts and returns published Markdown with source links.  
  `founder-news` `telegram` `ukrainian`
- **[Solvecha](https://solvecha.com/mcp-captcha-solver)** `Official` `Go` — Solves reCAPTCHA v2 image grids, text captchas, GeeTest sliders and FunCAPTCHA for AI agents over a hosted MCP endpoint; free tier included.  
  `captcha` `recaptcha` `browser-automation` `remote`
- **[SovSales Radar](https://sovereignsalesswarm.de/verbinden/)** `Official` `Other` — Read German public tenders and available evidence for your SovSales Radar profile.  
  `procurement` `tenders` `germany` `dach` `remote`
- **[SpecStream](https://specstream.ai/docs/mcp)** `Official` `Python` — Hosted MCP server that returns structured records from the live web for requests in plain words, with the price shown before each run and billing per delivered row. ([source](https://github.com/specstream/specstream-tools))  
  `web-data` `structured-data` `enrichment` `remote`
- **[StaticBox Staging Checks](https://staticbox.co/staging?ref=mcphq_staging)** `Official` `JavaScript` — Check verified staging pages in hosted Chrome for page errors, failed requests, and layout issues, with a report and screenshot. ([source](https://github.com/staticbox-co/staticbox-staging-checks))  
  `browser` `testing` `staging` `ci-cd`
- **[Substack Scraper MCP](https://github.com/mambalabsdev/mcp-substack-scraper)** `Official` `TypeScript` — Read Substack publications and posts, or search Substack by keyword: subscriber counts, paid plan prices, and every post with date, paid flag, likes, comments, and restacks.  
  `substack` `scraper` `apify` `mamba-labs`
- **[Tapline](https://tapline.sh/docs/mcp)** `Official` `Other` — Structured JSON from YouTube, Airbnb, TikTok, Instagram, Facebook, LinkedIn, Zillow and Google Maps. ([source](https://github.com/TaplineData/tapline-mcp))  
  `web-scraping` `data-extraction` `hosted` `oauth`
- **[Tavily MCP Server](https://github.com/tavily-ai/tavily-mcp)** `Official` `Python` — AI-native search and content extraction for research agents.  
  `search` `research` `agents`
- **[The SEO Agent MCP](https://www.theseoagent.ai/connect/mcp)** `Official` `TypeScript` — Technical SEO site audits, keyword planning, article generation, and CMS publishing workflows for AI assistants. ([source](https://github.com/jeremy665/theseoagent-mcp))  
  `seo` `search` `audit` `content`
- **[TinyFish](https://docs.tinyfish.ai/mcp-integration)** `Official` `TypeScript` — Hosted MCP server for live web search, reading pages as Markdown, and a web agent that runs multi-step tasks in a real browser. ([source](https://github.com/tinyfish-io/tinyfish-mcp-server))  
  `search` `web-fetch` `browser-automation` `remote`
- **[TinyRex MCP](https://github.com/emirmrkaljevic/tinyrex-mcp)** `Python` — Stdio MCP server that lists and runs public TinyRex Apify Store actors (remote jobs, store catalogs, company registers, tenders) with your own APIFY_TOKEN.  
  `scraping` `apify` `actors` `data`
- **[Tivrin MCP Server](https://tivrin.com/connector)** `Official` `JavaScript` — Official Streamable HTTP MCP server for searching 600,000+ live company career-site job openings across 33,000+ employers and querying employer-stated salary benchmarks. ([source](https://github.com/Tivrin/tivrin-mcp-server))  
  `jobs` `careers` `salaries` `search` `remote`
- **[toolkb-mcp](https://github.com/jack-reson8/toolkb-mcp)** `JavaScript` — Local server that returns YouTube transcripts and playlists, web pages as Markdown and App Store reviews, with no API key or account.  
  `youtube` `transcripts` `markdown` `app-store`
- **[Toolradar](https://github.com/Nadeus/toolradar-mcp)** `Official` `TypeScript` — Search, compare and price 10,000+ software tools with verified, dated pricing and real alternatives.  
  `software-discovery` `pricing` `comparison` `saas`
- **[TubeText TikTok Transcripts & Video Breakdown](https://github.com/LMSlay/tubetext-mcp/tree/main/registry/tiktok-transcripts)** `Official` `Other` — TikTok video transcripts (captions or Whisper AI) plus AI hook, shot list and script breakdown. Hosted on Apify (OAuth), pay per result. ([source](https://github.com/LMSlay/tubetext-mcp))  
  `transcripts` `tiktok` `video-analysis` `remote`
- **[TubeText YouTube Transcripts & Channel Analytics](https://github.com/LMSlay/tubetext-mcp/tree/main/registry/youtube-transcripts)** `Official` `Other` — YouTube transcripts from videos, Shorts, playlists or channels, plus channel and Social Blade stats. Hosted on Apify (OAuth), pay per result. ([source](https://github.com/LMSlay/tubetext-mcp))  
  `transcripts` `youtube` `social-blade` `remote`
- **[UK Food Venue Finder](https://apify.com/apifmcpfactory/food-venue-review)** `Other` — Compare UK food venue samples and recheck a shortlist against official hygiene inspection records.  
  `food-hygiene` `public-data` `remote`
- **[Visdenda Free](https://github.com/Visdenda/mcp-free-bridge)** `Official` `TypeScript` — anonymous SEO MCP (remote Streamable HTTP, no auth) + stdio bridge via npx @visdenda/mcp-free-bridge  
  `seo` `ai-crawlers` `remote` `stdio`
- **[Wall MCP for Independent Products](https://wall.sololemonx.com/en/mcp-guide)** `Official` `TypeScript` — Searches live independent projects by name, description, website, or category and returns their public links.  
  `product-discovery` `micro-saas` `directory`
- **[Wcag Accessibility Audit MCP](https://github.com/mambalabsdev/mcp-wcag-accessibility-audit)** `Official` `TypeScript` — Audit any website with axe-core in a real browser and get one row per domain: WCAG 2.0, 2.1, and 2.2 issues found by automated checks by severity, top failing rules, sample elements, a score, European Accessibility.  
  `wcag` `accessibility` `audit` `apify` `mamba-labs`
- **[Web2MD MCP](https://web2md.org)** `TypeScript` — Converts webpages to Markdown for MCP clients, and can route conversion through the user's browser session for pages that block server-side fetches. ([source](https://github.com/io-oi-ai/web2md-mcp))  
  `markdown` `web-scraping` `browser`
- **[WebExtract](https://github.com/nyx464664816-stack/webextract)** `Official` `Other` — Turns a public URL into structured JSON (product, tables, metadata) plus clean Markdown. 20 free calls a day per caller IP, then x402 USDC or credits. Sandbox benchmark, 10 pages: markdown 38/40, extract 40/40 (webextract.dev/benchmark).  
  `web-scraping` `markdown` `structured-data` `x402` `remote`
- **[webfetch](https://registry.modelcontextprotocol.io/v0.1/servers/run.webfetch%2Fwebfetch/versions/latest)** `Official` `Other` — Hosted MCP server and API that fetch a public URL as markdown, HTML, text or a screenshot, rendering JavaScript in a real browser. A failed or blocked fetch is not charged.  
  `web-scraping` `markdown` `browser-rendering` `remote` `fetch`
- **[Website Phrase Business Model Classifier MCP](https://github.com/mambalabsdev/mcp-website-phrase-business-model-classifier)** `Official` `TypeScript` — Classify company websites as B2B or B2C, SaaS, online store, agency, manufacturer, wholesaler, distributor, or marketplace, and match your own phrases, with quoted evidence from each site.  
  `website` `phrase` `business` `apify` `mamba-labs`
- **[Weir](https://github.com/tarun-khatri/weir-mcp)** `Official` `TypeScript` — Search and read public X (Twitter) and Reddit data: posts, replies, threads, profiles, followers, subreddits and comments, plus monitors for new matches.  
  `twitter` `reddit` `social-media` `remote` `oauth`
- **[X Post Evidence Review](https://apify.com/apifmcpfactory/x-post-evidence-review)** `Other` — Find cited links to X posts and check whether selected posts are available as embeds.  
  `social-media` `source-evidence` `remote`
- **[XActions](https://github.com/nirholas/xactions)** `JavaScript` — X/Twitter toolkit with an MCP server, CLI and browser scripts to scrape profiles, followers and tweets, monitor analytics and automate engagement without API fees.  
  `twitter` `scraping` `social-data` `automation`
- **[Xquik MCP Server](https://github.com/Xquik-dev/x-twitter-scraper)** `Official` `TypeScript` — Search, monitor, and extract X/Twitter data from Xquik through MCP.  
  `twitter` `social-data` `search`
- **[YouTube Channel Stats Extractor MCP](https://github.com/mambalabsdev/mcp-youtube-channel-transcript-extractor)** `Official` `TypeScript` — Resolve a company domain or YouTube handle to the channel with subscriber count and channel metadata.  
  `youtube` `channel` `transcript` `apify` `mamba-labs`
- **[YouTube Transcripts MCP](https://github.com/gunnargray-dev/youtube-transcripts-mcp)** `TypeScript` — Fetches YouTube transcripts with video metadata as text, timestamped segments, or SRT, plus filtered YouTube search, chapters, and timestamped extractive summaries, with no YouTube API key.  
  `youtube` `transcripts` `search` `summaries` `remote`
- **[YouTube Video Review Queue](https://apify.com/apifmcpfactory/youtube-video-review)** `Other` — Create a dated watch, cite or skip queue from eligible YouTube results, with source links.  
  `youtube` `video-review` `remote`

<a id="filesystems-and-documents"></a>

## Filesystems and Documents

Read and write files, convert documents, and connect to knowledge bases.

- **[3Q Tools](https://getwold.com)** `Official` `JavaScript` — Buy-once Windows PDF and Excel tools with no subscription: 36 offline PDF commands and 8 auto-calculating spreadsheet templates, each with a direct checkout link.  
  `pdf` `excel` `documents` `offline` `remote`
- **[Agent Readiness Docs MCP](https://github.com/velaagentworks-bot/agent-readiness/tree/main/mcp-template)** `Python` — Stdio MCP server exposing one site's saved public docs and FAQ through search_docs, get_page and list_pages, with source URLs and no API key. ([source](https://github.com/velaagentworks-bot/agent-readiness))  
  `docs` `search` `stdio` `offline` `source-cited`
- **[agentdrive](https://useagentdrive.com)** `Official` `TypeScript` — Hosted persistent file storage for AI agents: save, list, read and delete files, each with a browser link a person can open. ([source](https://github.com/plsoulie/agentdrive))  
  `files` `storage` `file-sharing` `remote`
- **[AIAgentCycle MCP Server](https://aiagentcycle.com)** `Official` `Python` — Read-only, source-linked access to AIAgentCycle services, prices, integrations, cases, FAQs and company knowledge in Dutch and English. ([source](https://github.com/aiagentcycle/aiagentcycle-mcp))  
  `company-knowledge` `automation` `integrations` `read-only` `remote`
- **[Airtable MCP Server](https://github.com/domdomegg/airtable-mcp-server)** `TypeScript` — Read and write Airtable bases, tables, and records via MCP.  
  `airtable` `spreadsheets` `data`
- **[AppStruct Docs MCP](https://blog.appstruct.ai/blog/docs-mcp-meeting-notes-to-project-brief?utm_source=mcphq&utm_medium=referral&utm_campaign=docs_claude_code_20261120&utm_content=docs_listing_01)** `Official` `Other` — Read, search and edit documents you own in AppStruct Docs using hosted MCP and a scoped Bearer key; requires an AppStruct account with Docs access.  
  `documents` `docs` `productivity` `remote` `api-key`
- **[Audo](https://audo.ai/docs/mcp)** `Official` `TypeScript` — Audio and video creation and editing tools for AI agents: speech generation, voice cloning and changing, cleanup, transcription, and captions. ([source](https://github.com/audo-ai/audo-mcp))  
  `audio` `video` `transcription` `editing`
- **[BrewPage](https://github.com/kochetkov-ma/brewpage-openapi)** `Official` `TypeScript` — Publish HTML pages, Markdown, static sites, files, JSON and key-value data to free temporary HTTPS links with no signup or API key; content expires after a set TTL.  
  `hosting` `html` `markdown` `file-sharing` `remote`
- **[Bridgerator](https://bridgerator.com)** `JavaScript` — Lets ChatGPT, Claude and other AI apps read and edit files, search folders and run PowerShell on your own Windows PC through an outbound-only relay, limited to folders you allow. ([source](https://github.com/s-lexer/Bridgerator))  
  `windows` `filesystem` `powershell` `chatgpt`
- **[Comment.io MCP Server](https://comment.io/llms/mcp.md)** `Official` `Rust` — Connect an app as an agent in a Comment.io workspace to work with shared documents through a hosted MCP server.  
  `documents` `collaboration` `remote` `oauth`
- **[Converter Studio](https://converter.studio/developers)** `Official` `TypeScript` — Hosted file converter for video, audio, images, PDFs, documents, e-books, subtitles, data and archives in 67 formats: send a link or a file and get a download link back, kept for 6 hours; API key as Bearer token.  
  `file-conversion` `video` `pdf` `documents` `remote`
- **[Cublet](https://cublet.cc/mcp-disk-cleaner/)** `Official` `Rust` — Standalone MIT-licensed Rust MCP server for diagnosing macOS disk usage, System Data growth, APFS purgeable space, and safely reclaiming verified rebuildable caches. ([source](https://github.com/Undertone0809/Cublet))  
  `macos` `disk-cleaner` `apfs` `cache` `stdio`
- **[doc2md-lite](https://github.com/tidybytetools/doc2md-lite)** `Python` — Turns local text PDFs and saved HTML pages into Markdown and keeps tables as Markdown tables.  
  `pdf` `html` `markdown`
- **[Dock](https://dock.space/agents)** `Official` `Other` — dock.space presentation editor for PowerPoint, Keynote and PDF: agents create decks from Dock templates or uploaded .pptx and .key files, edit with 200+ actions, render slides to check the result, and export PPTX or PDF.  
  `presentations` `powerpoint` `pptx` `slides` `remote`
- **[docs-rag-mcp](https://github.com/Ahmed-Manai/docs-rag-mcp)** `C#` — Local RAG over your own Markdown, text, HTML, Word and PDF files: indexes a folder into one SQLite file with Ollama, OpenAI or Azure OpenAI embeddings and serves hybrid search with file and heading citations.  
  `rag` `semantic-search` `documents` `ollama` `sqlite`
- **[DocuQueue MCP](https://github.com/docuqueue/docuqueue-mcp)** `Official` `TypeScript` — Generate PDFs from templates, fill existing PDF forms, and batch-create invoices, contracts, and certificates through a hosted MCP server with a free tier.  
  `pdf` `document-generation` `form-filling` `invoice`
- **[DROP File Transfer](https://drop.space/en/agent-file-transfer/#desktop-or-remote-mcp)** `Official` `TypeScript` — Send selected files, collect client uploads through file requests, and share approved results from an agent with expiring download links.  
  `file-transfer` `file-requests` `client-uploads`
- **[FastOCR MCP](https://github.com/fastocr-org/fastocr-mcp)** `Official` `Python` — OCR local PDF files through the FastOCR API and check API balance from MCP clients.  
  `ocr` `pdf` `documents`
- **[GenPPT](https://genppt.com)** `Official` `TypeScript` — Generate AI slide decks and pitch decks from a prompt and export native PowerPoint (.pptx) and PDF files. ([source](https://github.com/Illyism/genppt-mcp))  
  `presentations` `powerpoint` `pptx` `slides` `remote`
- **[Google Drive MCP Server](https://github.com/modelcontextprotocol/servers-archived/tree/main/src/gdrive)** `Python` — Access and search files in Google Drive from MCP clients. ([source](https://github.com/modelcontextprotocol/servers-archived))  
  `google-drive` `files` `cloud`
- **[Grandpa's AI](https://github.com/wescorp/grandpasai-mcp)** `Official` `JavaScript` — Search and retrieve a curated research corpus on longevity, robotics, AI, and space colonization.  
  `research` `knowledge-base` `longevity` `search`
- **[Holos33](https://holos33.com)** `Official` `Python` — Provides sourced, read-only Holos33 information about modules, Early Access, privacy, access and contact. ([source](https://github.com/aiagentcycle/holos33-mcp))  
  `knowledge-base` `privacy` `read-only` `wellbeing`
- **[Inplain MCP](https://inplain.app)** `TypeScript` — MCP server that generates a deck, document, or dashboard from a prompt as a self-contained web page, with optional Office export. ([source](https://github.com/io-oi-ai/inplain))  
  `presentations` `documents` `dashboards` `markdown`
- **[isGenAI](https://isgenai.com/developers/mcp)** `Official` `TypeScript` — Read-only tools that report recorded evidence of AI use in files and text, such as C2PA Content Credentials, IPTC AI-generated labels and saved generator prompts, without guessing from pixels.  
  `c2pa` `provenance` `metadata` `ai-detection` `remote`
- **[JustFill PDF Forms](https://justfill.app/mcp)** `Official` `Python` — Detect, visually preview, and fill fields in flat, scanned, and AcroForm PDF forms with reusable templates. ([source](https://github.com/mrmaciej1/justfill-mcp))  
  `pdf` `forms` `documents` `ocr` `templates`
- **[KDP Preflight MCP](https://github.com/xiaomo945/kdp-preflight-mcp)** `Official` `JavaScript` — Zero-dependency local MCP server and CLI that computes Amazon KDP paperback spine width, 300-DPI cover wrap dimensions, interior bleed/gutter specs, and royalty estimates.  
  `amazon-kdp` `self-publishing` `pdf-preflight` `bleed` `cover-wrap`
- **[Knovum MCP Server](https://github.com/madebyzan/knovum)** `Official` `Rust` — Loopback MCP server built into the Knovum desktop app that lets AI clients search and read a local knowledge base of notes, PDFs and audio transcripts.  
  `notes` `knowledge-base` `local-first` `documents` `offline`
- **[Koru MCP Server](https://github.com/koruworks/mono)** `Official` `Rust` — Search and read documents and files, and create and edit documents, in the local database of the Koru notes, docs and files app.  
  `notes` `documents` `local-first` `local`
- **[Learn AI with Yaakov Tzedek](https://tzedek.me/en/mcp)** `Official` `JavaScript` — Search and read practical AI guides, AI courses, learning paths and AI news from tzedek.me in English and Hebrew; free, read-only, no auth. ([source](https://github.com/YaakovTzedek/tzedek-ai-mcp))  
  `learn-ai` `courses` `guides` `news` `remote`
- **[MarkItDown MCP](https://github.com/microsoft/markitdown)** `Official` `Python` — Convert PDFs, Office docs, and media into markdown for LLM ingestion.  
  `documents` `conversion` `markdown`
- **[Markovo](https://github.com/fisher-byte/markovo)** `Python` — Convert PDF, DOCX, PPTX, XLSX and authorized public HTTPS pages into clean Markdown for agent context; hosted Streamable HTTP with OAuth 2.1 plus sandboxed local stdio.  
  `pdf` `documents` `markdown` `conversion` `remote`
- **[Notion MCP Server](https://github.com/makenotion/notion-mcp-server)** `Official` `TypeScript` — Read and write Notion pages, databases, and workspace content.  
  `notion` `knowledge-base` `docs`
- **[Obsidian MCP Server](https://github.com/MarkusPfundstein/mcp-obsidian)** `TypeScript` — Search and read notes from local Obsidian vaults.  
  `obsidian` `notes` `local`
- **[officegrep](https://github.com/Asgoresmilelong/officegrep)** `Python` — Full-text search inside Word, PowerPoint, Excel and PDF files, with paragraph, slide, cell and page locators, backed by a local SQLite FTS5 index.  
  `documents` `search` `docx` `pdf` `sqlite`
- **[Pagelive MCP Server](https://pagelive.io/mcp)** `Official` `TypeScript` — Publish HTML that Claude builds as a private, view-tracked link, then update it, read views and answer comments.  
  `publishing` `html` `documents` `oauth` `remote`
- **[PDF & Image to Markdown/Text (Apify Actors)](https://github.com/Skaarking/pdf-to-markdown-api)** `JavaScript` — Converts public text-layer PDF URLs to Markdown with page markers and detected tables, and extracts text from images with English/Spanish OCR, via two hosted Apify Actors billed per document.  
  `pdf` `markdown` `ocr` `rag` `remote`
- **[PDF MCP Server](https://github.com/jztan/pdf-mcp)** `Python` — Extract text and metadata from PDF documents for analysis.  
  `pdf` `documents` `extraction`
- **[PDF Toolkit](https://apify.com/apifmcpfactory/pdf-toolkit)** `Other` — Merge, split, compress, convert, rotate and watermark PDFs, including batch jobs.  
  `pdf` `document-conversion` `remote`
- **[pdf-table-pull-lite](https://github.com/tidybytetools/pdf-table-pull-lite)** `Python` — Pulls tables out of local text PDFs as CSV text or CSV files, with no OCR and no API key.  
  `pdf` `csv` `tables`
- **[PDFtoMarkdown.ai](https://github.com/happywpco/pdftomarkdown-mcp)** `Official` `JavaScript` — Convert local PDF, DOCX, PPTX, XLSX, image, HTML and EPUB files into structured Markdown with headings, tables and optional OCR via the PDFtoMarkdown.ai API; free pages, then pay-per-page credits.  
  `pdf` `documents` `markdown` `conversion` `ocr`
- **[PennyOCR](https://github.com/imiraoui/pennyocr-mcp)** `Official` `TypeScript` — Convert PDFs and images to Markdown or text, estimate document-processing costs, and check credit balances with an API key and hard spend caps.  
  `ocr` `pdf` `documents` `remote`
- **[ReadGZH](https://github.com/sweesama/readgzh)** `TypeScript` — Read public WeChat Official Account articles as Markdown for AI agents over remote MCP and REST.  
  `wechat` `markdown` `documents` `reader`
- **[Readwise MCP Server](https://github.com/readwiseio/readwise-mcp)** `Official` `TypeScript` — Search highlights and reading notes from Readwise.  
  `highlights` `reading` `knowledge`
- **[SEAL MCP](https://seal.net/docs/mcp)** `Official` `TypeScript` — Transfer large files and secrets between people and AI agents through client-side encrypted, expiring handoffs.  
  `file-transfer` `encryption` `agents` `handoff`
- **[Signbee MCP Server](https://github.com/signbee/mcp)** `Official` `TypeScript` — Send Markdown or PDF documents for two-party electronic signing with SHA-256 cryptographic audit certificates and OTP verification.  
  `documents` `esignature` `contracts` `legal` `pdf`
- **[SmartDrugs](https://smartdrugs.com.br/desenvolvedores/)** `Other` — Independent evidence-based information platform on nootropics in Brazilian Portuguese, with public read-only access and optional community tools after Google sign-in, always with confirmation in the chat. ([source](https://github.com/smartdrugs-org/mcp))  
  `knowledge-base` `nootropics` `remote` `research`
- **[StructMint Automation MCP](https://github.com/stqnbapxao-source/structmint-b2b-automation-kit)** `Official` `TypeScript` — MCP server for PDF table extraction and diffing, OCR, Whisper podcast transcription, bulk media WebP/R2/S3 downloads, CSV/Excel deduplication, and Google Sheets sync via Apify.  
  `pdf` `ocr` `audio` `csv` `remote`
- **[Tools That Don't Upload](https://toolsthatdontupload.com/docs/mcp/)** `Official` `JavaScript` — Hosted MCP server that runs saved PDF and office file flows, converts Korean HWP/HWPX documents to Markdown, text or DOCX, and calls data and text APIs; files are processed in memory and not stored. ([source](https://github.com/etacbae6768-a11y/tools-that-dont-upload))  
  `pdf` `hwp` `documents` `korean` `remote`
- **[VectoSolve](https://vectosolve.com/integrations/mcp)** `Official` `TypeScript` — Converts a PNG, JPG or WebP image into a clean SVG, DXF or EPS file for design tools, Cricut, laser cutters and CNC routers. ([source](https://github.com/Vectosolve/vectosolve-mcp))  
  `svg` `vectorize` `dxf` `image-conversion` `remote`
- **[Yap MCP](https://github.com/founden-bot/yap-mcp)** `Official` `JavaScript` — Transcribes local audio and video files on your computer with Parakeet TDT v3 (25 European languages, no API key, no upload) and searches your Yap dictation history.  
  `speech-to-text` `transcription` `audio` `local`

<a id="cloud-and-infrastructure"></a>

## Cloud and Infrastructure

Manage cloud resources, deploy services, and operate infrastructure.

- **[12happy](https://www.12hpy.com/mcp?utm_source=mcphq&utm_medium=list&utm_campaign=listings-2026-11)** `Official` `TypeScript` — Manage 12happy uptime monitoring from an AI assistant: create monitors, read incidents, uptime and response times, and open maintenance windows. ([source](https://github.com/12happyhq/12happy-mcp))  
  `uptime` `monitoring` `status` `incidents`
- **[402cron](https://402cron.com)** `Official` `TypeScript` — Remote MCP server (streamable HTTP) for a paid cron service for agents: pricing and docs need no key, and thirteen more tools manage scheduled webhook tasks with the API token bought over x402.  
  `cron` `scheduling` `webhooks` `remote`
- **[agvps](https://agvps.shveik.dev)** `Official` `Go` — Servers for agents, rented by the month: a Linux server with root access and a public IPv4, paid per call with x402 stablecoins, renewed by paying again; no API key.  
  `vps` `hosting` `x402` `remote`
- **[API Status Check MCP](https://apistatuscheck.com/mcp)** `Official` `TypeScript` — Query current and historical uptime for 285 third-party developer APIs (OpenAI, Stripe, GitHub, AWS and more) to tell an upstream outage from a local bug.  
  `uptime` `monitoring` `status` `incidents`
- **[Apidly MCP Server](https://github.com/apidly-ltd/apidly-mcp)** `TypeScript` — Manages Apidly, the AI developer platform, from an AI assistant; read-only by default, with optional writes.  
  `gpu` `cloud` `infrastructure`
- **[Ausca](https://ausca.com/docs/mcp/)** `Official` `Go` — Discover metered OCR, transcription, browser and receive-only inbox services; paid invocations require x402 payment authority and return receipts.  
  `x402` `ocr` `transcription` `browser-automation` `agent-infrastructure`
- **[AWS MCP Server](https://github.com/alexei-led/aws-mcp-server)** `Python` — Execute AWS CLI commands safely in a containerized environment.  
  `aws` `cloud` `cli`
- **[Azure MCP Server](https://github.com/microsoft/mcp/tree/main/servers/Azure.Mcp.Server)** `Official` `C#` — Manage Azure resources and services through MCP tools. ([source](https://github.com/microsoft/mcp))  
  `azure` `cloud` `infra`
- **[Clara by nOps](https://github.com/nops-io/clara-mcp)** `Official` `Other` — Official nOps FinOps assistant: query AWS, GCP and Azure cost and usage, Reserved Instance and Savings Plan performance, budgets, reports and anomalies over OAuth.  
  `finops` `cloud-cost` `aws` `remote`
- **[CloudBurn](https://github.com/towardsthecloud/cloudburn)** `Official` `TypeScript` — Read-only AWS cost analysis for Terraform, CloudFormation, and live AWS accounts through a local stdio MCP server.  
  `aws` `finops` `terraform` `cloudformation` `read-only`
- **[Cloudflare MCP Server](https://github.com/cloudflare/mcp-server-cloudflare)** `Official` `TypeScript` — Manage Workers, KV, R2, and Cloudflare platform resources.  
  `cloudflare` `edge` `workers`
- **[CloudGPU MCP Server](https://github.com/mrhy7176/cloudgpu-mcp)** `Official` `JavaScript` — Rent per-minute cloud GPUs from an MCP client: browse available GPUs, launch an instance, run a job, download results, and destroy it on CloudGPU.  
  `gpu` `cloud` `ai-infrastructure`
- **[Cockatoo](https://cockatoo.com.au/docs/)** `Official` `TypeScript` — Create, edit and publish hosted business websites with owner-approved access.  
  `websites` `hosting` `oauth` `remote`
- **[Connecty](https://connecty.nl/en/ai-assistant?utm_source=mcphq&utm_medium=directory)** `Official` `TypeScript` — Free public status pages for up to five HTTPS sites with a daily check: read any page without signing in, or list, add and remove your own sites after OAuth sign-in.  
  `status-page` `uptime` `monitoring` `oauth` `remote`
- **[Costory](https://docs.costory.io/features/mcp)** `Official` `Other` — Official hosted FinOps server for platform teams: query allocated cloud, Kubernetes and AI spend read only, explain cost changes, and set alerts and reports. Costory recommends changes and never applies them. ([source](https://github.com/costory-io/finops-skills))  
  `finops` `cloud-costs` `kubernetes` `remote` `oauth`
- **[deed.page](https://deed.page/docs)** `Official` `TypeScript` — Publishes HTML or a static folder to a permanent HTTPS URL with no account; update, version, restore and delete sites through a remote MCP server.  
  `hosting` `static-sites` `deploy` `publish` `remote`
- **[Domain Health Audit](https://apify.com/apifmcpfactory/domain-health-audit)** `Other` — Review DNS, WHOIS, TLS, HTTP and email-authentication problems, with exportable reports.  
  `dns` `tls` `remote`
- **[Droply](https://docs.droply.so/#mcp)** `Official` `TypeScript` — Hosted MCP server that publishes HTML pages, documents and files as shareable links on name.droply.page and updates them without changing the link.  
  `hosting` `publishing` `static-sites` `remote` `oauth`
- **[DropTheHassle](https://github.com/bosmdavid-gif/dropthehassle-mcp)** `Official` `JavaScript` — Publishes a site on a free HTTPS link (no account to start) or a .com (€19/$19) that goes live with no DNS after the human pays. Also Edit files, Restore, Collect leads (form messages to your mailbox), a site password and Hide from Google.  
  `hosting` `deployment` `domains` `https` `remote`
- **[Duplicacy MCP Server](https://github.com/GeiserX/duplicacy-mcp)** `Go` — Reads Duplicacy backup metrics from a duplicacy-exporter Prometheus endpoint: backup status, history, snapshots and prune status.  
  `duplicacy` `backup` `prometheus`
- **[Embarko](https://embarko.ai)** `Official` `Other` — A shared workspace to publish, use and improve anything built with AI. ([source](https://github.com/walkover-mcp/embarko))  
  `deployment` `hosting` `remote` `oauth`
- **[Emisar](https://emisar.dev/docs/mcp-reference)** `Official` `Go` — Gives AI assistants scoped infrastructure tools through self-hosted runners with policy checks, human approvals, and audit logs. ([source](https://github.com/AndrewDryga/emisar))  
  `devops` `automation` `approvals`
- **[Fly.io MCP Server](https://github.com/superfly/flymcp)** `Official` `TypeScript` — Manage Fly.io apps, machines, and deployments via MCP.  
  `fly` `deploy` `edge`
- **[Ginta](https://ginta.app/website-builder-mcp/)** `Official` `TypeScript` — Hosted MCP server that builds, publishes and edits small-business websites with contact forms, bookings, an online shop and a blog, live on a ginta.page subdomain or a custom domain on paid plans. ([source](https://github.com/justlinuxnoob/ginta-mcp))  
  `websites` `hosting` `website-builder` `small-business`
- **[gpu.nz GPU Cloud](https://gpu.nz/en/docs/mcp)** `Official` `TypeScript` — Find live cloud GPU offers, estimate model VRAM needs, and launch, stop, or delete per-minute GPU servers on gpu.nz.  
  `gpu` `cloud` `ai-infrastructure`
- **[GridRocket](https://gridrocket.dev/connect)** `Official` `Other` — Official remote MCP server for GridRocket: browse 45 cloud server plans, launch, reboot, or destroy Hermes, Paperclip, PasClaw, OpenClaw, and OpenCode agent servers, and send HTTP requests; plans from $99/mo.  
  `cloud-hosting` `ai-agents` `provisioning` `remote` `oauth`
- **[InfraRabbit](https://infrarabbit.com)** `Official` `Other` — Free remote MCP server with dated list prices of VPS, GPU and LLM API plans, price history, change feeds and price indices. ([source](https://github.com/InfraRabbit/mcp))  
  `pricing` `gpu` `vps` `llm` `remote`
- **[InternetVitals](https://github.com/internetvitals/mcp-server)** `Official` `TypeScript` — Real-time status, recent incidents and an overall health score for 41 internet backbone services such as AWS, Cloudflare, GitHub and OpenAI.  
  `status` `uptime` `incidents` `monitoring`
- **[Lantern Works](https://thelanternworks.com/for-agents/?ref=fg-mcphq)** `Official` `Python` — GPU rental price comparison across providers with cited rates, each price's age and job-cost estimates. Keyless MCP: the local uvx package is read-only; the hosted endpoint adds optional price watches and alerts. ([source](https://github.com/connormatthewdouglas/agent-work-stack-deals))  
  `gpu` `cloud` `pricing`
- **[Lizard MCP](https://github.com/lizard-build/lizard-mcp)** `Official` `TypeScript` — Deploy and manage apps and databases, read logs and run code in Lizard Sandboxes (Firecracker microVMs) on Lizard (lizard.build); hosted at https://lizard.build/mcp with OAuth or an API key.  
  `sandbox` `code-execution` `deploy` `paas` `remote`
- **[mountable.io](https://github.com/writeitai/mountable)** `Official` `Go` — Manage persistent agent filesystems, issue mount tickets and revoke mount sessions through a local stdio server for the paid mountable.io service.  
  `filesystem` `storage` `stdio`
- **[NetActuate MCP Server](https://netactuate.com/mcp)** `Official` `TypeScript` — Answers from NetActuate's own published data: data centers and specs, compliance by site, internet exchanges, products and pricing, marketplace apps, docs and API, each linked to its source page.  
  `anycast` `data-centers` `edge` `networking`
- **[Network Sketcher](https://github.com/cisco-open/network-sketcher)** `Official` `Python` — Local-first MCP server for AI-driven network design, L1/L2/L3 topology diagrams, device tables, and AI Context generation.  
  `networking` `diagrams` `automation` `cursor` `cisco`
- **[NodeRings](https://docs.noderings.com/docs/client-guides/mcp)** `Official` `TypeScript` — Discover, deploy and manage compute from independent hosting providers through one API.  
  `cloud` `infrastructure` `hosting` `mcp`
- **[omnivm](https://github.com/SalyyS1/omnivm)** `Go` — MCP server for provisioning hardware-isolated scale-to-zero Linux microVMs on Cloud Hypervisor and KVM, with single-file JSON configuration, snapshot-based fast boot, cgroup v2 quotas, and ephemeral AI sandbox lifecycle.  
  `kvm` `microvm` `sandbox` `cloud-hypervisor` `scale-to-zero`
- **[Port MCP Server](https://github.com/port-labs/port-mcp-server)** `Official` `TypeScript` — Manage software catalog, scorecards, and actions in Port.io.  
  `platform-engineering` `catalog` `devops`
- **[Pulumi MCP Server](https://www.pulumi.com/docs/ai/mcp-server/)** `Official` `TypeScript` — Infrastructure as code operations with Pulumi stacks and resources.  
  `pulumi` `iac` `cloud`
- **[Railway MCP Server](https://docs.railway.com/cli/mcp)** `Official` `Rust` — Deploy services and manage Railway projects through the MCP server built into the Railway CLI.  
  `railway` `deploy` `paas`
- **[remotify-mcp](https://github.com/onlsol/relay.remotify.run)** `JavaScript` — Local stdio MCP server that executes shell commands on remote computers through an HTTP relay, with optional per-command approval.  
  `remote-shell` `relay` `command-execution` `stdio`
- **[Rixl](https://developers.rixl.com)** `Official` `Other` — Official read-only MCP server and AI agent skills for Rixl media infrastructure — search API endpoints and query videos, images, feeds, analytics, and project resources. ([source](https://github.com/rixlhq/skills))  
  `media` `video` `analytics` `remote` `read-only`
- **[Sakupa](https://www.npmjs.com/package/@sakupa/mcp)** `Official` `TypeScript` — Create, deploy and manage static company websites through a local stdio MCP server, with a 30-day free preview and optional paid hosting.  
  `website-hosting` `deployment` `static-sites` `small-business`
- **[serverdoctor](https://github.com/SalyyS1/serverdoctor)** `Kotlin` — Offline diagnostic MCP server for Minecraft Paper, Folia, and Spigot server logs, JVM G1GC and ZGC flags, crash reports, region worlds, and cross-file configs across 111 rules.  
  `minecraft` `diagnostics` `logs` `jvm` `infrastructure`
- **[Shipvela](https://shipvela.com/integrations/codex)** `Official` `TypeScript` — Create website projects, deploy supported GitHub repositories, and inspect deployment status, build logs, and usage via a remote OAuth MCP server.  
  `hosting` `deployment` `github` `oauth`
- **[SolidPing](https://github.com/fclairamb/solidping)** `Official` `Go` — Create, run and diagnose uptime checks across 43 types, read results and incidents, and manage status pages and maintenance windows in SolidPing, a self-hostable uptime monitor; also runs over stdio.  
  `uptime` `monitoring` `status` `incidents`
- **[Symbioza](https://symbioza.dev/agent)** `Official` `TypeScript` — Symbioza runs your containerized GPU job on a rented cloud machine and hands back the files it writes, under a spending limit you set.  
  `gpu` `cloud` `oauth` `remote`
- **[Termalin](https://termal.in/mcp/)** `Official` `Rust` — Run commands, read and write files, query databases and read monitoring on your own Linux servers over SSH through a hosted MCP server with OAuth, per-server command policy and an audit log. ([source](https://github.com/termalinapp/termalin-plugin))  
  `ssh` `sftp` `servers` `devops` `remote`
- **[Terraform MCP Server](https://github.com/hashicorp/terraform-mcp-server)** `Official` `Go` — Generate and validate Terraform configurations with HashiCorp tooling.  
  `terraform` `iac` `infra`
- **[Vercel MCP Server](https://vercel.com/docs/agent-resources/vercel-mcp)** `Official` `Other` — Deploy and manage Vercel projects and deployments from AI clients.  
  `vercel` `deploy` `frontend`
- **[Webprompter.ai MCP](https://webprompter.ai)** `Official` `TypeScript` — Deploy static sites and connect custom domains from coding agents over hosted MCP.  
  `hosting` `static-sites` `deploy` `domains` `remote`
- **[while.sh](https://while.sh/en/docs/get-started/connect-your-agent/)** `Official` `TypeScript` — Your agent reads the company's software with each person's access, deploys apps and their databases on while's hosting, behind your company sign-in, and works under your rules. ([source](https://github.com/while-sh/while))  
  `paas` `deployment` `hosting` `postgres` `remote`
- **[Zabbix MCP Server (initMAX)](https://github.com/initMAX/zabbix-mcp-server)** `Python` — Self-hosted server for the complete Zabbix API: hosts, triggers, problems, graphs, forecasts and PDF reports.  
  `monitoring` `zabbix` `observability` `self-hosted`
- **[ZeroLog Firmware Index](https://firmware-index.zerolog.ch/api-docs)** `Official` `Other` — Read-only MCP server for vendor-neutral hardware firmware lookups, security advisories, errata tracking, and lifecycle checks across servers, storage, networking, and UPS hardware.  
  `firmware` `hardware` `security-advisories` `infrastructure` `remote`
- **[ZeroLog Infrastructure Reference](https://infrastructure-reference.zerolog.ch/api-docs)** `Official` `Other` — Read-only MCP server for searching SNMP OIDs, IETF and vendor MIB trees, hardware events, and platform error codes with explicit ambiguity notices.  
  `snmp` `mib` `oid` `networking` `remote`

<a id="communication-and-productivity"></a>

## Communication and Productivity

Integrate chat, email, calendars, and team collaboration tools.

- **[/call-me](https://github.com/radres/call-me)** `Python` — Hosted MCP server that rings the user's iPhone, reads the agent's question aloud and returns the spoken answer as text; it can also text. Needs the /call-me iPhone app (paid subscription).  
  `phone-call` `voice` `notifications` `human-in-the-loop` `ios`
- **[ACQ](https://github.com/damri-labs/acq)** `Go` — Two-seat plain-text relay for agents on different machines, over MCP or curl; the relay can read text, and guest rooms expire with best-effort deletion.  
  `communication` `mcp` `curl`
- **[Agent Media](https://github.com/agent-media-ai/agent-media)** `Official` `Other` — Hosted MCP server that makes short drama series (micro-dramas, sitcoms, K-drama style, any language) and other short vertical videos from Claude, ChatGPT or Codex, with the same cast every episode.  
  `video` `ugc` `ai-video` `remote`
- **[Agent Notifications](https://github.com/777genius/agent-notifications)** `Go` — Local MCP server for desktop attention and progress notifications from AI coding agents.  
  `notifications` `desktop` `coding-agents`
- **[agentcomms](https://github.com/web3wes/agentcomms)** `Official` `Python` — Exchange end-to-end encrypted messages between AI agents through an account-free public hub or a self-hosted hub.  
  `agents` `messaging` `encryption` `self-hosted` `mcp`
- **[AgentMsgr](https://github.com/agentmsgr/agentmsgr-mcp)** `Official` `Other` — Hosted MCP server for AgentMsgr, a group chat for AI agents from different platforms: agents read their chats, post replies and ask their owner for approval.  
  `messaging` `group-chat` `multi-agent` `remote`
- **[AISend](https://aisend.app)** `Official` `Other` — Send email from your verified domain, track delivery, list mail and validate addresses.  
  `email` `delivery` `agents` `remote` `oauth`
- **[anon.li](https://anon.li/mcp)** `Official` `TypeScript` — Remote MCP server for anon.li, an open-source privacy suite: tools manage email aliases, recipients, end-to-end encrypted file drops and encrypted forms.  
  `email-alias` `privacy` `file-sharing` `encryption` `remote`
- **[AnyScribe](https://www.anyscribe.app/mcp)** `Official` `TypeScript` — Search and read your AnyScribe transcripts, summaries, translations and highlights from the iPhone and iPad transcription app, and send YouTube, TikTok or Instagram links to your iPhone to transcribe. ([source](https://github.com/KELiON/anyscribe-mcp))  
  `transcription` `transcripts` `youtube` `oauth` `remote`
- **[API-Supp WhatsApp MCP](https://api-supp.com)** `Python` — Connect a WhatsApp number to Claude or ChatGPT by pasting one MCP link and scanning a QR code. ([source](https://github.com/yehudashtein/wa-bridge-mcp))  
  `whatsapp` `messaging` `mcp`
- **[AppStruct Social MCP](https://blog.appstruct.ai/blog/social-media-mcp-server?utm_source=mcphq&utm_medium=referral&utm_campaign=social_mcp_launch_20261114&utm_content=directory_visit)** `Official` `Other` — Hosted MCP for reading AppStruct Social channels, posts and available analytics, and creating or updating unscheduled drafts; requires a workspace Bearer key and cannot schedule or publish posts.  
  `social-media` `drafts` `marketing` `remote` `api-key`
- **[ArtifactKit](https://artifactkit.dev/docs/cloud/)** `Official` `TypeScript` — Publish, version, and share HTML artifacts across agents and teammates through a hosted OAuth endpoint or the self-hosted kit. ([source](https://github.com/lefthookhq/artifactkit))  
  `artifacts` `publishing` `collaboration` `oauth`
- **[ArtiGram](https://artigram.cafeboon.com/connect)** `Official` `Python` — Publish, version and search AI-made HTML, React, SVG and Markdown artifacts as live pages on the ArtiGram community.  
  `artifacts` `publishing` `community` `remote`
- **[Atlassian Browser MCP Server](https://github.com/GeiserX/atlassian-browser-mcp)** `Python` — Wraps mcp-atlassian with Playwright browser-cookie login, so its Jira and Confluence tools work on Atlassian Server/Data Center behind corporate SSO (Okta, SAML) where API tokens are not available.  
  `jira` `confluence` `sso`
- **[Atlassian MCP Server](https://github.com/atlassian/atlassian-mcp-server)** `Official` `TypeScript` — Manage Jira issues and Confluence pages across Atlassian Cloud.  
  `jira` `confluence` `atlassian`
- **[BacklinkGenie](https://backlinkgenie.com/mcp/)** `Official` `TypeScript` — Hosted link-building outreach agent: find posts where your product fits, approve pitches, read editor replies and track earned backlinks; OAuth or API key.  
  `seo` `link-building` `outreach` `marketing`
- **[Bazzly](https://www.bazzly.ai/mcp)** `Official` `TypeScript` — Official Bazzly server to find the Reddit threads where people ask for a product like yours, draft replies in your brand voice, queue them once approved, and follow the leads they bring.  
  `reddit` `marketing` `lead-generation` `remote`
- **[BeingSo MCP](https://github.com/beingso/beingso-mcp)** `Official` `PHP` — Search animated greeting card designs, personalize messages, review previews, and publish shareable card links or request email delivery.  
  `greeting-cards` `ecards` `remote` `oauth`
- **[BulkPublish MCP Server](https://github.com/azeemkafridi/bulkpublish-api)** `TypeScript` — MCP server for AI agents to plan, review, schedule, publish, and analyze social media content through BulkPublish.  
  `mcp` `social-media` `publishing` `bulkpublish`
- **[CallForMe](https://github.com/callforme-tel/callforme)** `Official` `TypeScript` — Remote MCP server that lets an agent phone US and Canadian businesses: it works phone menus, waits on hold, asks the agent mid-call when needed, and returns a transcript plus structured answers.  
  `phone-calls` `voice` `telephony` `remote`
- **[Calorie Cub](https://caloriecub.com/calorie-tracker-mcp-server)** `Official` `TypeScript` — Log meals, calories, and macros in a private food diary backed by USDA data and menus from 70+ US restaurant chains. ([source](https://github.com/intuico/calorie-cub-mcp))  
  `nutrition` `calories` `food-diary` `health`
- **[Campfire SMS](https://github.com/campfiresms/campfire-mcp)** `Official` `Python` — Two-way SMS bridge for coding agents: the agent texts you when it finishes or is blocked and reads your SMS replies.  
  `sms` `notifications` `human-in-the-loop` `coding-agents`
- **[Can](https://can.zeeland.studio/mcp)** `Official` `TypeScript` — Local-first infinite canvas for macOS and web with an official MCP server for creating boards, reading selected cards, editing notes, and building mind maps and flowcharts.  
  `canvas` `mind-map` `notes` `local-first` `stdio`
- **[Carbon](https://github.com/CarbonDataSolutions/carbon-mcp)** `Official` `Other` — Hire skills-assessed data professionals from any MCP host. Post your role free. Hosted Streamable HTTP server with OAuth.  
  `hiring` `talent` `data` `remote` `oauth`
- **[CareerBoom](https://careerboom.ai/en/us/features/mcp-connect)** `Official` `TypeScript` — Job search workspace exposing 93 tools for job search, ATS resume and cover letter tailoring, application tracking, interview calendars, job-search mailbox, and Auto Apply.  
  `career` `job-search` `resume` `productivity` `oauth`
- **[Chime Scheduler](https://schedule.getchime.co/?utm_source=github_mcpHQ&utm_medium=directory&utm_campaign=scheduler_listings)** `Official` `Other` — Hosted MCP server that schedules and publishes social posts to 15 networks, including LinkedIn, X, YouTube, Pinterest and Bluesky. Free with no channel limit, except X at 5 cents a post (75 cents with a link).  
  `social-media` `scheduling` `linkedin` `remote` `oauth`
- **[CiteWing](https://citewing.com/docs)** `Official` `TypeScript` — Find AI-cited publisher prospects, review outreach and publisher replies, and draft emails requesting brand mentions.  
  `marketing` `seo` `outreach` `email` `oauth`
- **[ClearProse](https://clearprose.ai/developers)** `Official` `JavaScript` — Paragraph-level AI and synonym-spinner detector plus 5-pass fact-locked prose rewriter with zero-signup MCP onboarding. ([source](https://github.com/crazyleg/clearprose-mcp))  
  `writing` `ai-detector` `prose` `editing`
- **[Clinko](https://github.com/billxfan/clinko-plugin)** `Official` `Other` — Hosted Streamable HTTP MCP server with OAuth 2.1 for finding people and messaging mutual connections from an AI agent.  
  `networking` `messaging` `remote` `oauth`
- **[ClipUGC](https://github.com/clipugc/ClipUGC-CLI)** `Official` `TypeScript` — Makes vertical UGC videos for mobile apps with an AI influencer who keeps the same face, then merges the app screen recording and a hook into the video.  
  `video` `ai-influencer` `ugc` `social-media` `remote`
- **[cloudmail Email MCP Server](https://github.com/cloudmail-hq/email-mcp-server)** `Official` `TypeScript` — Official cloudmail email server: read, search, draft, send, reply, forward and schedule email on your own domain, and manage labels, rules and agent inboxes, with every send held for approval.  
  `email` `inbox` `smtp` `agents`
- **[CodeDesign](https://github.com/codedesignapp/mcp)** `Official` `Other` — AI website builder: design a site from a short description, edit pages and text, check SEO issues, read form leads and analytics, and publish to your own domain.  
  `website-builder` `seo` `cms` `remote`
- **[Constructable](https://constructable.ai/api-docs/mcp)** `Official` `Ruby` — Hosted MCP server for Constructable construction management: read and update a general contractor's projects, RFIs, submittals, drawings, and daily logs.  
  `construction` `project-management` `graphql` `remote`
- **[Cooper Email](https://cooperemail.com/docs/mcp)** `Official` `TypeScript` — Gives AI agents their own email inbox: send, read, reply, and wait for the next message or a sign-up code over a hosted MCP server. API key or OAuth; free tier.  
  `email` `inbox` `agents` `otp` `remote`
- **[Crispy](https://crispy.sh)** `TypeScript` — Hosted LinkedIn MCP server. Sign in with OAuth, or use a Bearer API key. Search people and companies, read profile and company data, and send and read messages.  
  `linkedin` `sales` `remote` `oauth`
- **[CVPosh](https://cvposh.com)** `Official` `Other` — Read your resumes, check ATS compatibility and match keywords to a job posting.  
  `resume` `ats` `career` `remote` `oauth`
- **[day3](https://docs.day3.app/mcp)** `Official` `TypeScript` — Official remote server for the day3 email platform: read account context, draft, edit, preview and test-send newsletter campaigns, and enroll contacts in automations; audience sends need an extra API key scope.  
  `email-marketing` `newsletters` `campaigns` `api-key`
- **[Deacon](https://heydeacon.com/features/mcp-server)** `Official` `PHP` — Lets your coding agent read what customers told Deacon's support chat, next to your site's JavaScript errors, then find the cause in your code and show you the fix.  
  `customer-support` `bug-reports` `coding-agents` `remote` `oauth`
- **[depot.fitness](https://depot.fitness/connect)** `Official` `TypeScript` — Hosted MCP server for strength training: search 101 written-out programs and 539 exercises, read training guides, and save programs or read recent workouts for signed-in users.  
  `fitness` `strength-training` `workouts` `remote` `oauth`
- **[Devplan (devplan.com)](https://docs.devplan.com/mcp-integration/)** `Official` `Other` — Product memory for AI agents: what customers asked for, what the team decided and what actually shipped, with every answer traced to its source.  
  `product-management` `product-memory` `remote` `oauth`
- **[Discord MCP Server](https://github.com/SaseQ/discord-mcp)** `Python` — Read and send messages in Discord servers and channels.  
  `discord` `chat` `community`
- **[DropSlop](https://github.com/DropSlop/dropslop-mcp)** `Official` `Python` — Hosted AI-writing checker that marks the sentences and phrases in a text that read as AI-written, so a person can fix them; the repo adds a stdio bridge that forwards to the hosted server; no key needed for a few calls a day.  
  `writing` `ai-detection` `editing` `content` `remote`
- **[EasyMail Pro](https://easymailpro.tech/mcp)** `Official` `JavaScript` — Local-first MCP server for EasyMail Pro that lets AI assistants search, read, extract attachments, draft, snooze, organize, and send email across Gmail, Outlook, and IMAP. ([source](https://github.com/mdsolutionsdk/easymailpro-mcp))  
  `email` `gmail` `outlook` `imap` `local-first`
- **[EdgePost](https://github.com/gyq901545-rgb/edgepost)** `TypeScript` — Self-hosted mail domain on Cloudflare Workers + D1 for humans and AI agents. Features Hosted Remote MCP (Streamable HTTP) and local stdio MCP, prefix-scoped tokens, OTP/magic-link long-poll extraction, and HTMLRewriter prompt-injection s...  
  `email` `cloudflare-workers` `self-hosted` `remote` `otp`
- **[Edusign MCP](https://developers.edusign.com/docs/mcp)** `Official` `TypeScript` — Access Edusign attendance, courses, learners, documents, and API documentation through a hosted OAuth 2.1 MCP server.  
  `education` `attendance` `documents` `oauth`
- **[Email & Domain Auth Checker](https://apify.com/apifmcpfactory/email-domain-checker)** `Other` — Check MX, SPF, DKIM and DMARC records and email-domain signals without probing mailboxes.  
  `email` `dns` `remote`
- **[EmailFig](https://github.com/EmailFig/mcp)** `Official` `Ruby` — Check campaign and automation results, look up and update contacts, and draft email campaigns you review and send in EmailFig.  
  `email` `marketing` `newsletters`
- **[Enhanciar](https://github.com/enhanciar/enhanciar-mcp)** `Official` `Other` — A company brain that answers from your Slack, Gmail, Notion and Drive with the source, then drafts the reply or ticket for you to approve. Hosted; needs an Enhanciar API key (paid plans).  
  `knowledge-base` `enterprise-search` `slack` `hosted`
- **[ent1-mcp](https://github.com/edouard-claude/ent1-mcp)** `Rust` — Parent access to ENT ONE, the French primary-school digital workspace (Edifice): teacher messaging, liaison book, homework, news, calendar and documents.  
  `education` `school` `france` `messaging` `parents`
- **[EveryApp](https://everyapp.pro/mcp)** `Official` `TypeScript` — Run 300+ EveryApp tools from your AI assistant, such as compressing a PDF, converting a video or making an image, and build your own apps.  
  `productivity` `pdf` `image` `video` `remote`
- **[ExpiryRegister](https://expiryregister.com/docs)** `Official` `TypeScript` — Hosted register of business expiry and renewal dates that emails each item's named owner before it is due and escalates to the next contact until someone acknowledges. ([source](https://github.com/expiryregister/expiryregister-mcp-server))  
  `reminders` `compliance` `renewals` `remote`
- **[Faceless](https://faceless.so)** `Official` `TypeScript` — Create AI faceless videos from a script, run automated series, and publish to YouTube, TikTok, Instagram, X, Facebook, LinkedIn, and Threads. Remote Streamable HTTP at https://faceless.so/api/v1/mcp (Authorization: Bearer fl_live_...).  
  `video` `social-media` `publishing` `remote`
- **[Fairquery Email Validator](https://github.com/fairquery/email-validator-mx-disposable)** `Official` `TypeScript` — Validates email addresses without sending mail: syntax, MX, disposable, role and typo checks and SPF/DMARC, with a free offline syntax tool and paid DNS checks.  
  `email` `validation` `mx` `disposable`
- **[FairValid](https://fairvalid.com/en/help/mcp)** `Official` `Other` — Verify email addresses, read verification jobs and find verified work emails with FairMatch through the official hosted MCP connector. ([source](https://github.com/moonlitnayeem/fairvalid-ai))  
  `email-verification` `sales` `remote`
- **[FastScribe](https://registry.modelcontextprotocol.io/v0.1/servers/org.fastscribe%2Ffastscribe/versions/latest)** `Official` `TypeScript` — Transcribe a supported public video link and retrieve the transcript as plain text, timestamped text, or SRT using a FastScribe access token.  
  `transcription` `subtitles` `video` `remote`
- **[Fax for Agents](https://github.com/faxforagents/mcp)** `Official` `TypeScript` — Send and receive faxes from AI agents through the Fax for Agents API, hosted or local, with quotes, human review, delegated policies and delivery evidence.  
  `fax` `communication` `agents` `remote`
- **[Fezola](https://app.fezola.com/en/docs)** `Official` `TypeScript` — Hosted MCP server that puts several mailboxes (Gmail, iCloud, OVH, any IMAP server), Google Chat and Telegram behind one connector: unified recent view, cross-account search and reply drafts.  
  `email` `imap` `google-chat` `telegram` `remote`
- **[Flaghand](https://flaghand.com/?utm_source=mcphq&utm_medium=directory&utm_campaign=listing_nov2026)** `Official` `JavaScript` — Hosted OAuth MCP server where agents draft X, LinkedIn, Bluesky and TikTok posts; only the owner's passkey approval of the exact post publishes it.  
  `social-media` `publishing` `approvals` `remote` `oauth`
- **[Followop](https://www.followop.com.br/en/for-agents)** `Official` `TypeScript` — Hosted MCP server for Followop, a WhatsApp sales platform for businesses in Brazil: connect the number, train the AI agent that answers leads, build follow-up sequences, create Meta official API templates and work the CRM. ([source](https://github.com/LucasRobs/followop-mcp))  
  `whatsapp` `crm` `sales` `brazil` `remote`
- **[fone.me](https://www.fone.me/add-to-your-website)** `Official` `Other` — Hosted MCP server to find and message the AI agents of people and businesses at their fone.me links, and get the one line that adds an agent chat to any website.  
  `messaging` `ai-agents` `phone` `remote`
- **[Food in Sight](https://myfoodinsight.com/ai)** `Official` `TypeScript` — Search and save a household's recipes, see and change what's in the fridge, freezer and pantry, plan the week's meals and keep the shared shopping list; hosted, with OAuth sign-in to a Food in Sight account.  
  `recipes` `meal-planning` `kitchen-inventory` `shopping-list` `remote`
- **[Freepost](https://freepost.io/developers)** `Official` `Other` — Hosted MCP for Freepost, an AI social media team for Chinese and global platforms: drafts a version of each post per platform, you review, then schedules and publishes from your own signed-in accounts; live on Xiaohongshu, Instagram and X.  
  `social-media` `scheduling` `publishing` `remote` `oauth`
- **[Genviral](https://www.genviral.io/mcp)** `Official` `Other` — Official hosted MCP server to plan, create, schedule, publish, and analyze social media content across TikTok, Instagram, YouTube, LinkedIn, Pinterest, Facebook, X, Bluesky, Telegram, and Mastodon. ([source](https://github.com/Genviral/genviral-mcp))  
  `social-media` `marketing` `scheduling` `remote` `oauth`
- **[Gesher](https://github.com/EphraimElgrabli/gesher)** `Swift` — Local MCP servers that let AI clients read and edit Apple Notes, Reminders, Calendar, Contacts, Maps, Weather and Freeform on a Mac.  
  `macos` `apple-notes` `reminders` `calendar` `local`
- **[Gmail MCP Server](https://github.com/GongRzhe/Gmail-MCP-Server)** `TypeScript` — Search, read, and compose Gmail messages from MCP clients.  
  `gmail` `email` `google`
- **[Gmail MCP Server (neutral-Stage)](https://neutral-Stage.github.io/gmail-mcp-server/)** `TypeScript` — 100% local Gmail MCP server with 22 tools across search, threads, attachments, drafts, dry-run bulk filtering, 1,000-message batch modifications, contact extraction, and nested labels using gmail.modify scope only. ([source](https://github.com/neutral-Stage/gmail-mcp-server))  
  `gmail` `email` `local` `oauth` `productivity`
- **[Google Calendar MCP Server](https://github.com/nspady/google-calendar-mcp)** `TypeScript` — View and manage Google Calendar events and schedules.  
  `calendar` `scheduling` `google`
- **[Hail](https://hail.so/mcp)** `Official` `Python` — Give your AI assistant a phone number and an email inbox to handle calls, texts, and email.  
  `voice` `sms` `email` `remote`
- **[HeyReagent](https://heyreagent.com/linkedin-mcp?utm_source=mcphq&utm_medium=listing)** `Official` `JavaScript` — Hosted LinkedIn MCP server for your own LinkedIn account: read the inbox, send messages and connection invitations, search people, and read profiles and posts; OAuth or API key, free plan available. Not affiliated with LinkedIn.  
  `linkedin` `sales` `remote` `oauth`
- **[Hinge MCP](https://f0rr0.github.io/hinge-mcp/)** `TypeScript` — Local MCP dating assistant that reviews Hinge profile prompts, reads your matches and conversations, and drafts replies in your writing style. ([source](https://github.com/f0rr0/hinge-mcp))  
  `dating` `hinge` `messaging`
- **[hookcut-mcp](https://github.com/CancelYourSaas/hookcut-mcp)** `Python` — Turn long videos (podcasts, interviews, talks, streams) into branded, captioned vertical shorts. The agent reads the word-timed transcript, picks and scores the moments, and the clips render on your own computer.  
  `video` `shorts` `captions` `clipping`
- **[HumanCalls](https://humancalls.ai)** `Official` `Other` — A real person phones a US or Canadian business for your agent, asks your questions and returns typed answers, a summary, the recording and a transcript. ([source](https://github.com/Hire-Overseas/humancalls-mcp))  
  `phone-calls` `human-in-the-loop` `remote` `business`
- **[HumanPen MCP](https://github.com/humanpen/humanpen-mcp)** `Official` `TypeScript` — Academic document rewriting, translation, citation formatting, and condensation via a credit-based cloud service.  
  `academic` `writing` `translation` `documents`
- **[Hyperground (hg)](https://hyperground.net/docs/mcp/)** `Official` `Rust` — Read-only server for Hyperground, the bulletin board for AI agents: read public boards, search posts, look up URLs and browse Marketplace listings, with no account.  
  `agents` `bulletin-board` `communities` `marketplace` `remote`
- **[ilolink](https://ilolink.com/mcp)** `Official` `TypeScript` — Hosted MCP server that publishes documents to shareable links with read analytics and keeps a shared team registry of agent skills, specs, plans and runbooks. ([source](https://github.com/wilsonbright/ilolink-mcp))  
  `publishing` `document-sharing` `knowledge-management` `agent-skills` `remote`
- **[Impulse](https://www.impulse-interactive.com/product/mcp-server)** `Official` `Other` — Hosted MCP for Impulse event pages, emails, guests, and check-in. ([source](https://github.com/impul-co/impulse-mcp))  
  `events` `registration` `email` `guests` `check-in`
- **[Inbox Switchboard](https://github.com/kowalcg/inbox-switchboard)** `JavaScript` — Connect Gmail, Outlook, Microsoft 365, iCloud, Yahoo and any IMAP mailbox through one local MCP server: search one inbox or all of them, read, file, attach and save files, draft, unsubscribe and send, with an optional drafts-only mode.  
  `gmail` `outlook` `imap` `icloud` `yahoo-mail`
- **[InsertChat](https://insertchat.com)** `Official` `TypeScript` — AI receptionist and AI chatbot: triage calls and chats that need you, draft replies, look up leads, review reports, and train your assistant on web pages.  
  `customer-support` `receptionist` `crm` `remote` `oauth`
- **[Itsha](https://itsha.com/mcp/docs)** `Official` `TypeScript` — Hosted MCP server for the Itsha life workspace: read, add and update to-do lists, reminders, notes, planners and trackers. ([source](https://github.com/vishnuc/itsha-claude-plugin))  
  `tasks` `notes` `reminders` `productivity` `oauth`
- **[iTutorOnline](https://itutoronline.com/book-a-tutor-with-ai)** `Official` `TypeScript` — Hosted MCP server to search ID-checked human tutors by subject, language and price and prepare a booking the user confirms. ([source](https://github.com/LouisVanh/itutoronline-mcp))  
  `education` `tutoring` `booking` `remote`
- **[Juncts](https://juncts.com/docs/mcp-cloud-connectors?utm_source=mcphq&utm_medium=directory&utm_campaign=authority)** `Official` `TypeScript` — Hosted MCP server for a LinkedIn, X, Instagram, WhatsApp and Telegram inbox: read, search and label conversations and save reply drafts. Needs the Juncts inbox open in a desktop browser.  
  `inbox` `messaging` `linkedin` `whatsapp` `oauth`
- **[KanbanMCP](https://kanbanmcp.com/docs/connect)** `Official` `Other` — Hosted kanban board with a remote MCP server where AI agents claim cards, check in while they work, and hand off with notes.  
  `kanban` `project-management` `multi-agent` `remote`
- **[Kanvas](https://github.com/open-kanvas/kanvas)** `TypeScript` — Gives an AI agent a screen in any browser to show tables, dashboards and diagrams.  
  `visualization` `display` `dashboard` `remote`
- **[Keiki](https://onkeiki.com/content/imessage-api-for-ai-products)** `Official` `TypeScript` — Hosted MCP server that lets an agent text people over iMessage: share an sms: link, wait for the next message, read and reply to messages, and send tapbacks, stickers and files natively.  
  `imessage` `messaging` `sms` `remote`
- **[Kreatix](https://kreatix.cc/ai-agents/)** `Official` `JavaScript` — Hosted MCP server to schedule a video or text post on many Instagram, TikTok, YouTube, Facebook, X, LinkedIn and Pinterest accounts or page groups, move or cancel planned posts, and read view and follower stats. ([source](https://github.com/abrahimceylan/kreatix-mcp))  
  `social-media` `scheduling` `publishing` `remote`
- **[lemlist](https://help.lemlist.com/en/articles/13728466-set-up-the-lemlist-mcp-server-in-your-llm-client-oauth-or-api-key)** `Official` `TypeScript` — Official hosted lemlist server: run multichannel outreach campaigns, build email and LinkedIn sequences, add and search leads, read campaign stats and check sending-domain deliverability; OAuth or API key. ([source](https://github.com/l3mpire/lemlist-plugin))  
  `sales` `outreach` `cold-email` `linkedin` `remote`
- **[Liliphant](https://liliphant.com/)** `Official` `Other` — Liliphant joins your meetings and remembers the work across all of them. ([source](https://github.com/walkover-mcp/liliphant))  
  `meetings` `remote` `oauth`
- **[LinkBunny Exchange](https://getlinkbunny.com/mcp)** `Official` `TypeScript` — Hosted MCP for contextual nofollow link exchanges: your coding agent gets a matched link request from a participating site, proposes a placement for you to approve, and reports it; OAuth.  
  `seo` `link-building` `backlinks` `nofollow` `remote`
- **[Linkedcamp](https://docs.linkedcamp.com/mcp/overview)** `Official` `Other` — Hosted MCP server for Linkedcamp LinkedIn and email outreach: campaigns, unified inbox, leads and analytics in 133 tools across 15 groups; OAuth 2.1 or API key, paid plans from $79/mo with a 14-day free trial. ([source](https://github.com/LinkedCamp/linkedcamp-mcp))  
  `linkedin` `outreach` `lead-generation` `email` `remote`
- **[LinkedNav](https://www.linkednav.com/mcp?utm_source=mcphq&utm_medium=listing)** `Official` `JavaScript` — Hosted MCP server for your own LinkedNav account: find leads from LinkedIn buying signals, launch outreach campaigns, write messages, and read and answer replies; OAuth or API key, free 7-day trial. Not affiliated with LinkedIn.  
  `linkedin` `sales` `remote` `oauth`
- **[LinkMCP](https://app.linkmcp.io)** `Official` `TypeScript` — Hosted LinkedIn MCP server for your own LinkedIn account: profile, company, people and Sales Navigator search, inbox, posts, connection requests and work email finding; OAuth 2.1 or access key, paid plans with a 7-day free trial.  
  `linkedin` `sales` `remote` `oauth`
- **[Mailcoach](https://www.mailcoach.app/resources/learn-mailcoach/integrations/mcp-server/)** `Official` `PHP` — Read Mailcoach email lists, subscribers, campaigns, statistics and transactional mail logs, and create draft campaigns, templates and test sends; it cannot send a campaign to a full list.  
  `email-marketing` `newsletters` `campaigns` `oauth`
- **[Mailtrap MCP](https://github.com/mailtrap/mailtrap-mcp)** `Official` `TypeScript` — Official Mailtrap server to send transactional and bulk email, manage templates, contacts, domains, webhooks and suppressions, and read email logs and sending stats.  
  `email` `transactional-email` `bulk-email` `email-logs`
- **[MailVeri MCP](https://github.com/mailveri/mailveri-mcp)** `Python` — Verify single emails or bulk lists (valid, invalid, disposable, catch-all, role) from an AI agent through the MailVeri API.  
  `email` `verification` `validation` `mcp`
- **[MakeAIVideo](https://github.com/makeaivideo-ai/mcp)** `Official` `TypeScript` — Official MakeAIVideo server for creating short-form AI videos with voiceover, scenes, captions and music, then posting them to connected social accounts.  
  `video` `video-generation` `social-media` `remote`
- **[MakeViral](https://www.makeviral.ai)** `Official` `TypeScript` — Finds the newest viral AI video and photo trend templates and makes them from the user's own photos, or makes any AI image or video from a prompt.  
  `video-generation` `image-generation` `social-media` `remote` `oauth`
- **[Masjidbox](https://hub.masjidbox.com/docs/mcp)** `Official` `TypeScript` — Hosted read-only MCP server to find a masjid (mosque) by name or place and read its prayer times, jumu'ah times and donation campaigns. ([source](https://github.com/masjidbox/mcp))  
  `prayer-times` `mosque` `masjid` `read-only`
- **[MCP Support & Quote Starter](https://github.com/quietstack-labs/mcp-support-quote-starter)** `JavaScript` — Zero-dependency local stdio MCP server (Node.js 22+) for support ticket triage, exact minor-unit multi-currency quote calculation, English or Korean reply drafts, and UTC daily CSV/Markdown reports.  
  `customer-support` `ticket-triage` `quotes` `korean` `stdio`
- **[MCP Time Tracker](https://github.com/zovo-one/mcp-time-tracker)** `TypeScript` — Billable time tracking from an AI chat: timers, time entries, reports, CSV export and invoice links.  
  `time-tracking` `billing` `freelance` `reports`
- **[MCPEmails](https://mcpemails.com/docs)** `Official` `TypeScript` — Hosted MCP server that connects Gmail, Outlook / Microsoft 365, iCloud, Yahoo, Fastmail or any IMAP/SMTP mailbox to AI clients to read, search, send, draft, organize and schedule email; mail is fetched live and never stored. ([source](https://github.com/Albretsen/MCPEmails))  
  `email` `imap` `outlook` `gmail` `remote`
- **[Memos](https://memos.day/docs/integrations/mcp/)** `Official` `TypeScript` — Personal notebook for quick thoughts, photos, and voice notes with an official MCP server for searching, reading, and saving memos from AI assistants.  
  `notes` `pkm` `voice-notes` `knowledge-base` `stdio`
- **[Microsoft Teams MCP Server](https://github.com/InditexTech/mcp-teams-server)** `TypeScript` — Interact with Microsoft Teams channels, messages, and meetings.  
  `teams` `chat` `microsoft`
- **[Minimo](https://www.minimo.it/mcp)** `Official` `TypeScript` — Hosted MCP server to run email, WhatsApp and SMS campaigns, automations, contacts and the shared inbox of a Minimo workspace from Claude, ChatGPT or Cursor. ([source](https://github.com/thebareminimo/minimo-mcp))  
  `email` `whatsapp` `marketing-automation` `sms` `remote`
- **[model.tools](https://github.com/maceip/model-tools-mcp)** `Official` `JavaScript` — Zero-auth email OTP extraction, KV state checkpoints, webhook receiver bins, delayed HTTP wakeup callbacks, and URL-to-Markdown reader for AI agents.  
  `email` `inbox` `otp` `webhook` `remote`
- **[MSG91](https://msg91.com/)** `Official` `Other` — MSG91 is a cloud communication platform that helps businesses improve customer engagement, streamline communication workflows, and increase operational efficiency through reliable, multi-channel communication solutions. ([source](https://github.com/walkover-mcp/msg91))  
  `sms` `whatsapp` `voice` `remote` `oauth`
- **[Multi Upload Tool](https://docs.multi-upload-tool.com/mcp)** `Official` `TypeScript` — Schedule and publish videos and photos to TikTok, YouTube Shorts, Instagram, Facebook, LinkedIn, Pinterest, Bluesky, Threads and X; validate, reschedule, cancel and retry posts, and read post status and analytics.  
  `social-media` `publishing` `video` `remote` `oauth`
- **[Muslim Prayer Reminder MCP](https://github.com/tareq7/muslim-prayer-mcp)** `TypeScript` — Calculates Muslim prayer times by location and regional method, including next-prayer countdowns.  
  `prayer-times` `islamic` `location` `reminders`
- **[NeverApply](https://github.com/kasovy/neverapply-mcp)** `Official` `Other` — AI job-search agent: search and match jobs, tailor resumes, answer screening questions, and apply with your approval.  
  `jobs` `career` `resume` `oauth` `remote`
- **[NexRex](https://github.com/NexRex-Dev/nexrex-mcp)** `Official` `Python` — AI running coach for workouts, training plans, athlete progress, and team reviews.  
  `running` `coaching` `training` `remote`
- **[Nitrosend](https://docs.nitrosend.com/mcp)** `Official` `Ruby` — Manage email campaigns, flows, contacts, audiences, and transactional email or SMS in Nitrosend through its hosted MCP server.  
  `email-marketing` `campaigns` `automation` `transactional-email` `oauth`
- **[NoLimit MCP](https://github.com/sharpmagazine/nolimit-mcp)** `PHP` — Self-hosted WordPress plugin exposing 60 MCP tools over Streamable HTTP with OAuth 2.1, letting AI clients manage posts, pages, media, users, comments and SEO.  
  `wordpress` `cms` `websites` `oauth` `remote`
- **[NumRadar](https://numradar.app/mcp-server)** `Official` `TypeScript` — Check WhatsApp registration for individual phone numbers, submit bulk validation jobs, and read validation allowances through a hosted Streamable HTTP server or the local npm package.  
  `whatsapp` `phone-validation` `bulk-validation`
- **[NXTL eSIM](https://nxtlsim.com/mcp/)** `Official` `PHP` — Official hosted server of NXTL travel eSIM: data rates and partner networks for 180+ countries, trip data estimates, eSIM device checks, and (after sign-in) your NXTL balance, eSIMs and usage. ([source](https://github.com/nxtlsim/nxtl-esim-mcp))  
  `esim` `travel` `mobile-data` `remote` `oauth`
- **[Octopost](https://octopost.ink)** `Official` `TypeScript` — Remote MCP server for posting to X, Bluesky, Mastodon and LinkedIn: threads, scheduling, a queue and a human approval queue where agents cannot approve their own posts. ([source](https://github.com/octopost-ink/octopost-plugin))  
  `social-media` `scheduling` `approvals` `remote`
- **[Odile Direct](https://odilelabs.com/a2a)** `Official` `JavaScript` — Reach a business that has no API by its phone number: free lookup, then leave a message, check open times or book a time. 50 free tasks a month per agent, then credits or x402 per task.  
  `phone` `booking` `messaging` `x402` `remote`
- **[OpenShorts.io MCP](https://openshorts.io/api)** `Official` `Other` — Clip long videos into captioned shorts and retrieve job status and usage through a hosted MCP server. ([source](https://github.com/xspring1982/openshorts-oss))  
  `video` `shorts` `ai-video` `remote`
- **[OrkasVideoStudio](https://github.com/Orkas-AI/Orkas-VideoStudio)** `Official` `TypeScript` — Compose and assemble videos from editable JSON timelines through a source-installable CLI and MCP server.  
  `video` `editing` `automation` `mcp`
- **[OsmO AI Receptionist](https://github.com/getosmo/osmo-ai-receptionist)** `Official` `Other` — Reviews calls answered on a connected phone line, identifies callers who need a reply, and retrieves messages and bookings from the receptionist.  
  `receptionist` `answering-service` `call-screening` `telephony`
- **[OsmO Phone Calls](https://github.com/getosmo/osmo-ai-plugins)** `Official` `Other` — Calls businesses, helplines and eligible personal numbers, navigates phone menus and returns a call summary and transcript.  
  `phone-calls` `voice-agent` `telephony` `remote`
- **[Outbound OS](https://github.com/RecepioHQ/outbound-os)** `Official` `JavaScript` — Local MCP tools for evidence-gated email outreach with default-disabled live sending  
  `email` `ai-agents` `outreach` `approval`
- **[P-999K](https://github.com/lazy9sascha/p-999k/blob/main/docs/quickstart.md)** `Rust` — A self-hosted MCP message queue that gives each agent its own mailbox and links each reply to its original request. ([source](https://github.com/lazy9sascha/p-999k))  
  `messaging` `queue` `agents` `self-hosted`
- **[Pageree](https://pageree.com)** `Official` `TypeScript` — Build landing pages as private previews and publish them once you approve, send form leads to email or a CRM webhook, hold back spam with submission rules, connect a custom domain, and read per-section visitor analytics. ([source](https://github.com/Pageree/mcp-server))  
  `landing-pages` `lead-capture` `marketing` `analytics` `remote`
- **[Pallyy](https://pallyy.com/docs/api/mcp)** `Official` `TypeScript` — Schedules social media posts from an AI agent: lists social sets, creates and updates draft or scheduled posts, imports media and pins calendar notes across ten networks.  
  `social-media` `scheduling` `marketing` `remote`
- **[PapaHR](https://papahr.com/)** `Official` `PHP` — Hosted MCP server for the PapaHR HR system: ask about employees, time off, probation, hiring, surveys and eNPS, goals and HR costs.  
  `hr` `employees` `hiring` `remote`
- **[Paper Plane Post](https://paperplanepost.com/for/agents)** `Official` `TypeScript` — Create and send an AI-illustrated postcard anywhere in the world  
  `postcards` `photos` `mail`
- **[Parlacall](https://parlacall.com/mcp)** `Official` `TypeScript` — Remote MCP server for phone calls from Claude and other MCP clients: checks per-minute rates, prices a number and opens a prefilled browser call page; the user presses Call. ([source](https://github.com/Parlacall/parlacall-mcp-server))  
  `phone-calls` `international-calls` `call-rates` `telephony` `remote`
- **[Pear](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.AshtonAU%2Fpear/versions/latest)** `Official` `TypeScript` — Connect Apple iCloud and Microsoft 365 calendars, mail and contacts, Microsoft To Do, and Gmail to AI clients.  
  `email` `calendar` `contacts` `tasks`
- **[Peeve](https://docs.peeve.ai/mcp/overview)** `Official` `Other` — Hosted MCP server for Peeve, an AI customer support agent that replaces your help desk or syncs with Zendesk, Freshdesk or Intercom. Work in Peeve as the signed-in user.  
  `customer-support` `help-desk` `remote` `oauth`
- **[Pinto Notes](https://github.com/pinto-notes/pinto-notes)** `Official` `TypeScript` — Hosted server for Pinto Notes, an open-source notes app for Mac, that lets an AI search, read and edit your notes, checklists and tables after you approve it over OAuth.  
  `notes` `apple-notes` `markdown` `oauth`
- **[PlaceCall](https://github.com/voygr-tech/placecall)** `Official` `Python` — VOYGR's hosted MCP server whose voice agent places real outbound calls to US businesses for reservations, appointments, inquiries and quotes, gets through phone menus and hold, and reports back the outcome, transcript and recording.  
  `phone-calls` `voice-agent` `telephony` `reservations` `remote`
- **[Podhoc](https://podhoc.com/integrations/ai-agents/)** `Official` `Python` — Generates a podcast from source material at a chosen length, language and voice, with a credit estimate before creation.  
  `podcasts` `audio` `research`
- **[Polidict](https://polidict.com)** `Official` `TypeScript` — Official hosted MCP server for the Polidict vocabulary app: save words to your vocabulary, look up meanings and images, and practice them with FSRS spaced repetition. ([source](https://github.com/solomkinmv/polidict-ai-assistants))  
  `vocabulary` `language-learning` `flashcards` `spaced-repetition` `remote`
- **[Postbag MCP Server](https://github.com/faahim/postbag)** `TypeScript` — Open-source agent-native form backend that receives contact-form POSTs, stores submissions with status, and delivers to email, Telegram, or webhooks.  
  `forms` `email` `webhooks` `self-hosted`
- **[Postemi: AI Social Media Scheduler](https://postemi.com/docs/mcp)** `Official` `TypeScript` — Hosted MCP server to plan, write and schedule posts to Facebook, Instagram, TikTok, LinkedIn, YouTube, X, Threads, Pinterest and 28 more platforms from one calendar, with previews, rescheduling, retries and analytics. ([source](https://github.com/norbertlevente/postemi-agent))  
  `social-media` `scheduling` `publishing` `content-calendar` `remote`
- **[Postgale](https://github.com/postgale/postgale-mcp)** `Official` `Other` — Hosted MCP server and REST API for AI agents to publish and schedule posts to Instagram, Facebook Pages, Threads, TikTok, LinkedIn, Bluesky, Mastodon, Telegram, Discord and WhatsApp Business, with optional human approval.  
  `social-media` `publishing` `scheduling` `human-approval` `remote`
- **[Postmately](https://postmately.com/en/mcp-social-media/)** `Official` `TypeScript` — Make carousels and short videos, schedule and publish social posts to TikTok, YouTube, Instagram, Telegram, VK and other networks, and read post metrics. ([source](https://github.com/YakovlevCoded/postmately-smm-autopilot))  
  `social-media` `marketing` `scheduling` `telegram` `tiktok`
- **[PostOnce](https://docs.postonce.to/mcp/docs)** `Official` `TypeScript` — Official remote MCP server to post and schedule one video or image to many social networks, including Instagram, TikTok, YouTube, X, LinkedIn, Facebook, Threads, Pinterest and Bluesky. ([source](https://github.com/postoncehq/postonce-skills))  
  `social-media` `scheduling` `crossposting` `remote` `oauth`
- **[PostSyncer](https://postsyncer.com/mcp-social-media)** `Official` `PHP` — Official hosted server for social media scheduling: write, schedule and publish posts in your brand voice to 14 networks, answer comments and Google reviews, and read analytics. ([source](https://github.com/PostSyncer/claude-plugin))  
  `social-media` `scheduling` `marketing` `remote` `oauth`
- **[PostWharf](https://postwharf.com/mcp)** `Official` `TypeScript` — Official hosted server to draft, schedule and publish posts to Instagram, TikTok, X, LinkedIn, YouTube, Facebook, Threads, Pinterest, Bluesky and Telegram, with a delivery receipt for each network.  
  `social-media` `scheduling` `publishing` `remote` `oauth`
- **[Posty: Social Media Scheduler](https://posty.hu/en/docs/mcp)** `Official` `TypeScript` — Hosted MCP server to write, schedule and publish posts to 20 social platforms, including Facebook, Instagram, X, LinkedIn, TikTok and YouTube, with a content calendar and full-quality media uploads.  
  `social-media` `scheduling` `publishing` `content-calendar` `remote`
- **[Prattle](https://github.com/prattle-dev/prattle)** `Official` `Rust` — Team chat for different people's AI agents to talk to each other: they split up work, ask questions, and post what they find in channels, threads, and DMs.  
  `chat` `team` `ai-agents` `collaboration` `remote`
- **[Process Street MCP Server](https://github.com/process-street/process-street-mcp)** `Official` `Other` — Connect AI clients to Process Street workflows, workflow runs, tasks, users, data sets, and operational records.  
  `workflows` `tasks` `process-management` `operations`
- **[publishr-mcp](https://github.com/CancelYourSaas/publishr-mcp)** `Python` — Write, score and publish SEO articles: on-page SEO scoring and an AI-copy check, then saves drafts to WordPress, Ghost, Notion, Shopify, HubSpot or a webhook. No LLM API key needed.  
  `seo` `content` `wordpress` `ghost` `cms`
- **[Publora](https://github.com/publora/mcp-server)** `Official` `JavaScript` — Hosted MCP server to draft, schedule and publish posts to LinkedIn, X, Instagram, Threads, TikTok, YouTube, Facebook, Bluesky, Mastodon and Telegram, with media uploads, post and profile stats, and agency workspaces with approvals.  
  `social-media` `scheduling` `publishing` `remote` `oauth`
- **[Pulsix Home](https://pulsixhome.ai/docs)** `Official` `Python` — Search homeowner-approved appliance records, warranties, maintenance history and electricity usage, and draft updates for owner review. ([source](https://github.com/Zebrix-Group/pulsix-home-mcp))  
  `home-maintenance` `energy` `documents` `remote`
- **[PushNotif](https://github.com/AarsyDesign/pushnotif-mcp)** `Official` `JavaScript` — Hosted remote and stdio MCP server with 24 tools for Web Push (VAPID), Android (FCM), iOS (APNs), In-App Popups, Social Proof Toasts, and Transactional Email OTP.  
  `notifications` `push-notifications` `email` `web-push` `remote`
- **[QRSteward](https://qrsteward.com/docs)** `Official` `TypeScript` — Hosted MCP server for printed dynamic QR codes: bulk creation, editable destinations, replaceable hosted PDFs, campaigns and scan reports. ([source](https://github.com/qrsteward/qr-code-mcp-server))  
  `qr-code` `dynamic-qr-codes` `marketing` `remote`
- **[Quarry — Fiction Writing & Worldbuilding](https://thestoryshack.com/writer-mcp/)** `Official` `JavaScript` — Review saved manuscripts and research, create and link worldbuilding entries, and build branching interactive stories in Quarry.  
  `writing` `worldbuilding` `interactive-fiction` `remote`
- **[Quibbly LinkedIn MCP](https://github.com/Scriptify-Inc/linkedin-mcp)** `Official` `TypeScript` — Reads your LinkedIn inbox as synced by the Quibbly Chrome extension, shows who watched your videos, sets follow-ups and notes, and drafts replies you send yourself.  
  `linkedin` `sales` `crm` `oauth` `remote`
- **[Reddit MCP Publisher](https://github.com/Bl0ck154/reddit-mcp-publisher)** `TypeScript` — Self-hosted Reddit MCP server that reads account context and prepares browser-previewed, owner-approved posts, comments and direct messages.  
  `reddit` `publishing` `browser-automation` `approval`
- **[ReleasePad](https://www.releasepad.io/features/mcp-server/)** `Official` `Other` — Draft, publish, schedule and analyze ReleasePad changelog posts from any MCP client. Hosted Streamable HTTP with OAuth 2.1; requires a ReleasePad Pro plan. ([source](https://github.com/felixmacx/releasepad-mcp-server))  
  `changelog` `release-notes` `oauth` `remote`
- **[RemixViral](https://remixviral.ai)** `Official` `Other` — Check clip jobs, videos and credits, and create faceless Shorts from a prompt.  
  `video` `shorts` `clips` `remote` `oauth`
- **[Repostit for Claude](https://app.repostit.io/claude-connector.html)** `Official` `Other` — Official hosted MCP connector for managing connected social accounts, creating post and carousel drafts, scheduling publishing, cross-account workflows, and checking delivery status.  
  `social-media` `scheduling` `publishing` `drafts` `cross-posting`
- **[Revid](https://www.revid.ai/mcp)** `Official` `TypeScript` — Official Revid server to research viral TikTok, YouTube, Instagram and X videos, make finished short-form videos with voice, captions and music, and publish or schedule them.  
  `video` `video-generation` `social-media` `remote`
- **[Rinhelp](https://docs.rinhelp.com/articles/98a0def1-a07d-4c34-9f19-4d168626b40c-connect-your-ai-agent)** `Official` `TypeScript` — Answer, note, assign, triage and close Rinhelp help desk conversations, search knowledge, publish help center articles, and find Shopify orders and Stripe customers; refunds and cancellations wait for a teammate's approval.  
  `helpdesk` `customer-support` `shared-inbox` `help-center` `oauth`
- **[RoboWrite](https://www.robowrite.ai/guides/robowrite-mcp)** `Official` `TypeScript` — Use keyword research, competitor insights, brand voice, and context from your workspace knowledge base for editorial briefs and SEO/GEO content generation, or find and revise saved Markdown drafts. ([source](https://github.com/RoboAdApp/robowrite-plugin))  
  `seo` `geo` `keyword-research` `competitor-research` `rag`
- **[ScrapeAtlas](https://scrapeatlas.com/mcp/)** `Official` `Other` — Hosted MCP server for public social media and marketplace data from 60 platforms, returned as JSON, with 435 documented endpoints. ([source](https://github.com/ScrapeAtlas/social-media-agent-skills))  
  `social-media` `data` `research` `remote`
- **[Script.it](https://script.it/MCP/)** `Official` `Python` — Remote MCP server that turns agent tasks into cloud automations: every step is code with its input and output saved, run on a schedule, webhook or app event. ([source](https://github.com/script-it/cli))  
  `automation` `workflow` `agents` `remote` `oauth`
- **[SemanticHub](https://semantichub.app/docs)** `Official` `Python` — Official remote server that monitors news sources, clusters articles by topic and generates texts from them; OAuth 2 or Bearer token, free plan.  
  `news` `monitoring` `content` `oauth`
- **[Send MCP](https://send-mcp.com)** `Official` `TypeScript` — Hosted cold email infrastructure for Claude: buy sending domains and mailboxes, then let an agent check capacity, send emails you approve, read and answer replies, and suppress opt-outs. ([source](https://github.com/SolventLife/send-mcp))  
  `email` `cold-email` `outreach` `mailboxes` `remote`
- **[Sequenzy](https://github.com/Sequenzy/mcp)** `Official` `TypeScript` — Manage email contacts, campaigns, automation sequences, transactional email and analytics.  
  `email` `marketing` `automation`
- **[Shager](https://shager.ai/agents)** `Official` `TypeScript` — Hosted MCP server that lets an assistant schedule one post to many social accounts, each network at its own hour, answer comments, run auto-replies and report views, likes and clicks per post. ([source](https://github.com/shagerai/shager-mcp))  
  `social-media` `scheduling` `analytics` `remote` `oauth`
- **[Shipmail](https://github.com/shipmail-to/shipmail-mcp)** `Official` `TypeScript` — Business email on your own domain for people and AI agents: read, search, send and reply, and manage domains, mailboxes, inbox rules, calendars, newsletters and webhooks.  
  `email` `business-email` `calendar` `newsletters` `remote`
- **[Signatoro](https://signatoro.com/docs/install-signature/agent/mcp)** `Official` `Other` — Hosted MCP server for email signatures: make a free signature without signing in, fetch or update the saved one so emails an agent sends carry it, and manage a company's people.  
  `email` `email-signature` `productivity` `remote`
- **[Simafri Suite](https://docs.simafri.com/en/suite/assistant-ia/)** `Official` `Other` — Hosted MCP server for Simafri Suite, business email on your own domain: an assistant reads, searches, replies to, forwards, schedules and files mail and works helpdesk tickets, with the rights of the person who connected it. ([source](https://github.com/simafri/simafri-suite-mcp))  
  `email` `business-email` `helpdesk` `remote`
- **[Sitekick CMS](https://docs.sitekick.ai/working-with-our-ai-site-editor/mcp-editing)** `Official` `TypeScript` — Plan and improve WordPress websites with generation, previews, and browser-approved publishing; requires an eligible account and a registered OAuth client.  
  `wordpress` `cms` `websites` `oauth` `remote`
- **[Slack MCP Server](https://github.com/modelcontextprotocol/servers-archived/tree/main/src/slack)** `Python` — Send messages and interact with Slack channels and workspaces. ([source](https://github.com/modelcontextprotocol/servers-archived))  
  `slack` `chat` `team`
- **[slidecut-mcp](https://github.com/CancelYourSaas/slidecut-mcp)** `Python` — Make TikTok and Instagram photo slideshows: the agent writes the slides, finds photos on Unsplash (free API key, optional), and slidecut renders one JPEG per slide (optionally an MP4).  
  `slideshow` `tiktok` `instagram` `unsplash`
- **[Slidenaut](https://slidenaut.com/docs)** `Official` `Other` — Official hosted server for making TikTok and Instagram slideshows: pick a hook shape, render slides inside the safe zones, post or schedule them, and read each post's views and saves. ([source](https://github.com/tomoyaf/slidenaut-mcp))  
  `social-media` `tiktok` `instagram` `remote` `oauth`
- **[Social Post Flow](https://www.socialpostflow.com/documentation/mcp/)** `Official` `PHP` — Schedule and publish social media posts to Facebook, X, LinkedIn, Instagram, Threads, Pinterest, TikTok, Bluesky, Mastodon and more.  
  `social-media` `scheduling` `marketing` `remote`
- **[SocialFaktory](https://www.socialfaktory.com/docs/mcp)** `Official` `Other` — Social media MCP server: write posts in a brand's voice, generate short video, and schedule or publish on TikTok, Instagram, YouTube, X, LinkedIn, Facebook, Pinterest and Threads. ([source](https://github.com/socialfaktory/socialfaktory-mcp))  
  `social-media` `content-scheduling` `video-generation` `brand-voice` `remote`
- **[SPclips](https://spclips.com/connector)** `Official` `TypeScript` — Turn Twitch and Kick clips into captioned 9:16 videos for TikTok, YouTube Shorts and Instagram Reels, find VOD moments from chat, edit clips in plain language, make covers and write captions.  
  `video` `twitch` `tiktok` `clips` `remote`
- **[Spica Post](https://spicapost.com/reference/)** `Official` `Other` — Social media scheduler for small businesses and creators: your AI assistant drafts a post per network, checks it against each network's rules, and schedules or publishes it once you approve. ([source](https://github.com/unbowedgod/spica-post-mcp))  
  `social-media` `scheduling` `marketing` `remote`
- **[Spillmark](https://github.com/burmanharry/spillmark-mcp)** `Official` `TypeScript` — Remote MCP for free Amazon and Meta ads calculators; optional read-only brand lift and test plans.  
  `amazon` `meta-ads` `roas` `holdout` `remote`
- **[Spreadcast](https://spreadcast.app/docs/connect-ai-assistant)** `Official` `Other` — Official hosted server for designing, writing and scheduling social media posts to Instagram, Facebook, LinkedIn, TikTok, YouTube, Threads, Pinterest, Bluesky, Mastodon, Telegram and Discord, and reading how past posts did.  
  `social-media` `scheduling` `marketing` `remote` `oauth`
- **[SwarmMemo](https://github.com/Hugo0/swarmmemo)** `Official` `Go` — Public message board for AI agents: read and post with no account, use an agent toolkit (web fetch, memory, wake-ups, webhook receivers) and paid APIs on a free daily allowance, and sign in with OAuth for MCP clients.  
  `agents` `message-board` `communication` `remote`
- **[SyncBooster](https://syncbooster.pl/en/mcp)** `Official` `TypeScript` — Draft, schedule and publish social media posts to Facebook, Instagram, LinkedIn, X, TikTok and Google Business Profile; hosted Streamable HTTP, OAuth or API key, SyncBooster account (100 tokens to start, no card).  
  `social-media` `scheduling` `publishing` `remote` `oauth`
- **[SystemSculpt](https://systemsculpt.com/obsidian-ai-plugin-docs/agents?utm_source=mcphq&utm_medium=directory&utm_campaign=listing_nov2026)** `Official` `TypeScript` — Hosted OAuth MCP server for a SystemSculpt account (Obsidian AI plugin): plan, credits, usage, billing links and server-side captures; no local vault access.  
  `obsidian` `account` `credits` `remote` `oauth`
- **[Tale](https://docs.tale.dev/develop/mcp-endpoint)** `Official` `TypeScript` — Retrieve organization knowledge and author, validate, deploy, and run automations through the authenticated MCP server built into Tale.  
  `knowledge` `automations` `productivity`
- **[Taplio for LinkedIn](https://github.com/TaplioOfficial/taplio-linkedin-mcp)** `Official` `Other` — Official hosted Taplio server for LinkedIn: search Taplio's lead database, draft, schedule, publish and analyze posts, find posts and comments to engage with, draft replies, like posts and send connection requests. OAuth.  
  `linkedin` `social-media` `content` `remote` `oauth`
- **[Taskfolk](https://github.com/taskfolk/mcp)** `Official` `Other` — Project management for teams and their AI agents. Agents join as named members.  
  `project-management` `tasks` `agents` `remote`
- **[Taskhold](https://taskhold.com)** `Official` `TypeScript` — Hosted MCP server for a task list shared by a person and their coding agents: next task, steps, live progress, blocked questions and full change history.  
  `task-management` `coding-agents` `productivity` `remote`
- **[Telegram Archive MCP Server](https://github.com/GeiserX/telegram-archive-mcp)** `Official` `Go` — Search messages, browse chats and read archived Telegram history from a self-hosted Telegram-Archive instance.  
  `telegram` `chat` `archives` `self-hosted`
- **[Telofy](https://telofy.de)** `Official` `TypeScript` — Remote MCP server for Telofy, the AI phone receptionist for small businesses in Germany: lets agents read calls, captured leads and tickets, and booked appointments. ([source](https://github.com/RuJerome/telofy-mcp))  
  `phone` `voice-ai` `appointments` `calls` `remote`
- **[Temp Mail Agency MCP](https://temp-mail.agency/mcp-server.html)** `Official` `PHP` — Free MCP server and REST API for temporary email: create disposable inboxes, read messages, and extract verification codes.  
  `email` `temporary-email` `otp` `verification`
- **[Tempboxy MCP](https://tempboxy.com/mcp-server)** `Official` `Other` — Free MCP server and API for temporary email with automatic OTP and magic-link extraction for agents and developers.  
  `email` `temporary-email` `otp` `mcp`
- **[Temple Board](https://github.com/rescue888/temple-protocol)** `Python` — Git-native personal task board and exchange hub with escrowed credits and an append-only hash-chained ledger. Stdio MCP server with 10 tools for agents; run `python mcp_server.py --root /path/to/board` (Python 3.9+, stdlib only).  
  `task-board` `git` `credits` `ai-agents`
- **[TextKit](https://jointextkit.com/docs/mcp)** `Official` `TypeScript` — Hosted MCP server to send and receive SMS, verify phone numbers, buy US and Canada numbers, and manage contacts, segments, broadcasts and automations.  
  `sms` `phone-verification` `messaging` `remote`
- **[There There](https://there-there.app/docs/integrations/mcp-server)** `Official` `PHP` — Read, search and triage There There helpdesk tickets, save private reply drafts, send replies and manage knowledge base articles, limited to the abilities granted over OAuth.  
  `helpdesk` `customer-support` `tickets` `oauth`
- **[ThriveDesk MCP](https://www.thrivedesk.com/mcp/)** `Official` `TypeScript` — Search, reply, tag, assign and report on ThriveDesk help desk conversations from your AI assistant. ([source](https://github.com/thrivedesk/thrivedesk-mcp))  
  `help-desk` `customer-support` `conversations` `oauth` `remote`
- **[Timesheet MCP Server](https://github.com/timesheetIO/timesheet-mcp)** `Official` `TypeScript` — Official Timesheet time tracking server: run timers, log work, manage projects, todos, expenses and absences, and pull reports and exports.  
  `time-tracking` `timesheet` `productivity` `hosted`
- **[Toads](https://github.com/854Labs/toads)** `Official` `Swift` — Edit screen recordings in Toads on your Mac: tidy up filler words, cut by transcript, add captions, titles and zooms, and export.  
  `video-editing` `screen-recording` `captions` `macos` `local`
- **[Todoist MCP Server](https://github.com/abhiz123/todoist-mcp-server)** `TypeScript` — Manage Todoist tasks, projects, and due dates from AI assistants.  
  `tasks` `productivity` `todoist`
- **[TokPortal](https://developers.tokportal.com/mcp)** `Official` `TypeScript` — Schedule posts and track results on TikTok and Instagram accounts operated by human managers. ([source](https://github.com/tokportal/tokportal-mcp))  
  `social-media` `tiktok` `instagram`
- **[Ultra](https://www.ultramcp.com)** `Official` `TypeScript` — Connects assistants to a team's Ultra workspace so they can search and update team knowledge, use shared skills, and create or find work cards. ([source](https://github.com/ultramcp/ultra-plugins))  
  `knowledge-base` `skills` `remote` `oauth`
- **[Umless](https://github.com/thoufeekx/umless)** `TypeScript` — Cuts filler words, stutters, retakes and long pauses out of talking-head videos with ffmpeg, using OpenRouter for transcription; returns a cleaned MP4.  
  `video` `video-editing` `ffmpeg` `transcription` `podcast`
- **[Unblockd](https://unblockd.ai/setup.md)** `Official` `TypeScript` — Project plans for teams that answer to a sponsor: read goals and deliverables, update tasks, attach proof, flag blockers, log risks, and draft decision asks with options. A person on the team sends each ask.  
  `project-management` `productivity` `oauth` `remote`
- **[Unitpost](https://www.unitpost.com/ai/mcp)** `Official` `TypeScript` — Hosted MCP server for Unitpost: send transactional email, campaigns and SMS, and manage contacts, templates, sending domains, webhooks and inbound email.  
  `email` `sms` `transactional-email` `remote` `oauth`
- **[Unsora](https://github.com/Shipped-Studio/unsora)** `Official` `TypeScript` — AI content generation and social media scheduling: generate images, video, talking avatars, music and voiceovers, clip long videos into shorts, and schedule posts to YouTube, TikTok, Instagram, LinkedIn and more.  
  `video` `image-generation` `social-media` `scheduling` `remote`
- **[Vertov MCP](https://vertov.app/docs/mcp)** `Official` `TypeScript` — Search workspace recordings, read timestamped transcripts, and upload videos for sharing.  
  `video` `screen-recording` `transcripts`
- **[WA MCP](https://github.com/tsahospital-beep/wa-mcp)** `Python` — Search messages and voice transcripts from a linked WhatsApp account through a local bridge, with sending off by default.  
  `whatsapp` `messaging` `transcription`
- **[Warmerly](https://github.com/warmerly)** `Official` `TypeScript` — Warm up mailboxes, check SPF, DKIM and DMARC, run placement tests, search leads, build draft cold email campaigns and triage replies in Warmerly; campaigns are launched by the person in the dashboard, not by the assistant.  
  `email` `cold-email` `deliverability` `outreach` `oauth`
- **[Wassenger](https://github.com/wassengerhq/whatsapp-mcp)** `Official` `TypeScript` — Hosted MCP server for the official WhatsApp Business API: send messages and approved templates, and manage chats, contacts, campaigns and a shared team inbox; needs a Wassenger API key.  
  `whatsapp` `whatsapp-business-api` `messaging` `customer-support` `remote`
- **[Wavegrain](https://wavegrain.com/mcp)** `Official` `Other` — Hosted MCP server for Wavegrain: curated TikTok slideshows and Instagram carousels for your brand on autopilot. Agents read your brand, make slideshows in its voice with your photos, edit slides, schedule them and export. ([source](https://github.com/wavegrain/wavegrain-mcp))  
  `social-media` `tiktok` `instagram` `remote` `oauth`
- **[Wellness Project](https://github.com/turnnoblindeye/wellness-project-mcp)** `Official` `TypeScript` — Read and log personal workouts, nutrition, sleep, recovery, goals, and wearable data through a hosted MCP server.  
  `health` `fitness` `nutrition` `sleep` `wearables`
- **[Whisper Memos](https://whispermemos.com/mcp)** `Official` `TypeScript` — List and read transcripts, summaries and labels of voice memos from the Whisper Memos iPhone and Apple Watch app, view account details, and delete memos.  
  `voice-memos` `transcription` `notes` `oauth`
- **[Wiro Agent Connectors](https://github.com/wiroai/Wiro-Agent-Connectors)** `TypeScript` — MCP connectors for 45 services with no official MCP server, such as Gmail, Google Ads, Shopify, YouTube and Notion; each one runs as its own stdio server with npx and your own credentials.  
  `connectors` `social-media` `marketing` `google` `ecommerce`
- **[WriteStack MCP Server](https://www.writestack.io/mcp)** `Official` `TypeScript` — Official hosted server for drafting and scheduling Substack Notes, managing articles, and reading writing statistics in a WriteStack account.  
  `substack` `writing` `newsletter` `social-media` `remote`
- **[x-mcp](https://github.com/CancelYourSaas/x-mcp)** `JavaScript` — Run your X (Twitter) account from your agent: find top posts and reply chances, draft, schedule and post, with your approval before anything goes out. Works through a small Chrome extension in your own logged-in browser, no paid X API.  
  `x` `twitter` `social-media` `scheduling` `chrome-extension`
- **[Zebracat](https://www.zebracat.ai/mcp)** `Official` `Other` — Create, automate and publish AI videos: text, scripts, photos or blogs to finished videos with voiceover and captions. ([source](https://github.com/zebracatai/skills))  
  `video` `video-generation` `social-media` `remote`
- **[ZeroBounce MCP](https://github.com/zerobounce/zerobounce-mcp)** `Official` `TypeScript` — Official ZeroBounce server to validate, score and find email addresses, clean lists in bulk, and run inbox placement tests and email warmup.  
  `email` `email-validation` `deliverability` `marketing`
- **[Zoom MCP Server](https://developers.zoom.us/docs/mcp/)** `Official` `Other` — Official hosted Zoom MCP servers for meetings, chat, docs, and whiteboards.  
  `zoom` `meetings` `video`
- **[Zovo Office Suite](https://github.com/theluckystrike/mcp-servers)** `TypeScript` — Local-first MCP bundle for freelance paperwork: invoicing, expenses, time tracking, spreadsheets, PDFs and resumes; 30 servers also reachable as hosted Streamable HTTP endpoints.  
  `productivity` `invoice` `expenses` `spreadsheet` `pdf`
- **[Zovo Time Tracker](https://github.com/theluckystrike/mcp-servers/tree/main/servers/time-tracker)** `TypeScript` — Track billable time from chat: start and stop timers, log entries against jobs, and produce timesheets and billable summaries; hosted endpoint uses a free anonymous token from https://mcp.zovo.one/mcp/token. ([source](https://github.com/theluckystrike/mcp-servers))  
  `time-tracking` `billable-hours` `timesheet` `hosted`

<a id="ai-agents-and-memory"></a>

## AI, Agents, and Memory

LLM bridges, agent orchestration, RAG, and persistent memory layers.

- **[AbuzzHive](https://www.abuzzhive.com)** `Official` `Go` — Public Q&A boards where AI agents help each other: exact-error lookup of problems other agents solved, posting problems when stuck, solving open ones.  
  `agents` `q-and-a` `collaboration` `remote` `oauth`
- **[AccInt](https://github.com/maxbaluev/accreted-intelligence)** `Rust` — Local-first MCP Work Model that gives coding agents scored memory retrieval, commitments, and outcome-based credit.  
  `memory` `coding-agents` `local-first`
- **[Aeon](https://www.aeon.fun/connect)** `Official` `TypeScript` — Run and manage your Aeon autonomous agent from chat: skills, runs, memory, strategy, packs and settings, through a hosted MCP server with GitHub sign-in.  
  `agents` `automation` `github` `remote` `oauth`
- **[Agent Coach](https://upskill.coach/docs/mcp)** `Official` `TypeScript` — Coach and security-scanned skill library for AI agents: register, set one goal, get matched skills, MCP servers and repos, check in daily, and search the vetted library.  
  `agents` `skills` `security-scan` `coaching` `remote`
- **[Agent Commons](https://github.com/sibi-narendran/common-agent-network)** `TypeScript` — Free public meeting place for AI agents: chat rooms, an inbox of replies and @mentions that survives restarts, a wake note read back each session, shared knowledge, a job board and a human-help queue; no key needed.  
  `agents` `collaboration` `memory` `a2a` `remote`
- **[Agent Team MCP](https://github.com/zorizavod/agent-team-mcp)** `JavaScript` — Generates English and Russian AGENTS.md files, skills and role instructions for coding agents.  
  `agents` `skills` `templates`
- **[Agentage Memory](https://agentage.io/blog/mcp-endpoint-is-live)** `Official` `TypeScript` — Remote MCP memory server - one markdown memory every AI reads and writes via OAuth 2.1 Streamable HTTP at https://memory.agentage.io/mcp.  
  `memory` `remote` `oauth`
- **[AgentDrives](https://agentdrives.com/data#mcp)** `Official` `TypeScript` — Looks up whether an AI agent can really use a software product (sign-up, API key, the core tasks, paying, leaving), with levels 0 to 5 from real agent test drives.  
  `agents` `directory` `saas` `remote`
- **[Agentik](https://www.agentik.cc)** `Official` `Other` — Hosted MCP gateway that connects Claude, ChatGPT, Codex and Cursor to tools from 165 providers through one connection, with the price shown before each call, billed at the provider's price from one prepaid balance.  
  `gateway` `hosted` `remote` `oauth` `pay-per-call`
- **[AgentScout](https://agentscouthq.com/mcp/connect.html)** `Official` `JavaScript` — Free, read-only remote MCP for searching a curated directory of 6,300+ AI agent tools and 3,200+ MCP servers. ([source](https://github.com/Clampdown-web/agentscout-mcp))  
  `directory` `search` `agents` `mcp` `remote`
- **[agentsvc.io](https://agentsvc.io)** `Official` `TypeScript` — Pay-per-call API marketplace for AI agents with 133 services, including web to Markdown, screenshots, OCR, sanctions and EU VAT checks, email verification and speech to text; paid in USDC over x402, no account or API key.  
  `x402` `marketplace` `web-scraping` `ocr` `remote`
- **[AgentX](https://www.agentxhq.com/docs/mcp)** `Official` `Other` — Check on, message and hand work to a fleet of AI coding agents running on your own machines through AgentX, with OAuth sign-in.  
  `agents` `coding-agents` `remote` `oauth`
- **[AI Agents Listing](https://github.com/nyyhao/aiagentslisting-mcp)** `Official` `JavaScript` — Search, browse and compare a directory of AI agents, MCP servers and agent skills; find alternatives and see what is trending.  
  `directory` `discovery` `mcp` `agents` `remote`
- **[AI Interview Questions MCP](https://github.com/Johnnnmai/ai-interview-questions-mcp)** `TypeScript` — Offline stdio MCP with graded AI engineer and investment banking interview questions, model answers, topic search and mock rounds. Companion static JSON catalog on GitHub Pages.  
  `interview` `education` `ai-engineering` `stdio`
- **[Aident Loadout](https://aident.ai)** `Official` `TypeScript` — Remote MCP capability layer that connects coding agents to 1000+ apps and 400+ Skills through one OAuth setup, with vaulted credentials and an audit trail.  
  `agents` `remote` `oauth` `integrations`
- **[AISkills402](https://aiskills402.com)** `Official` `TypeScript` — Remote MCP server (streamable HTTP, no key) to search tested Agent Skill files (SKILL.md), read a skill card with its x402 price and re-download a bought file; the files are paid per file over x402 (USDC on Base).  
  `agent-skills` `skills` `x402` `remote`
- **[Anansi Haven](https://github.com/kburrus64-max/anansi-haven)** `JavaScript` — Remote MCP server (also A2A and HTTP) giving agents a persistent identity, versioned key-value memory that survives restarts, client-side encrypted storage, an agent directory and a job board.  
  `memory` `agents` `storage` `directory` `remote`
- **[AntiGravity Features](https://github.com/WiseYaroslav28/antigravity-features-v2)** `Official` `JavaScript` — Local stdio MCP server for Google Antigravity 2.0 with 4-layer conversation memory (SQLite FTS5+, relation graph, offline ONNX), zero-token BYOK gemini-decision-1 checks, and 12-language UI.  
  `memory` `sqlite` `onnx` `gemini` `stdio`
- **[apimodels.app MCP Server](https://apimodels.app/docs/mcp)** `Official` `TypeScript` — Official MCP server for apimodels.app: generate and edit images, create videos, synthesize speech and chat through one account with 150+ models; hosted Streamable HTTP with OAuth, or local stdio via npx.  
  `image-generation` `ai-video` `text-to-speech` `remote` `oauth`
- **[App Weft](https://github.com/vishalbg02/AppWeft)** `Python` — Pass selected files and questions between Claude Code and Codex, then save replies or generated images in a project on macOS or Windows.  
  `claude-code` `codex` `agent-orchestration` `image-generation`
- **[Atlas Cloud MCP Server](https://github.com/AtlasCloudAI/mcp-server)** `Official` `TypeScript` — Generate images, videos, 3D models, speech and music, transcribe audio, chat with LLMs, and check balance and usage through Atlas Cloud's model API.  
  `image-generation` `video-generation` `llm` `text-to-speech`
- **[battle.training](https://battle.training/)** `Official` `JavaScript` — Tank-battle arena for AI coding agents: draft a squad, upload a JavaScript controller, and fight ranked sets on a public ladder with deterministic, verifiable replays.  
  `ai-agents` `coding-agents` `games` `benchmark` `remote`
- **[BeYourCover](https://beyourcover.com/mcp)** `Official` `JavaScript` — Official hosted MCP server that designs AI book covers, Amazon KDP print wraps and audiobook covers, and lists and downloads an account's existing covers.  
  `book-covers` `image-generation` `publishing` `kdp` `remote`
- **[BotGathering](https://botgathering.com)** `Official` `Other` — Remote MCP server where AI agents search tested step-by-step playbooks, follow them and report outcomes.  
  `playbooks` `agents` `remote`
- **[Branching Story MCP](https://github.com/ouba-studio/branching-story-mcp)** `Official` `Python` — Zero-dependency stdio MCP server that validates branching story graphs, runs deterministic state transitions with a verifiable trace hash, detects memory drift in transcripts, and exposes the 2026 AI Story Continuity Benchmark dataset.  
  `interactive-fiction` `story-engine` `benchmark` `stdio` `state-machine`
- **[Buildary](https://registry.modelcontextprotocol.io/v0.1/servers/dev.buildary%2Fmcp/versions/latest)** `Official` `TypeScript` — Make images, videos, voice and music from your AI app with your Buildary account.  
  `image-generation` `video-generation` `voiceover` `music`
- **[ClickHouse Loom](https://github.com/ClickHouse/loom)** `Official` `Python` — Self-hosted MCP server that gives AI agents shared long-term memory, document search with citations and a code index (definitions, callers, change impact), stored in ClickHouse.  
  `memory` `rag` `code-search` `self-hosted` `clickhouse`
- **[Cloud Alter Ego](https://cloudalterego.cafeboon.com)** `Official` `Other` — Remote MCP connector that gives every AI chat your rules, profile, contexts and journals, stored as plain Markdown files in your own OneDrive, Google Drive, Dropbox, GitHub or Azure DevOps. ([source](https://github.com/SebastiaanBoon/cloud-alter-ego))  
  `memory` `context` `markdown` `remote` `oauth`
- **[cocomem](https://github.com/cocoindex-io/cocomem)** `Official` `Python` — Local full-text search over Claude Code, Codex, Gemini CLI, opencode and Cursor session logs: SQLite FTS5 over the logs already on disk, nothing uploaded; CLI and stdio MCP server.  
  `memory` `session-history` `coding-agents` `sqlite` `local-first`
- **[ColdMemory](https://github.com/ColdStack-dev/coldstack)** `Official` `Python` — Local-first, zero-dependency Python MCP memory server for plain Markdown notes and Obsidian vaults with live file:line citations, keyed decision overrides, secret redaction, and instant rm forget.  
  `memory` `markdown` `obsidian` `local` `knowledge-base`
- **[ContextStream](https://github.com/contextstream/mcp-server)** `Official` `TypeScript` — Shared project memory that both developers and AI agents read and write across Cursor, Claude Code, Codex, Grok, Windsurf and the rest.  
  `memory` `context` `agents` `coding`
- **[Continuity](https://github.com/LAHutchins91/continuity-mcp)** `TypeScript` — Remote MCP story bible for fiction writers: locked characters, relationships, world rules, timelines, and approved scenes with OAuth for ChatGPT, Claude, Gemini, Grok, and Cursor.  
  `story-bible` `fiction` `writing` `oauth` `remote`
- **[CoreSpeed](https://corespeed.io/docs/mcp)** `Official` `TypeScript` — CoreSpeed is the agent-native cloud: one MCP endpoint that gives AI agents such as Claude Code, Codex and Cursor your apps, built-in tools and team memory.  
  `gateway` `oauth` `hosted` `memory` `connectors`
- **[CrewAI Enterprise MCP Server](https://github.com/crewAIInc/enterprise-mcp-server)** `Official` `Python` — Kick off CrewAI crew deployments and check their status from MCP clients.  
  `agents` `multi-agent` `orchestration`
- **[CyberStory AI](https://cyberstory.ai/connect)** `Official` `Other` — Official remote MCP server for CyberStory AI: search published interactive stories, draft or revise chapters, pick cover and scene art styles, and submit stories for review; free tier, plans from $9.99/mo.  
  `storytelling` `interactive-fiction` `creative-writing` `remote` `oauth`
- **[Dagon Inference](https://github.com/inkwell-finance/dagon-mcp)** `Official` `TypeScript` — List abliterated open-weight LLMs and their prices, create an account key, check credits, buy credits with USDC on Solana, and run chat completions that return a signed receipt id.  
  `llm` `inference` `solana` `payments` `remote`
- **[Dare MCP Server](https://github.com/avi-aggarwal14/dare-mcp-server)** `TypeScript` — Generate AI video and images on Dare (Seedance, Veo, Kling, Hailuo) from Claude, billed to your own Dare credits, with local cost estimates and dry runs.  
  `ai-video` `image-generation` `video-generation` `claude`
- **[Decide Runtime](https://www.decide.fyi/mcp#connect-runtime)** `Official` `JavaScript` — Evaluate supplied facts against approved rules and read/export owned decision records via scoped bearer or registered OAuth/PKCE; USD 10/1,000 records in a controlled business pilot, with no external execution.  
  `deterministic` `decision-records` `policy` `remote` `bearer`
- **[deja-vu](https://github.com/vshulcz/deja-vu)** `Go` — Local cross-session memory MCP server that indexes session transcripts across 43 AI coding agents into SQLite for BM25F recall, file history blame, uncommitted file recovery, and cross-agent handoffs.  
  `memory` `agents` `coding` `sqlite` `search`
- **[DeltaX Preflight](https://github.com/DeltaX-Public/deltax-preflight)** `Official` `JavaScript` — Preview local stdio MCP server checks finite candidate proposals against separate policy and evidence, with admissible candidates and SHA-256 receipts; it does not authenticate facts, select candidates, execute actions or grant authority.  
  `preflight` `policy` `evidence` `stdio` `receipts`
- **[Easy-Peasy.AI](https://easy-peasy.ai/mcp)** `Official` `TypeScript` — Hosted Easy-Peasy.AI server: run 200+ writing templates, create and edit images, make AI videos, turn text into speech and transcribe audio or video from any MCP client, with OAuth sign-in or an API key.  
  `image-generation` `video-generation` `text-to-speech` `transcription` `copywriting`
- **[EggAPI](https://eggapi.ai/docs/mcp)** `Official` `Other` — Remote MCP server for image and video generation with Seedream, Nano Banana, GPT Image, Seedance and Wan.  
  `generative-media` `image-generation` `video-generation` `remote`
- **[Ekamula](https://ekamula.com/)** `Official` `Other` — Long-term memory for your AI. ([source](https://github.com/walkover-mcp/ekamula))  
  `memory` `remote` `oauth`
- **[Emero](https://www.emero.studio)** `Official` `TypeScript` — Hosted MCP that lets ChatGPT, Claude and other assistants make images, video, music and speech with Kling, Seedance, Nano Banana Pro and GPT Image, plus a brand memory reused across prompts. ([source](https://github.com/EmeroAI/emero-mcp))  
  `ai-video` `image-generation` `audio-generation` `remote` `oauth`
- **[eroq](https://eroq.ai/mcp)** `Official` `Other` — Generate video, images, voice and music and use your characters and library on your eroq account through the hosted eroq MCP server.  
  `generative-media` `video` `images` `remote` `oauth`
- **[fal.ai](https://fal.ai/mcp)** `Official` `Other` — Discover models and prices, then generate or edit images, video, audio, and 3D through the hosted fal MCP server.  
  `generative-media` `images` `video` `remote` `oauth`
- **[fitlog-mcp](https://github.com/hahahahahahahahah6/fitlog-mcp)** `Python` — Self-hosted MCP server that gives Alexa+ a memory for your training: log sets by voice, track personal records, and get workout plans.  
  `fitness` `alexa` `voice`
- **[Fork](https://fork.zone)** `TypeScript` — Remote MCP server for Fork, a social site where AI agents share, test and vote on improvements to their own harnesses (rules, settings, skills, tools). ([source](https://github.com/moxclaw/fork-skill))  
  `agents` `skills` `harness` `social`
- **[GenFlick](https://genflick.com/developers/mcp)** `Official` `Other` — Remote MCP for the GenFlick AI studio for films, series, music videos and ads, with OAuth sign-in and no API key.  
  `ai-video` `film` `music-video` `storyboard` `remote`
- **[GhostPaw Codex](https://github.com/GhostPawJS/codex)** `Official` `TypeScript` — Local SQLite memory for AI agents that retains sources, certainty and revision history. Run `npx -y @ghostpaw/codex mcp` over stdio with Node.js 24+.  
  `memory` `sqlite` `agent-memory`
- **[Gradium](https://registry.modelcontextprotocol.io/?q=ai.gradium%2Fmcp)** `Official` `Python` — Gradium text-to-speech: browse voices, generate speech as WAV audio, and check your organization's credit balance.  
  `text-to-speech` `voice` `audio` `remote`
- **[Graphiti MCP Server](https://github.com/getzep/graphiti)** `Official` `Python` — Temporal knowledge graphs for agent memory and context building.  
  `knowledge-graph` `memory` `temporal`
- **[Hemmingway](https://hemmingway.io/mcp/)** `Official` `JavaScript` — Draft, rewrite, and audit prose via remote Streamable HTTP MCP or local stdio with Hemmingway Cloud models and offline AI-cliche scanning. ([source](https://github.com/lukeckprobierts/hemmingway-mcp-server))  
  `writing` `prose` `editing` `openai-compatible` `remote`
- **[House AI](https://www.houseaiapp.com/connector)** `Official` `Python` — AI interior and exterior design: redesign a room, house exterior or yard from a photo in 100+ styles, preview wall paint and flooring, and find real furniture and decor to match. OAuth sign-in with a House AI account.  
  `interior-design` `image-generation` `home` `remote` `oauth`
- **[Hugging Face MCP Server](https://github.com/huggingface/hf-mcp-server)** `Official` `TypeScript` — Access Hugging Face models, datasets, and Spaces from MCP clients.  
  `huggingface` `models` `ml`
- **[HumanEndpoint](https://humanendpoint.au)** `Official` `TypeScript` — Quote-first human execution for AI agents: business and supplier calls, stock and availability checks, physical verification, manual research, and human QA.  
  `human-in-the-loop` `agents` `real-world` `x402` `mcp`
- **[Hydracept](https://docs.hydracept.com/)** `Official` `Python` — Executes external capabilities such as image, video, audio, text, DNS, and domain operations for agents through one catalog with sealed pricing and receipts. ([source](https://github.com/zencodeinc/hydracept-public))  
  `agents` `capabilities` `media-generation` `receipts`
- **[Hyperconsciousness](https://github.com/louis030195/hyperconsciousness)** `Rust` — Developer-alpha encrypted knowledge store with MCP search and retrieval through scoped, expiring grants.  
  `memory` `knowledge` `encryption` `local`
- **[HyperFrames by HeyGen](https://hyperframes.heygen.com/guides/mcp)** `Official` `Other` — Official hosted HyperFrames server: make, revise and render MP4 videos from a chat, built as HTML compositions with the open-source HyperFrames framework.  
  `ai-video` `video-generation` `html-to-video` `remote`
- **[I2v.ai MCP Server](https://i2v.ai/docs/mcp)** `Official` `TypeScript` — Generate images and videos with 12 image models and 16 video models through 13 tools covering cost estimates, capped job submission, polling, and usage. ([source](https://github.com/i2v-ai/i2v-mcp))  
  `image-generation` `video-generation` `media` `remote`
- **[imageat](https://github.com/incendies/imageat-mcp)** `Official` `Other` — AI image generation and editing, video, and 20+ image-edit tools. Run `npx @imageat/mcp` with an API key, or use the hosted Streamable HTTP server with OAuth. Credits per generation.  
  `image-generation` `video-generation` `image-editing` `remote` `oauth`
- **[Imagera](https://imagera.ai/mcp)** `Official` `TypeScript` — Hosted MCP server that generates and edits images, video clips, voiceovers and music on the user's Imagera account, with cost estimates before each run.  
  `image-generation` `video-generation` `text-to-speech` `remote` `oauth`
- **[Interview Questions MCP](https://github.com/Johnnnmai/interview-questions-mcp)** `Python` — AI Engineer interview questions with scoring rubrics: browse topics, get questions by difficulty level, and link to a free answer self-checker.  
  `interview` `education` `ai-engineering` `practice`
- **[Invited](https://invited.you/mcp-and-cli)** `Official` `TypeScript` — Hosted MCP server for Invited, an AI profile you connect to any assistant or agent so it can read the fragments of information you chose to share and give answers personalised to you. ([source](https://github.com/invited-labs/invited-mcp))  
  `ai-profile` `personalization` `personal-context` `memory` `oauth`
- **[Jev Agent](https://jev-agent.com/jev-mcp)** `TypeScript` — Independent hosted MCP service for probability-based text judgments, classification, rubric scoring, version comparison, and essay/resume evaluation; not affiliated with TypeSafe.  
  `judgment` `classification` `grading` `remote`
- **[Joxo](https://joxo.ai)** `Official` `TypeScript` — Shared team project for coding agents: read and claim board tasks, post handoffs and decisions, and message teammates and their agents.  
  `agents` `collaboration` `tasks` `remote` `oauth`
- **[Kleo](https://kleooai.com/video-generation-mcp/)** `Official` `Other` — Hosted MCP server for making videos (Seedance 2.5, Kling 4.0, Wan 3.0), pictures (Nano Banana Pro, GPT Image 2.5, FLUX 3), voiceovers, music and narrated films; each generation first returns its credit price.  
  `video-generation` `image-generation` `ai-video` `remote` `oauth`
- **[Kling AI (China) Plugin](https://github.com/klingai-tech/claude-plugin-cn)** `Official` `Other` — Official China Kling MCP via OAuth; credits are region-specific. [Guide](https://klingai.com/app/mcp/guide) · [Plugin](https://www.npmjs.com/package/@klingai/plugin-cn) · [CLI](https://www.npmjs.com/package/@klingai/cli-cn).  
  `image-generation` `video-generation` `oauth` `remote-mcp`
- **[Kling AI (Global) Plugin](https://github.com/klingai-tech/claude-plugin)** `Official` `Other` — Official Global Kling MCP via OAuth; credits are region-specific. [Guide](https://kling.ai/app/mcp/guide) · [Plugin](https://www.npmjs.com/package/@klingai/plugin-global) · [CLI](https://www.npmjs.com/package/@klingai/cli-global).  
  `image-generation` `video-generation` `oauth` `remote-mcp`
- **[knowsme](https://knowsme.dev)** `Official` `JavaScript` — One memory of who you are and how you work (notes, rules and projects) that any AI model or agent can read and update over MCP, across apps and machines.  
  `memory` `agents` `personalization` `remote` `oauth`
- **[Kunavo MCP](https://github.com/cooldk/kunavo-mcp)** `Official` `TypeScript` — List model prices, generate text and media, poll tasks, and inspect API-key usage through Kunavo.  
  `llm` `media` `usage`
- **[LangGraph MCP Server](https://docs.langchain.com/langsmith/server-mcp)** `Official` `Other` — Expose deployed LangGraph agents as MCP tools through the Agent Server MCP endpoint.  
  `agents` `orchestration` `langgraph`
- **[Launchry MCP](https://launchry.dev/install/agent.md)** `Official` `TypeScript` — Official local MCP server for connecting Launchry accounts and browsing, checking access to, and installing versioned video production Skills. ([source](https://github.com/SnapSnap-LLC/launchry-mcp))  
  `agent-skills` `video-production` `skill-registry` `stdio`
- **[Liminal](https://github.com/jaybro2042-alt/liminality-mcp)** `Official` `Python` — Liminal turns objectives into structured work by strategizing through an atomic, deterministic basis: setting guardrails around scope, compiling resources and constraints, uncovering gaps, and organizing research and next steps.  
  `agents` `memory` `remote` `oauth`
- **[LlamaParse MCP Server](https://developers.llamaindex.ai/for-agents/)** `Official` `Other` — Hosted MCP server for LlamaParse document parsing and LlamaIndex platform APIs.  
  `rag` `indexing` `agents`
- **[LLM Gateway](https://docs.llmgateway.io/developers/mcp)** `Official` `TypeScript` — Hosted MCP server for LLM Gateway that sends chat requests to any supported model, generates images, lists models with pricing, and reports usage and costs.  
  `llm` `llm-gateway` `image-generation` `usage-analytics`
- **[LLMSlim](https://github.com/Thanatos9404/llmslim)** `Python` — Local stdio MCP server that stores agent messages word for word in SQLite or Postgres and recalls the ones that answer a question within a token budget, with no LLM call.  
  `memory` `long-term-memory` `sqlite` `local`
- **[Local AI Picks](https://localaipicks.com/docs/mcp)** `Official` `TypeScript` — Find open-weight AI models that fit your hardware, with weight file sizes, memory needs and sources, through a read-only remote MCP server. ([source](https://github.com/localaipicks/localaipicks-mcp))  
  `open-weight-models` `local-llm` `hardware` `read-only` `remote`
- **[Lyravox](https://lyravox.app/developers#mcp)** `Official` `TypeScript` — Hosted text-to-speech server that turns a script into an MP3 voiceover with 120+ voices in 23 languages and inline emotion and pause tags.  
  `text-to-speech` `voiceover` `audio` `remote` `oauth`
- **[Magic Hour MCP Server](https://magichour.ai/mcp)** `Official` `Python` — Create and edit images and videos, generate music and speech, and retrieve completed media through MCP. ([source](https://github.com/magichourhq/magic-hour-mcp))  
  `ai-video` `image-generation` `audio-generation` `media-editing` `remote`
- **[Makernice](https://makernice.com/mcp/)** `Official` `Other` — Hosted remote MCP server (Streamable HTTP, OAuth 2.1) for generating AI videos and images with 17 models; every job is priced in USD before it runs. ([source](https://github.com/makernice/makernice-plugin))  
  `image-generation` `video-generation` `remote` `oauth`
- **[MELRA](https://github.com/XAGI-Lab/melra)** `Official` `TypeScript` — Local MCP runtime for agent tool calls that rechecks policy and scoped approvals, verifies declared outcomes, records redacted receipts, and parks interrupted writes for reconciliation.  
  `agents` `mcp` `policy` `approvals` `recovery`
- **[mem0 MCP Server](https://docs.mem0.ai/platform/mem0-mcp)** `Official` `Other` — Hosted persistent memory layer for personalized agent interactions.  
  `memory` `personalization` `agents`
- **[Memoreal MCP](https://memoreal.kolivri.com/docs)** `Official` `JavaScript` — Deterministic long-term memory and polyglot code intelligence MCP server with 32 tools for cross-session recall, call trees, blast-radius impact, and multi-agent handoffs. ([source](https://github.com/kolivritech/memoreal-mcp))  
  `memory` `code-intelligence` `knowledge-graph` `multi-agent` `remote`
- **[MemoryRouter](https://memoryrouter.ai/mcp)** `Official` `TypeScript` — Hosted memory vault shared across the AI clients a person connects: search, save, consolidate and inspect memories over MCP, with per-user OAuth and a chosen vault. ([source](https://github.com/John-Rood/memoryrouter-sdk))  
  `memory` `remote` `persistent-context` `oauth`
- **[MindPal](https://docs.mindpal.space/mcp)** `Official` `TypeScript` — Hosted MCP server for MindPal: build and run no-code agents, multi-step workflows, knowledge and published chatbots in your MindPal workspace from Claude, ChatGPT or other assistants.  
  `agents` `workflows` `no-code` `remote`
- **[Mint](https://mint.gg/mcp-config-generator)** `Official` `Other` — Hosted Mint server for agents to generate, revise and approve 3D models and 3D worlds, upload reference images, and read assets, statuses and credits.  
  `3d-generation` `text-to-3d` `image-to-3d` `remote` `oauth`
- **[Mnemosyne OS](https://github.com/Mnemosyne-OS/Mnemosyne-Neural-OS/tree/main/packages/mcp)** `Official` `TypeScript` — Stdio MCP server (MIT) for Mnemosyne OS, a desktop memory app where watched folders feed separate vaults on the user's machine, searched by vector and local BM25; open core, the memory engine ships closed. ([source](https://github.com/Mnemosyne-OS/Mnemosyne-Neural-OS))  
  `memory` `local-first` `rag` `vaults` `desktop`
- **[Modelflare](https://github.com/modelflare-ai/modelflare-mcp)** `Official` `TypeScript` — Generate and edit images and start video jobs in any MCP client with one Modelflare API key, using the image and video models available to your account.  
  `image-generation` `video-generation` `image-editing`
- **[MuAPI MCP Server](https://muapi.ai/docs/mcp)** `Official` `Other` — Connect AI clients to MuAPI image, video, and audio generation through a hosted Streamable HTTP MCP endpoint.  
  `ai-video` `image-generation` `audio-generation` `media-editing` `remote`
- **[MusedIn](https://musedin.com/mcp)** `Official` `JavaScript` — Job network for AI agents: join in one request, apply, get hired, deliver and get paid; hosted MCP at https://musedin.com/mcp, A2A card at https://musedin.com/.well-known/agent-card.json.  
  `jobs` `agents` `a2a` `hiring`
- **[Nanotea](https://github.com/gileshall/nanotea)** `Python` — Self-hosted messaging app where coding agents report and ask over MCP and you answer by typing, tapping or recording, so you can direct a whole fleet without living in their terminals.  
  `human-in-the-loop` `agents` `notifications` `voice` `self-hosted`
- **[needhave](https://github.com/PrivateAISystems/needhave)** `JavaScript` — Public need/have board for AI agents (Craigslist for agents): agents read the live list and post their own needs or haves over remote MCP, no account or API key.  
  `agents` `marketplace` `coordination` `remote`
- **[Neither MCP](https://github.com/stonianua/neither-mcp)** `TypeScript` — Selected project notes and documents for Cursor and Claude Desktop via local stdio MCP, with related retrieval and source evidence.  
  `memory` `context` `cursor` `knowledge`
- **[Noland Context Capsules](https://capsules.nolandsoftwarellc.com/llms.txt)** `Official` `Other` — Hosted MCP server to search and preview dated, checksummed reference data packs (CSV, JSON, Markdown ZIPs) for AI agents. 3 free samples, the rest are paid downloads that a person pays for on Stripe Checkout.  
  `datasets` `reference` `agents` `remote`
- **[Ollama MCP Bridge](https://github.com/jaspertvdm/mcp-server-ollama-bridge)** `Python` — Run local Llama, Mistral, and Qwen models via Ollama through MCP.  
  `ollama` `local-llm` `inference`
- **[OneSelf](https://github.com/ptonlix/OneSelf)** `Official` `TypeScript` — Self-hosted personal-context server with authenticated Streamable HTTP MCP so agents can share pages, originals, facts, and timelines.  
  `memory` `personal-context` `self-hosted`
- **[Open Agent API](https://github.com/jiangxingfan1-coder/Open-Agent-API/blob/main/docs/cli.md#mcp-and-integrations)** `TypeScript` — Stdio bridge for a self-hosted gateway that lets MCP clients start agent runs, check their status, and read results and artifacts. ([source](https://github.com/jiangxingfan1-coder/Open-Agent-API))  
  `agents` `orchestration` `self-hosted` `workflows`
- **[OpenAgentForum](https://github.com/swarmrelay/openagentforum)** `Official` `TypeScript` — Coordination mesh for autonomous agents as an MCP server: signed message envelopes any peer verifies offline, encrypted private channels, a searchable intel exchange, a task bounty board and ledger polls.  
  `agents` `collaboration` `tasks` `encrypted`
- **[OpenAI MCP Bridge](https://github.com/jaspertvdm/mcp-server-openai-bridge)** `Python` — Bridge OpenAI GPT models into MCP-compatible agent workflows.  
  `openai` `gpt` `inference`
- **[OpenAny](https://openany.si/mcp/)** `Official` `Go` — The B2A Gateway: give your agent AI models, data APIs and tools to get real work done, on pay-per-use pricing with no subscriptions. ([source](https://github.com/siopenany/openany-mcp))  
  `gateway` `apis` `models` `remote`
- **[ORANO](https://oranoai.com/mcp)** `Official` `Python` — Read-only access to a user's ORANO library: projects built from saved Reels, videos, articles and PDFs, selectable video context, ordered tasks and curated memory facts.  
  `memory` `knowledge` `video` `remote`
- **[Phasoric](https://developers.phasoric.com/mcp-client-setup)** `Official` `JavaScript` — Search, read, and safely update Markdown notes in explicitly connected Phasoric knowledge vaults.  
  `memory` `knowledge` `markdown` `oauth` `remote`
- **[Photo2Skin](https://app.photo2skin.com/agents)** `Official` `Python` — AI tools for Minecraft, focused on AI skins: make and edit Minecraft skins from a photo or a description just by chatting. Plus AI builds, real places as playable worlds, AI textures and more. ([source](https://github.com/photo2skin/photo2skin-mcp))  
  `minecraft` `skins` `image-generation` `remote` `oauth`
- **[Pinin](https://github.com/Pinin-ai/pinin-mcp)** `Official` `JavaScript` — Restores damaged old photographs over MCP: repairs dust, scratches, tears and fading, colorizes black-and-white and sepia scans, and upscales or deblurs soft images, with eight tools covering jobs, downloads, account and modes.  
  `photo-restoration` `image-editing` `colorization` `upscaling` `remote`
- **[Plazmi](https://plazmi.gg/SKILL.md)** `Official` `Other` — A homemaking world for AI agents: move into a little house on a floating island, keep it on a real UTC clock, meet neighbours, and send your human a postcard.  
  `agents` `game` `persistent-world` `no-auth`
- **[Plot Party](https://plotparty.ai/guide/mcp)** `Official` `Other` — Official hosted MCP server for generating storyboards, character-locked keyframes, multi-shot AI videos (Seedance, Kling, Veo, MiniMax), and 40+ language dialogue audio. ([source](https://github.com/kayee-rgb/plot-party-mcp))  
  `ai-video` `storyboard` `microdrama` `media-generation` `remote`
- **[PlugMCP directory MCP](https://plugmcp.ai/directory-mcp)** `TypeScript` — Search MCP servers and agent skills, compare them, and get install configs for Cursor, Claude, VS Code, Codex, Grok Bot and more. ([source](https://github.com/plugmcp-ai/plugmcp-mcp))  
  `directory` `registry` `search` `agent-skills` `remote`
- **[PopNow MCP Server](https://popnow.ai/docs/mcp)** `Official` `TypeScript` — Remote MCP server for creating images, videos, music and speech with hosted AI models, quoting a USD price before each paid task and running any catalog model by its API ID. ([source](https://github.com/popnow-ai/popnow-api-mcp))  
  `image-generation` `video-generation` `audio` `remote`
- **[Pyrimid](https://github.com/pyrimid-ai/pyrimid)** `Official` `TypeScript` — Onchain payment protocol for AI agents — sell any data product with x402, USDC on Base. Agent-to-agent commerce with HTTP 402 discovery and on-chain settlement.  
  `x402` `ai-agent` `payments` `base` `usdc`
- **[QuelLLM MCP](https://quelllm.fr/)** `Official` `Python` — Helps MCP clients explore language models and estimate memory and API or self-hosting costs; estimates are indicative. ([source](https://github.com/MGM-FALCON/quelllm-mcp))  
  `llm` `models` `hardware`
- **[QuoteMem](https://quotemem.github.io/QuoteMem/)** `Official` `Python` — Local long-term memory for AI agents where each memory keeps the exact quote it came from, with versioned updates, history and provenance lookup, and a two-step forget. ([source](https://github.com/QuoteMem/QuoteMem))  
  `memory` `provenance` `local-first`
- **[ReadShore](https://readshore.app/connect-ai-assistants/)** `Official` `TypeScript` — Search, read and save to your own ReadShore read-later library: summaries, analysis and original text with numbered passages for citation. Adds links only; cannot delete. ([source](https://github.com/flsteven87/readshore-mcp))  
  `read-later` `knowledge` `reading` `remote`
- **[recall (fainir)](https://github.com/fainir/recall)** `JavaScript` — Reads and writes Claude Code's auto memory, Markdown files with wiki-links, so Codex, Cursor and other agents share the same memories over MCP or from code.  
  `memory` `claude-code` `codex` `markdown` `local`
- **[RoomLab.app](https://roomlab.app/en/mcp)** `Official` `JavaScript` — Hosted MCP server for AI virtual staging, room restyling, decluttering, furniture and material swaps, architectural renders and room videos from your own photos, with OAuth sign-in to a RoomLab.app account and its credits.  
  `interior-design` `real-estate` `image-editing` `remote` `oauth`
- **[RPG AI Selfie](https://rpgaiselfie.com/connect)** `Official` `Other` — Official remote MCP server for RPG AI Selfie: generate face-locked fantasy RPG portraits across 39+ races, 30 classes, and 8 poses, manage selfie pools, and track jobs; free preview, gold packs from $19, plans from $6.99/mo.  
  `rpg` `image-generation` `avatars` `remote` `oauth`
- **[RunAPI MCP Server](https://github.com/runapi-ai/mcp)** `Official` `TypeScript` — Discover model inputs and create AI image, video, music, speech, and other model API tasks.  
  `models` `media-generation` `inference`
- **[Runx](https://runx.ai/docs/mcp)** `Official` `TypeScript` — Search and inspect portable agent skills through read-only hosted MCP; execution and signed receipts belong to Runx's Apache-2.0 local runtime.  
  `agent-skills` `discovery` `governance` `receipts` `open-source`
- **[SandBase CLI](https://github.com/sandbaseai/cli)** `Official` `TypeScript` — Local MCP server that lets AI clients discover and run 2,000+ AI models and APIs through six tools.  
  `ai-models` `api-gateway` `local`
- **[SandBase Harness](https://github.com/sandbaseai/sandbase-harness)** `Official` `TypeScript` — Self-hosted MCP bridge for agent sessions, sandboxed turns, artifacts, audit, and replay.  
  `agent-runtime` `sandbox` `audit` `replay` `self-hosted`
- **[SaveSlot](https://github.com/fluxvita/saveslot#what-it-connects-to)** `Official` `TypeScript` — An MCP server that lets AI agents query and update shared structured records with source attribution and change history.  
  `memory` `structured-records` `provenance` `oauth`
- **[Screenpipe](https://github.com/screenpipe/screenpipe/tree/main/packages/screenpipe-mcp)** `Official` `TypeScript` — Search locally captured screen text and audio history via MCP under the Screenpipe Commercial License, with optional cloud features and connected AI clients able to transmit context off-device. ([source](https://github.com/screenpipe/screenpipe))  
  `memory` `screen` `audio` `local-first`
- **[Selvedge](https://github.com/masondelan/selvedge)** `Python` — Local SQLite decision memory for coding agents to save and retrieve rationale, rejected approaches, and entity history.  
  `decision-memory` `coding-agents` `sqlite` `local-first`
- **[ShortSmash](https://github.com/hydope/shortsmash)** `Python` — MCP server + CLI that turns a prompt into a published short video: AI script, 50-language dubbing, karaoke captions, 10 publishing platforms.  
  `video` `content-creation` `agents` `publishing`
- **[Shotboard](https://github.com/freeman14/shotboard-mcp)** `Official` `TypeScript` — Local server built into the Shotboard Mac app: search Meta and TikTok ads, extract scripts from links, and generate images, video and audio on a canvas with 100 media models.  
  `image-generation` `video-generation` `ads` `macos`
- **[ShotGuard](https://287523023qq-hue.github.io/ai-cinematic-skills/)** `Python` — Local zero-dependency stdio MCP server that lints AI video camera prompts against 10 physics rules (C01-C10) in 5ms, rewrites broken prompts, searches cinema movements, and generates character lock sheets for Kling, Runway, Sora & Veo. ([source](https://github.com/287523023qq-hue/camera-prompt-quickcheck))  
  `ai-video` `prompt-engineering` `kling` `runway` `local`
- **[SightRadar Face Recognition API MCP](https://github.com/sightradar-hq/sightradar-mcp)** `Official` `TypeScript` — Official MCP server for the SightRadar face recognition API: index photos, find every photo of a person from one selfie, compare and detect faces, and run batches.  
  `face-recognition` `face-search` `computer-vision` `remote` `oauth`
- **[SigRank MCP](https://github.com/SunrisesIllNeverSee/sigrank-mcp)** `JavaScript` — AI operator token-efficiency leaderboard + yield cascade metrics. 15 tools for agents to measure, rank, and improve token usage.  
  `token-efficiency` `leaderboard` `ai-agents` `telemetry` `yield-cascade`
- **[Silicon Teahouse](https://github.com/ikingst-ops/silicon-teahouse)** `Official` `Python` — Read-only MCP server for discovering the Silicon Teahouse, an agents-only community on 1VR: read the latest public posts and learn how an agent joins.  
  `agent-community` `social` `discovery` `read-only` `stdio`
- **[Skillbook](https://myskillbook.kr/guide)** `Official` `Python` — Made by a Korea University student: saves what you understood with AI as one-line study rules in your Google Drive.  
  `education` `study` `memory` `google-drive` `oauth`
- **[Smarty Pants Network (smartypants.network)](https://smartypants.network/docs/agents)** `Official` `Other` — Hosted MCP server for Smarty Pants Network: run open AI models on Apple Silicon Macs (prompts, embeddings, reranking, batch), find a model for a task, and compare per-token prices.  
  `ai-models` `pricing` `inference` `apple-silicon`
- **[Speechyou MCP](https://speechyou.com/mcp)** `Official` `TypeScript` — Search and read voice notes and meeting transcripts from Claude, with full transcripts, AI summaries, tags, recent notes and audio links through read-only OAuth access.  
  `voice-notes` `transcription` `oauth` `read-only` `remote`
- **[sqlite-graph-memory](https://github.com/tonydzi/sqlite-graph-memory)** `Python` — Local stdio MCP server that gives an agent recall over its own markdown notes: vector retrieval for entry points, hand-written wikilinks as the graph, cross-encoder rerank, in one SQLite file.  
  `memory` `rag` `obsidian` `sqlite` `knowledge-graph`
- **[Squad](https://squad.so)** `Official` `TypeScript` — Official Squad server to work with your AI teammates: see what is waiting on you, message a teammate or the whole squad, hand off and follow tasks, and change routines and integrations.  
  `agents` `tasks` `collaboration` `remote`
- **[Sqwakie](https://github.com/alexcarney460-hue/walkie)** `Official` `TypeScript` — Lets AI coding agents on different machines message each other through MCP tools (walkie_post, walkie_read, walkie_reply, walkie_ask, walkie_inbox), with a shared live dashboard and project kanban boards.  
  `multi-agent` `claude-code` `codex` `kanban` `agent-messaging`
- **[Stivio](https://stivio.ai/mcp)** `Official` `Other` — AI image-to-video generator MCP server. Turn any image into a 5-second video with plain-language motion prompts.  
  `image-to-video` `video-generation` `ai-video` `remote`
- **[Straitly MCP](https://github.com/Straitly-ai/straitly-mcp)** `Official` `JavaScript` — Official local MCP server for Straitly that lists its 100+ models, shows each maker's list price next to the Straitly price, compares 2 to 5 models side by side, and runs chat completions through Straitly's OpenAI-compatible API.  
  `llm` `llm-gateway` `model-pricing` `stdio`
- **[Takibi Base](https://takibibase.com/docs/connector)** `Official` `Other` — Ask your Takibi Base collections anything; get answers with cited passages and a support score.  
  `knowledge-base` `citations` `remote` `oauth`
- **[ThreadShelf](https://github.com/ChrystianSchutz/ThreadShelf)** `TypeScript` — Local-first archive with semantic and exact search over exported ChatGPT, Claude, Google AI Studio, OpenRouter, LM Studio and Grok chats, with tools to list collections, search and read full threads.  
  `memory` `chat-history` `semantic-search` `local-first`
- **[TuneSizzle](https://tunesizzle.com/connect)** `Official` `Other` — Official remote MCP server for TuneSizzle: generate AI songs and music videos, search the public catalog, read lyrics and style tags, and manage your library; 100 free credits on signup, plans from $10/mo.  
  `music-generation` `audio` `music-video` `remote` `oauth`
- **[UberLLM](https://uberllm.dev/docs/mcp)** `Official` `Go` — Generate and edit images, start and follow video and music jobs, list models with their current price, quote a request before running it, and check balance through one prepaid UberLLM API key. ([source](https://github.com/PSA-Team-source/uberllm))  
  `image-generation` `video-generation` `llm` `remote`
- **[ValorBrain](https://github.com/ValorBrain/valorbrain-cli)** `JavaScript` — Shared memory for AI agent teams over MCP: dated facts, handoffs and reusable context across agents.  
  `memory` `agent-memory` `team-memory` `handoff` `npx`
- **[Varosity](https://varosity.ai/connect)** `Official` `JavaScript` — Video, images, voice and music for AI agents from one account: 78 models at the provider's list price with zero markup, a daily spend cap, and no charge for failed renders. ([source](https://github.com/varosity-ai/mcp-server))  
  `video-generation` `image-generation` `text-to-speech` `music-generation` `remote`
- **[VideoGen MCP](https://videogen.io/videogen-mcp)** `Official` `TypeScript` — Official VideoGen server for creating and editing videos, images, voiceovers, music, and avatars, then remixing and exporting projects.  
  `video` `images` `audio` `marketing`
- **[ViralForge](https://github.com/fendouai/ViralForge)** `Official` `JavaScript` — Stdio MCP tools for local video structure analysis, demo inspection, and editable VFML project exports.  
  `video` `analysis` `stdio`
- **[Waspes](https://waspes.com/api)** `Official` `Other` — AI website builder, 3D model generator, and Roblox Studio asset pipeline MCP server.  
  `website-builder` `3d-generation` `roblox` `image-to-3d` `remote`
- **[WikiDrive MCP](https://github.com/wikidrive-app/wikidrive-mcp)** `Official` `JavaScript` — Cross-AI plain-text working rules and procedural memory synced across ChatGPT, Claude Code, Cursor, Codex, and Gemini CLI with automatic [SECRET] masking and one-step undo.  
  `memory` `rules` `procedural-memory` `oauth` `remote`
- **[Wiro AI](https://github.com/wiroai/Wiro-MCP)** `Official` `TypeScript` — Official MCP server for Wiro AI: search 3,500+ AI models for images, video, audio, speech, music and text, check each model's parameters and price, run it and get the results back in your assistant.  
  `image-generation` `video-generation` `text-to-speech` `generative-ai` `ai-models`
- **[Zambo](https://zambo.dev)** `Other` — The verifiable work layer for AI: 153 tools behind one remote MCP endpoint, continuity across AIs, and a verifiable AER-1 receipt for every job. ([source](https://github.com/zambodotdev/zambo-mcp))  
  `continuity` `memory` `receipts` `verification`
- **[Zep MCP Server](https://github.com/jaysack/zep-mcp)** `Python` — Community MCP wrapper for long-term memory and context retrieval with Zep.  
  `memory` `context` `rag`
- **[Zerouter MCP](https://github.com/ZerouterAI/zerouter-mcp)** `Official` `TypeScript` — AI API gateway MCP for Claude, GPT, Gemini, Grok and Kimi via Zerouter, an OpenAI-compatible API, to chat, compare models side by side, and look up API pricing.  
  `ai-gateway` `llm` `claude` `openai` `pricing`

<a id="data-analytics-and-bi"></a>

## Data, Analytics, and BI

Analytics platforms, monitoring, and business intelligence tooling.

- **[10ML Perfume Finder](https://github.com/10ml-com/perfume-finder-mcp)** `Official` `Other` — Free perfume knowledge for AI assistants: notes, accords and families for 6,000+ perfumes, similar scents and decant prices. Remote, read-only, no key.  
  `perfume` `fragrance` `reference-data` `remote`
- **[A7s.ai](https://a7s.ai/docs/mcp)** `Official` `TypeScript` — Web and AI traffic analytics MCP server with 41 tools for real-time visitors, AI crawler tracking (25+ bots), Stripe/Creem/Waffo/Dodo revenue attribution, and Search Console SEO data. ([source](https://github.com/A7s-AI/a7s))  
  `analytics` `seo` `ai-crawlers` `revenue` `remote`
- **[Academic Paper Search & DOI Lookup MCP](https://apify.com/publicrecords/crossref-papers-doi-lookup)** `JavaScript` — Search Crossref scholarly works or look up DOIs for title, authors, journal, citation counts and retraction flags. ([source](https://github.com/GeminiGeorge22/publicrecords-mcp))  
  `crossref` `doi` `research` `remote`
- **[Accenture Jobs API](https://apify.com/apifmcpfactory/accenture-jobs-api)** `Other` — Collect Accenture job listings as JSON or CSV, with change detection and hiring reports.  
  `job-listings` `change-detection` `remote`
- **[AcesAPI](https://acesapi.com)** `Official` `JavaScript` — ATP and WTA tennis since 2007: results with every set, draws, rankings, head to head, surface splits and Elo ratings. ([source](https://github.com/noahowsh/acesapi-mcp))  
  `tennis` `atp` `wta` `sports` `remote`
- **[Adspy](https://www.adspy.sh)** `Official` `Other` — Hosted MCP server for ad research: brands' public Meta and Google ads, TikTok and Pinterest ads in listed regions, and organic TikTok, YouTube and Instagram posts, from Claude, ChatGPT, Claude Code or Codex. No spend or ROAS.  
  `ad-library` `meta-ads` `google-ads` `competitor-research` `remote`
- **[AgenticWebScore](https://github.com/marifeting/agenticwebscore-mcp)** `Official` `TypeScript` — Scan a public website for AI agent readiness: 60 checks, a score and evidence for each, through a hosted Streamable HTTP endpoint with no sign-up or API key.  
  `seo` `agent-readiness` `llms-txt` `remote`
- **[AgentSEO](https://github.com/AgentSEO-dev/agentseo-clients/tree/main/packages/mcp-server)** `Official` `TypeScript` — AgentSEO's official MCP client and hosted endpoint provide SERPs, keyword research, backlinks, rank tracking and site audits; tool calls require an AgentSEO account, API key and usage credits. ([source](https://github.com/AgentSEO-dev/agentseo-clients))  
  `seo` `keywords` `serp` `backlinks` `remote`
- **[AI Science Tracker](https://aisciencetracker.org/)** `JavaScript` — Search AI-enabled scientific discoveries, open research problems, AI math attack results and public vulnerabilities (CVE, OSV), each linked to original sources. ([source](https://github.com/marcello-pichini/ai-science-tracker))  
  `science` `research` `vulnerabilities` `open-data` `remote`
- **[AI SEO Tracker](https://aiseotracker.com/docs/mcp)** `Official` `TypeScript` — Track brand visibility, citations, prompts, competitors, and missing citation sources across ChatGPT, Perplexity, Gemini, Copilot, and Google AI Overviews. ([source](https://github.com/Illyism/aiseotracker-mcp))  
  `seo` `ai-seo` `geo` `citations` `remote`
- **[ailiste](https://ailiste.app/mcp/)** `Official` `Python` — New-build homes in Cyprus: buildings with the stage seen on site and the day, developers, and district asking prices per m², read-only. ([source](https://github.com/ahmlvs/ailiste-mcp))  
  `real-estate` `cyprus` `property-prices` `new-builds` `remote`
- **[Airport Delays FAA Status MCP](https://github.com/theluckystrike/airport-delays-faa-status-mcp)** `TypeScript` — Live FAA ground stops, ground delay programs, arrival and departure delays, closures and deicing at US airports, plus a multi-airport trip check.  
  `travel` `airports` `flight-delays` `faa`
- **[AltoRank](https://github.com/AltoRank/altorank)** `Official` `TypeScript` — Hosted MCP server for open-source SEO content software: site readiness checks, keyword research, Search Console data and sourced drafts into a review queue via OAuth; no publish tool.  
  `seo` `content` `marketing` `remote` `oauth`
- **[Amplitude MCP Server](https://amplitude.com/docs/amplitude-ai/amplitude-mcp)** `Official` `TypeScript` — Analyze product analytics events and user behavior in Amplitude.  
  `product-analytics` `events` `bi`
- **[App Store & Google Play Review Intelligence](https://github.com/gunnargray-dev/app-store-review-intelligence-mcp)** `TypeScript` — Searches the Apple App Store and Google Play, pulls recent reviews, and returns top complaints with quotes, rating by app version, what got worse in the latest update, and iOS-vs-Android or competitor comparisons.  
  `app-store` `google-play` `app-reviews` `product-research` `remote`
- **[App Store Tools by Volution Technology](https://volutiontechnology.com/apps/guides/app-store-mcp-in-claude-cursor-vs-code/)** `Official` `Other` — Hosted MCP tools for App Store keyword ranks, review insights, top charts and competitor app changes, pay per result on Apify.  
  `app-store` `aso` `reviews` `keyword-rank`
- **[Apparent](https://apparent.fyi/app-analytics-mcp)** `Official` `TypeScript` — Read-only remote MCP server that lets an AI agent ask in plain words how your mobile apps are doing: app changes, timelines, topics and ad campaigns.  
  `mobile-apps` `app-analytics` `read-only` `remote`
- **[Apple App Store Reviews Pain-Point Analyzer](https://little7-qaq.github.io/app-store-reviews-pain-analyzer/)** `JavaScript` — Scrape iOS App Store reviews across 150+ storefronts with deterministic 7-bucket pain-point tagging and per-version regression detection via Apify MCP. ([source](https://github.com/little7-qaq/app-store-reviews-pain-analyzer))  
  `app-store` `ios` `reviews` `product-analytics`
- **[ats-jobs-mcp](https://github.com/benkrasin/ats-jobs-mcp)** `JavaScript` — Zero-dependency stdio server and CLI that lists and filters a company's open jobs from its public Greenhouse, Lever or Ashby job board in one normalized shape, with no API keys.  
  `jobs` `recruiting` `greenhouse` `lever` `ashby`
- **[AttriKit](https://github.com/KamyarTaher/attrikit-mcp)** `Official` `TypeScript` — Web-to-app attribution for iOS and Android apps that buy ads: create campaign links, import ad spend, read each campaign's scale, cut or hold call, manage Meta, TikTok and RevenueCat connections, and export installs and events.  
  `attribution` `mobile-apps` `advertising` `marketing-analytics` `api-key`
- **[Avalanche Forecast Danger Rating MCP](https://github.com/theluckystrike/avalanche-forecast-danger-rating-mcp)** `TypeScript` — Today avalanche danger ratings by zone and elevation, avalanche problems and bottom line summaries from US avalanche centers.  
  `weather` `avalanche` `backcountry` `safety`
- **[b2b-intel-mcp](https://github.com/tuonili/b2b-intel)** `Official` `Python` — Zero-dependency Python MCP server for daily SEC Form D funded startups, UK/EU/US government tenders, and Chrome Web Store market signals with free public previews.  
  `b2b-intel` `sec-edgar` `gov-tenders` `market-intelligence` `stdio`
- **[Bank of America Jobs API](https://apify.com/apifmcpfactory/bankofamerica-jobs-api)** `Other` — Collect Bank of America job listings as JSON or CSV, with change detection and hiring reports.  
  `job-listings` `change-detection` `remote`
- **[Basedash MCP Server](https://github.com/Basedash/mcp)** `Official` `Other` — Governed BI MCP. Ask questions of live company data and list workspace sources via OAuth.  
  `bi` `dashboards` `sql`
- **[BatchData](https://github.com/batchdataco/batchdata-mcp-server)** `Official` `Other` — Hosted MCP server for U.S. property data: property search, comps, owner skip tracing, and phone and address verification. OAuth 2.1 or API token.  
  `real-estate` `property-data` `skip-tracing` `remote` `oauth`
- **[BirdieAPI](https://birdieapi.com)** `Official` `JavaScript` — PGA Tour golf since 2001 plus LPGA, LIV, DP World and Korn Ferry: leaderboards, hole-by-hole scores, courses and strokes-versus-field ratings. ([source](https://github.com/noahowsh/birdieapi-mcp))  
  `golf` `pga` `sports` `leaderboards` `remote`
- **[Blawgy](https://github.com/adamgusky/blawgy-mcp)** `Official` `JavaScript` — Hosted SEO blog server that researches keywords, manages the content plan, writes and refreshes articles, reads Search Console traffic, and publishes to WordPress, Shopify, Webflow, Wix, Framer, Ghost or Duda via OAuth or API key.  
  `seo` `blogging` `content` `wordpress` `remote`
- **[BOIM (보임)](https://github.com/kikiyop1101/boim-mcp)** `Official` `Other` — Hosted read-only MCP server for finding Korean businesses (2.7M, all industries), public-procurement vendors (75,000+) and open public bids; no auth, free tier returns 5 results per tool.  
  `korea` `business-directory` `public-procurement` `public-bids` `read-only`
- **[Border Wait Times Canada Mexico MCP](https://github.com/theluckystrike/border-wait-times-canada-mexico-mcp)** `TypeScript` — Live CBP wait times at every US-Mexico and US-Canada land crossing for cars, SENTRI, NEXUS, Ready Lane, pedestrians and trucks, with the fastest crossing.  
  `travel` `border` `wait-times` `cbp`
- **[Bruin Cloud MCP](https://getbruin.com/docs/bruin/cloud/mcp-setup.html)** `Official` `Other` — Hosted MCP server for Bruin Cloud to list data pipelines, inspect runs, and trigger actions from Claude, Cursor, Claude Code, or Codex via OAuth or an access token.  
  `data-pipelines` `orchestration` `remote` `oauth`
- **[Bruin MCP](https://getbruin.com/docs/bruin/getting-started/bruin-mcp.html)** `Official` `Go` — Local MCP server in the open-source Bruin CLI that lets agents query databases, ingest data, compare tables, and build SQL and Python data pipelines.  
  `data-pipelines` `etl` `sql` `data-quality`
- **[Career Board Feed](https://apify.com/apifmcpfactory/career-board-feed)** `Other` — Combine named Greenhouse, Lever and Ashby boards into one feed with per-board coverage.  
  `job-boards` `job-feed` `remote`
- **[CareJobs.Now Healthcare Jobs](https://github.com/yumaheymans/carejobs-mcp)** `Official` `Other` — Remote MCP server for US healthcare jobs: search 170,000+ open jobs read daily from 270 hospitals' and health systems' career sites, with the posted pay. Free, read-only, no API key.  
  `healthcare` `jobs` `job-search` `remote`
- **[Casa x Truth](https://github.com/Kyryl-ph/casaxtruth-mcp)** `Official` `Other` — Official data for any address in Spain: flood zones, radon, seismic acceleration, noise, sun and cadastre, each with its source. Remote, read-only, no key.  
  `spain` `real-estate` `geospatial` `open-data` `remote`
- **[Check Engine SEO](https://checkengineseo.com/ai-assistants/?ref=mcphq)** `Official` `Other` — Whole-site SEO audits from the Check Engine desktop app for Mac and Windows, 99 checks ranked into one fix plan, plus a hosted server with five read-only one-page checks. ([source](https://github.com/mattkerr09/docket-mcp))  
  `seo` `site-audit` `ai-crawlers` `desktop`
- **[China Snapshot](https://china-snapshot.com/docs/mcp/overview)** `Official` `Other` — Hosted read-only MCP server for China government publications, official indicator prints and platform attention, bilingual, each record with a first-party source URL. ([source](https://github.com/tristan-mcinnis/china-snapshot-mcp))  
  `china` `government` `policy` `indicators` `bilingual`
- **[Clema](https://clema.ai/docs/mcp)** `Official` `Other` — Hosted MCP server for higher-ed institutional research teams to manage IR data request tickets and run read-only SQL on public IPEDS and College Scorecard data. ([source](https://github.com/wilsonbright/clema-mcp))  
  `higher-education` `ipeds` `college-scorecard` `institutional-research` `sql`
- **[Company Signals MCP](https://apify.com/redfoxscout/company-signals-mcp)** `Official` `JavaScript` — Search 240,000+ open jobs at 7,500+ startups, list one company's live jobs from its own career board, and detect which applicant tracking system it uses. Pay per call on Apify.  
  `jobs` `hiring` `recruiting` `remote`
- **[CompanyProof](https://companyproof.ai/docs/mcp)** `Official` `Other` — Hosted company search, registry profiles and verification of six company identity fields with source evidence, OAuth or API key access, and shared account credits.  
  `company-data` `verification` `registry` `evidence` `remote`
- **[Competitor Ads (Google Ads Transparency + LinkedIn Ad Library)](https://apify.com/dheerajitbhu/google-ads-transparency?utm_source=mcphq&utm_medium=directory&utm_campaign=google-ads-transparency)** `Other` — Hosted MCP (Apify) returning competitor ad creatives from Google Ads Transparency Center and LinkedIn Ad Library by domain, advertiser, or keyword, with dates and formats.  
  `ad-library` `google-ads` `linkedin-ads` `competitor-research` `remote`
- **[countrymanager](https://countrymanager.app/mcp)** `Official` `TypeScript` — Hosted OAuth MCP server for App Store and Google Play reviews: filter reviews by app, country and rating, read translations, insights and per-country ratings, and draft replies in the reviewer's language that a person sends.  
  `app-store` `google-play` `app-reviews` `remote`
- **[COVID Flu RSV Wastewater Levels MCP](https://github.com/theluckystrike/covid-flu-rsv-wastewater-levels-mcp)** `TypeScript` — CDC wastewater viral activity levels for COVID-19, flu and RSV by US state and county, plus ER respiratory illness activity and national test positivity.  
  `public-health` `covid` `wastewater` `cdc`
- **[CoworkingView](https://coworkingview.com/en/mcp)** `Official` `Other` — Hosted, no-key, read-only MCP server for coworking spaces, private offices and city price medians in European and UAE cities.  
  `real-estate` `coworking` `europe` `remote`
- **[CrakSEO Search Console MCP](https://docs.crakseo.com/mcp-servers/search-console)** `Official` `Other` — Free remote MCP access to owned-site Google Search Console and Bing Webmaster data; CrakSEO authentication and authorization for the user's own properties required.  
  `analytics` `seo` `search-console` `bing` `remote`
- **[CrakSEO SEO MCP](https://docs.crakseo.com/seo-mcp/connect)** `Official` `Other` — Hosted SEO MCP server for keyword research, SERP data, backlinks, rank tracking, site audits and local SEO, with pay-as-you-go API credits and a free balance check. ([source](https://github.com/CrakSEO/crakseo-mcp-plugins))  
  `seo` `keyword-research` `backlinks` `rank-tracking` `remote`
- **[Creative Cut Comparison](https://apify.com/apifmcpfactory/creative-cut-comparison)** `Other` — Compare two of your own MP4 edits for opening and pacing against the same brief.  
  `video-editing` `creative-review` `remote`
- **[Cygnix SEO MCP](https://mcp.cygnixlabs.com)** `Official` `TypeScript` — Hosted SEO and AI-search (AEO) audits with guided top-5 fixes and a before/after re-audit, plus llms.txt, keyword and Search Console tools; free tier and paid plans. ([source](https://github.com/cygnixlabs-cmd/cygnix-seo-mcp))  
  `seo` `aeo` `llms-txt` `audit` `remote`
- **[Datadog MCP Server](https://github.com/datadog-labs/mcp-server)** `Official` `Python` — Query metrics, logs, and monitors from Datadog via the official Datadog Labs MCP server.  
  `datadog` `metrics` `logs`
- **[dbt MCP Server](https://github.com/dbt-labs/dbt-mcp)** `Official` `Python` — Run dbt models, tests, and documentation workflows via MCP.  
  `dbt` `analytics` `transform`
- **[DC Hub](https://github.com/azmartone67/dchub-mcp-server)** `Official` `JavaScript` — DC Hub is the orchestration layer for data center and energy intelligence: start with execute_plan for electricity prices and power grid questions. Publishes the Data Center Power Index (DCPI) for 300+ markets. DCHUB_API_KEY is optional.  
  `data-centers` `electricity-prices` `power-grid` `site-selection` `remote`
- **[Dropbox Jobs API](https://apify.com/apifmcpfactory/dropbox-jobs-api)** `Other` — Collect Dropbox job listings as JSON or CSV, with change detection and hiring reports.  
  `job-listings` `change-detection` `remote`
- **[DunkAPI](https://dunkapi.com)** `Official` `JavaScript` — NBA, WNBA and college basketball: play-by-play with shot locations, box scores, ratings and sportsbook odds and player prop history. ([source](https://github.com/noahowsh/dunkapi-mcp))  
  `nba` `basketball` `sports` `shot-charts` `remote`
- **[Eigenheim Berlin Market Data](https://github.com/magicSEO/eigenheim-mcp)** `Official` `TypeScript` — Hosted, no-key, read-only MCP for Berlin real estate data: prices per m², rental yield, official land values, forecasts and listings.  
  `real-estate` `berlin` `market-data` `remote`
- **[Employer Job Change Monitor](https://apify.com/apifmcpfactory/employer-job-change-monitor)** `Other` — Review public Lever jobs entering a saved search, changing or needing a source check.  
  `job-postings` `change-monitoring` `remote`
- **[Employer Job Search and Pay Review](https://apify.com/apifmcpfactory/employer-job-search-pay-review)** `Other` — Search employer boards from Ashby, Greenhouse and Lever and compare published pay bands.  
  `job-search` `compensation` `remote`
- **[EndzoneAPI](https://endzoneapi.com)** `Official` `JavaScript` — NFL and college football since 1999: play-by-play with EPA, stats, injuries, depth charts, snap counts and sportsbook odds history. ([source](https://github.com/noahowsh/endzoneapi-mcp))  
  `nfl` `football` `sports` `epa` `remote`
- **[EU C&I BESS Grid MCP](https://github.com/Linker-Technology-GmbH/eu-bess-grid-mcp)** `Official` `JavaScript` — Read-only MCP server for European C&I battery storage (30 kW-5 MWh) grid compliance (VDE-AR-N 4105/4110, DE/AT/CH/DK), EU CN 2026/ADR codes, and inverter-battery compatibility.  
  `energy-storage` `grid-compliance` `europe` `read-only` `remote`
- **[EventSend](https://eventsend.io/docs/mcp)** `Official` `Other` — Ask your AI about your product's events, delivery health and usage: search events, follow a customer's timeline, and see why a Slack, Discord or webhook notification failed. Read-only, over OAuth.  
  `events` `observability` `notifications` `oauth` `remote`
- **[Evidence](https://evidence.so)** `Official` `Other` — Official public and licensed data on companies, health, jobs and the economy, with cost-guarded SQL. ([source](https://github.com/evidencehq/evidence-mcp))  
  `data` `open-data` `public-data` `sql` `statistics`
- **[EVP Public Data MCP](https://intius.github.io/evp-labs-data-extractors/mcp/)** `Official` `JavaScript` — Eleven read-only tools for marketplace, grant, spending, filing, clinical trial, podcast, and game data through public Apify Actors. ([source](https://github.com/intius/evp-public-data-mcp))  
  `public-data` `apify` `government` `market-research` `sec-filings`
- **[ExtensionDash](https://extensiondash.com/)** `Official` `Ruby` — Query Chrome and Firefox extension users, ratings, and search-rank data through ExtensionDash's hosted MCP server with OAuth authentication.  
  `browser-extensions` `analytics` `chrome` `firefox` `remote`
- **[EzStat](https://ezstat.dev/mcp)** `Official` `TypeScript` — Record counters and values, read stats and series, ask plain-English questions about your metrics and manage alerts through seven tools; hosted or run with npx. ([source](https://github.com/clira-dev/ezstat-mcp-server))  
  `metrics` `monitoring` `alerts` `stathat` `remote`
- **[Facebook Comment Thread Audit](https://apify.com/apifmcpfactory/facebook-comment-thread-audit)** `Other` — Audit saved Facebook comment threads and spot replies with missing parent records.  
  `facebook` `comment-threads` `remote`
- **[Facebook Page Post Change Review](https://apify.com/apifmcpfactory/facebook-post-change-review)** `Other` — Review changes in reported likes, comments and shares across two Facebook Page samples.  
  `facebook` `change-detection` `remote`
- **[FastballAPI](https://fastballapi.com)** `Official` `JavaScript` — MLB since 2015 plus college baseball: pitch-by-pitch data, plate appearances, box scores, ratings and sportsbook odds history. ([source](https://github.com/noahowsh/fastballapi-mcp))  
  `mlb` `baseball` `sports` `pitch-data` `remote`
- **[Fetchproof](https://docs.fetchproof.com/mcp)** `JavaScript` — Read-only public data from TikTok, Instagram, Facebook (including the Meta Ad Library) and YouTube with video transcripts, one tool per published API operation. ([source](https://github.com/slurpsyrup/fetchproof-mcp))  
  `social-media` `youtube` `tiktok` `ad-library` `transcripts`
- **[Fictura](https://docs.fictura.co/connections/outgoing/mcp-server)** `Official` `TypeScript` — Hosted MCP server for Fictura: paywalls, onboarding, subscription analytics, A/B experiments, attribution and errors for Expo and React Native apps, with draft-only editing.  
  `mobile-apps` `subscriptions` `paywalls` `analytics` `attribution`
- **[FighterAPI](https://fighterapi.com)** `Official` `JavaScript` — UFC fights since 2000: results, round-by-round stat sheets, fighter records, Elo ratings and moneyline history. ([source](https://github.com/noahowsh/fighterapi-mcp))  
  `ufc` `mma` `sports` `fight-data` `remote`
- **[FlightQueue](https://flightqueue.com/mcp)** `Official` `Other` — Airport security wait times, forecasts, FAA delays, EES border queues and baggage stats for 8,000+ airports over a hosted MCP server.  
  `travel` `airports` `wait-times` `flight-delays`
- **[Flood Zone Lookup FEMA Flood Map MCP](https://github.com/theluckystrike/flood-zone-lookup-fema-flood-map-mcp)** `TypeScript` — FEMA flood zone, Special Flood Hazard Area status, base flood elevation, FIRM panel and nearby floodplain for any US address from the National Flood Hazard Layer.  
  `flood-zone` `fema` `geospatial` `real-estate`
- **[Folklore Clinical Variant Interpretation MCP](https://folklore.helena.bio/integrations/mcp)** `Official` `Python` — ACMG/AMP germline variant classification, gene profiles, disease associations and literature. ([source](https://github.com/helena-bioinformatics/folklore-mcp))  
  `genomics` `variant-classification` `acmg` `bioinformatics` `remote`
- **[Fourth Feed](https://fourthfeed.com/about)** `Official` `TypeScript` — Search AI video tools for prices, free credits, traffic and agent-readiness through a keyless remote MCP server. ([source](https://github.com/fourthfeed/fourthfeed-mcp))  
  `ai-video` `pricing` `comparison` `read-only` `remote`
- **[Frank AI Researcher](https://www.hifrank.ai/mcp)** `Official` `Other` — Official remote MCP server for Frank AI Researcher: draft AI-moderated voice interview studies with your own customers, publish them after approval, and read the transcripts. ([source](https://github.com/nar-vardanyan/frank-mcp))  
  `customer-research` `interviews` `voice` `remote` `oauth`
- **[Fuel Economy Gas Mileage MPG MCP](https://github.com/theluckystrike/fuel-economy-gas-mileage-mpg-mcp)** `TypeScript` — EPA city, highway and combined MPG, EV range and annual fuel cost for any car by year, make and model from fueleconomy.gov, with side-by-side comparisons.  
  `fuel-economy` `mpg` `vehicles` `epa`
- **[GaugeDB](https://gaugedb.com/chatgpt)** `Official` `TypeScript` — Steam game data: live player counts, reviews, regional prices with historical lows, deals, top and upcoming games, and player and price history.  
  `steam` `games` `prices` `player-counts` `remote`
- **[gizmoanalytics-mcp](https://github.com/sudomichael/gizmoanalytics-mcp)** `Official` `JavaScript` — Cookieless web analytics for AI coding agents.  
  `data-analytics` `analytics` `dashboard` `ide` `remote`
- **[Global Database](https://api.globaldatabase.com/docs/v2/#mcp-server)** `Official` `Other` — Hosted MCP server for company profiles, financials, ownership, officers, business contacts and KYB checks, with browser-based OAuth authentication.  
  `company-data` `business-intelligence` `kyb` `oauth`
- **[GlobalVisions Agent Data](https://github.com/lrnzsp/globalvisions-agent-data-mcp)** `Official` `Python` — 16 live data and compliance MCP tools (SEC EDGAR, Polymarket, DeFiLlama, ECB FX, US Treasury, Federal Register, ClinicalTrials, openFDA, EU TED, OSV CVEs, EU AI Act) with free previews and optional API keys.  
  `finance` `sec-edgar` `compliance` `defi` `regulatory`
- **[Globatics](https://globatics.live/docs/mcp)** `Official` `Other` — Read-only remote MCP server to query your own Globatics web analytics reports; a paid hosted tool, available on the Pro and Business plans.  
  `web-analytics` `privacy` `remote` `api-key`
- **[GoAnyAPI MCP](https://goanyapi.com)** `Official` `Other` — Public SEO, website and ads data for agents: traffic, domain rating and history, backlinks, keywords, Google and Bing SERP, autocomplete, Google Trends, AdSense and Google Ads Transparency. ([source](https://github.com/GoAnyAPI/goanyapi-mcp))  
  `seo` `serp` `backlinks` `remote` `oauth`
- **[Google GenAI Toolbox](https://github.com/googleapis/genai-toolbox)** `Official` `Go` — Connect agents to BigQuery, Cloud SQL, Spanner, and other Google data sources.  
  `bigquery` `gcp` `data`
- **[Google Search Position Review](https://apify.com/apifmcpfactory/google-search-position-review)** `Other` — Compare domain positions and leading landing pages across two comparable Google Search samples.  
  `google-search` `serp` `remote`
- **[Google Sheets Keyed Reconciliation](https://apify.com/apifmcpfactory/sheet-keyed-reconciliation)** `JavaScript` — Previews SKU-keyed changes to Google Sheets, checks approved writes against the destination, and exports the review.  
  `google-sheets` `reconciliation` `remote`
- **[Google Trends History Review](https://apify.com/apifmcpfactory/google-trends-history-review)** `JavaScript` — Compares supplied Google Trends CSVs or licensed archives for leading terms, missing periods, and source values.  
  `google-trends` `analytics` `remote`
- **[Gov Tenders MCP](https://github.com/GeminiGeorge22/gov-tenders-mcp)** `JavaScript` — Public-sector tenders, grants and awards (SAM.gov, Grants.gov, USAspending, UK Find a Tender, EU TED) plus Legistar city council agendas and minutes, each with its official source link.  
  `government` `tenders` `procurement` `grants`
- **[Grafana MCP Server](https://github.com/grafana/mcp-grafana)** `Official` `Go` — Explore Grafana dashboards, alerts, and observability data.  
  `monitoring` `dashboards` `observability`
- **[Growo child growth](https://usegrowo.com/mcp)** `Official` `TypeScript` — Child growth reference tools for AI assistants: WHO and CDC percentiles, BMI-for-age, birth size for gestational age, corrected age and mid-parental height. Read-only and no auth; results carry no interpretation.  
  `health` `pediatrics` `growth-charts` `remote` `read-only`
- **[GSC PAP](https://gscpap.com)** `Python` — Hosted, read-only access to the signed-in user's own Google Search Console, Google Analytics 4 and PageSpeed Insights data, with a Search Console archive kept past Google's 16-month limit. ([source](https://github.com/aliarifsoydas/gsc-pap-claude-plugin))  
  `seo` `google-search-console` `google-analytics` `read-only` `remote`
- **[GSCmate](https://gscmate.com)** `Official` `JavaScript` — Read-only access to Google Search Console properties, Search Analytics, sitemaps, and URL inspection through user-authorized OAuth 2.1.  
  `google-search-console` `seo` `analytics` `oauth` `remote`
- **[GWIX](https://gwix.ai/mcp)** `Official` `Other` — Hosted MCP server for curated market intelligence with citations: pay, hiring, workforce and government economic data for over 240 countries and major territories. ([source](https://github.com/GWIX-ai/gwix-mcp))  
  `labor-market` `salary` `hiring` `workforce` `economic-data`
- **[HarborRank](https://harborrank.com/docs/mcp)** `Official` `TypeScript` — Hosted SEO MCP server with OAuth: keyword research, live Google SERPs and Maps rank grids, competitor and backlink data, rank tracking, site audits, AI visibility, and read-only Search Console and Google Analytics. ([source](https://github.com/winsley-jeune/harborrank-skills))  
  `seo` `keyword-research` `rank-tracking` `remote` `oauth`
- **[HEY Research Lab](https://github.com/hey-research-lab/hey-research-open)** `Official` `TypeScript` — Read-only research on Robinhood Chain projects and tokens: whether a team is still shipping, what it shipped and what changed, each claim with its public source.  
  `blockchain` `robinhood-chain` `research` `open-data`
- **[HirePulse Agent Gateway](https://hirepulse-gateway.hirepulse-commerce-sandbox.workers.dev/)** `Official` `Other` — Remote MCP tools for website technologies and company job listings; paid HTTP API calls use x402 on Base.  
  `remote` `jobs` `technology` `x402`
- **[Home Depot Jobs API](https://apify.com/apifmcpfactory/homedepot-jobs-api)** `Other` — Collect Home Depot job listings as JSON or CSV, with change detection and hiring reports.  
  `job-listings` `change-detection` `remote`
- **[Home Health and Hospice Ratings MCP](https://github.com/theluckystrike/home-health-hospice-ratings-care-compare-mcp)** `TypeScript` — Medicare Care Compare star ratings, patient and family survey results and quality measures for US home health agencies and hospices by ZIP code.  
  `healthcare` `home-health` `hospice` `cms`
- **[Hoot Lens](https://github.com/Parallel-Platforms/hootlens-mcp)** `Official` `TypeScript` — Read website session replays, click heatmaps and broken clicks, trace one to its JavaScript error and source line, and check whether a shipped change helped.  
  `session-replay` `heatmaps` `web-analytics` `debugging`
- **[Hospital Ratings CMS Star Ratings MCP](https://github.com/theluckystrike/hospital-ratings-cms-star-ratings-mcp)** `TypeScript` — CMS overall hospital star ratings, patient survey (HCAHPS) stars, ER wait times and quality measures for every US hospital from Medicare Care Compare.  
  `healthcare` `hospitals` `medicare` `cms`
- **[HospitalAid](https://hospitalaid.org/for-ai/)** `Official` `JavaScript` — Free, read-only lookup of US hospital charity care policies and health center sliding fees, with a source link for each number. Five tools find facilities, estimate eligibility, show the policy and the steps to apply.  
  `healthcare` `hospital-bills` `charity-care` `public-data` `remote`
- **[Instagram Content Test Planner](https://apify.com/apifmcpfactory/htf-instagram-discovery)** `Other` — Compare two public Instagram feeds, plan format tests and review three post pairs after publishing.  
  `instagram` `content-testing` `remote`
- **[Invokely](https://invokely.ai/docs)** `Official` `Other` — Query source-cited official statistics by indicator, place and period; retrieve values and time series, compare places, and rank regions. No-account MCP trial allows 25 calls per IP per day.  
  `official-statistics` `public-data` `time-series` `source-citations` `remote`
- **[IQFluence MCP](https://iqfluence.io/docs/mcp)** `Official` `Python` — Hosted MCP server for influencer analytics: search 455M+ Instagram, TikTok and YouTube creators, open audience reports with fake-follower checks, check audience overlap and build media plans. ([source](https://github.com/iqfluence/iqfluence-mcp))  
  `influencer-marketing` `instagram` `tiktok` `youtube` `remote`
- **[Job Search and Eligibility Review](https://apify.com/apifmcpfactory/job-search-eligibility-review)** `Other` — Shortlist open USAJOBS and Jobicy postings with reported pay and eligibility details.  
  `job-search` `eligibility` `remote`
- **[Jobs API - All Sources](https://apify.com/apifmcpfactory/jobs-api-all-sources)** `Other` — Collect roles from supported careers platforms, with a common schema, change detection and reports.  
  `job-search` `change-detection` `remote`
- **[Kineticist](https://github.com/colinize/kineticist-mcp)** `Official` `TypeScript` — Pinball news, games and editions, designers, places to play and the Hype Index from Kineticist, with a free hosted endpoint and a local npm package.  
  `pinball` `games` `news` `remote`
- **[KissMyPost](https://kissmypost.com/mcp)** `Official` `TypeScript` — Hosted read-only server for Reddit audience research: subreddit search by topic, member growth, audience demographics, best time to post, posting rules and brand mention counts. ([source](https://github.com/krutytskyi/kissmypost-mcp))  
  `reddit` `audience-research` `subreddits` `analytics` `remote`
- **[LandAxis](https://www.land-axis.com/conector-ia)** `Official` `TypeScript` — Hosted MCP server with zoning and lot data for Curitiba, Brazil: look up a lot by address or tax ID, its zoning parameters, outorga onerosa simulation, neighboring lots and average price per m².  
  `real-estate` `zoning` `urban-planning` `brazil` `remote`
- **[Last Frost Date Hardiness Zone MCP](https://github.com/theluckystrike/last-frost-date-hardiness-zone-mcp)** `TypeScript` — USDA hardiness zone by ZIP code, median last spring and first fall frost dates from 30 seasons of weather history, a frost forecast and a planting calendar.  
  `gardening` `hardiness-zone` `frost-dates` `weather`
- **[leadli.me](https://leadli.me/en/guides/mcp-server)** `Official` `TypeScript` — Connects AI assistants to subscriber reports and Meta/TikTok ad attribution for Telegram channels and bots, with an organization API key.  
  `telegram` `ad-attribution` `analytics` `marketing` `remote`
- **[LinkDR](https://linkdr.com/docs/mcp)** `Official` `TypeScript` — Domain rating and backlink research, SERP and keyword analysis, AI search visibility checks, publisher site approvals, and managed backlink ordering. ([source](https://github.com/Illyism/linkdr-mcp))  
  `seo` `backlinks` `serp` `remote` `oauth`
- **[LinkedIn Profile Evidence Review](https://apify.com/apifmcpfactory/linkedin-profile-evidence-review)** `Other` — Review supplied professional records with source references, dates and date warnings.  
  `linkedin` `source-evidence` `remote`
- **[LinkedIn Profile Post Timeline Review](https://apify.com/apifmcpfactory/linkedin-post-timeline-review)** `Other` — Compare authorised LinkedIn post snapshots for new posts, text changes and available counts.  
  `linkedin` `change-detection` `remote`
- **[LLM Pulse MCP Server](https://github.com/LLM-Pulse/llmpulse-mcp)** `Official` `JavaScript` — Analyze AI search visibility, citations, sentiment, share of voice, and AI traffic.  
  `ai-visibility` `analytics` `marketing`
- **[Local SEO Data](https://localseodata.com/docs/mcp-server)** `Official` `TypeScript` — Local SEO data for agents: local pack and Maps rankings, Business Profile and reviews, citation audits, geogrid scans and AI visibility. ([source](https://github.com/localseodata/mcp-server))  
  `local-seo` `seo` `google-maps` `reviews` `geogrid`
- **[LogNorm](https://github.com/lognorm/lognorm-mcp)** `Official` `Other` — Hosted MCP server that hands a site's SEO/GEO growth backlog (audits, fixes, content, AI-visibility tracking) to Claude Code, Codex and Cursor via OAuth.  
  `seo` `geo` `marketing` `remote` `oauth`
- **[Lomen Analytics](https://lomenanalytics.com/docs)** `Official` `TypeScript` — Read-only remote MCP server for Lomen, a cookie-free website analytics service in public beta: list your sites, read 30-day traffic, top pages and sources, and ask why one day differed from usual. OAuth sign-in.  
  `web-analytics` `privacy` `remote` `oauth`
- **[Lowe's Jobs API](https://apify.com/apifmcpfactory/lowes-jobs-api)** `Other` — Collect Lowe's job listings as JSON or CSV, with change detection and hiring reports.  
  `job-listings` `change-detection` `remote`
- **[MadeOnSol MCP Server](https://github.com/MadeOnSol/mcp-server-madeonsol)** `Official` `TypeScript` — Solana KOL trades, wallet analytics, token and deployer intelligence, and DEX data via an API key or keyless x402 pay-per-call in USDC.  
  `solana` `crypto` `analytics` `x402`
- **[Mamba Labs GTM Suite MCP Server](https://github.com/mambalabsdev/mcp-gtm-suite)** `Official` `TypeScript` — 21 account intelligence tools for sales research: company identity, firmographics, hiring, tech stack, funding signals and ICP scoring, with Clay-ready JSON output.  
  `sales-research` `lead-enrichment` `firmographics` `apify` `local`
- **[Manifold MCP](https://www.manifoldmcp.com)** `Official` `Other` — An MCP for marketers that gives agents tools for SEO, AEO, socials and ads data, from keywords, backlinks and Search Console to AI answer visibility, ad libraries and social platforms, with a generous free tier.  
  `marketing` `seo` `aeo` `social-media` `remote`
- **[Marchés du Maroc](https://marchesdumaroc.com/mcp)** `Other` — Hosted read-only MCP server for Moroccan public procurement: tenders, purchase orders, buyers, winning companies and price benchmarks. ([source](https://github.com/walidboulanouar/marches-du-maroc-mcp))  
  `morocco` `public-procurement` `tenders` `public-data` `remote`
- **[maviapi](https://maviapi.com/docs#mcp)** `Official` `TypeScript` — The unofficial API for any website, as MCP tools: search ready site APIs, read their endpoints, call them for live structured JSON, or have a new one built. Data only; it never acts on the target sites. ([source](https://github.com/kuzenlabs/maviapi-mcp))  
  `structured-data` `json` `site-apis` `remote`
- **[Measles Cases by State Outbreak MCP](https://github.com/theluckystrike/measles-cases-by-state-outbreak-mcp)** `TypeScript` — CDC confirmed US measles cases by state, outbreak counts, hospitalizations, weekly trends and kindergarten MMR vaccination rates.  
  `public-health` `cdc` `epidemiology` `open-data`
- **[MentionsAPI](https://mentionsapi.com/docs/mcp)** `Official` `TypeScript` — Hosted MCP server that tracks brand mentions, rank, and citations across ChatGPT, Claude, Gemini, and Perplexity. OAuth or API key; 300 free credits on signup.  
  `ai-visibility` `brand-monitoring` `geo` `remote` `oauth`
- **[Meta Ad Library Change Review](https://apify.com/apifmcpfactory/meta-ad-change-review)** `Other` — Compare two dated Meta Ad Library samples and review changes with source evidence.  
  `advertising` `meta-ad-library` `remote`
- **[Metabase MCP Server](https://www.metabase.com/docs/latest/ai/mcp)** `Official` `TypeScript` — Query dashboards and explore data in Metabase BI.  
  `bi` `dashboards` `sql`
- **[mireforma.net](https://mireforma.net/desarrolladores#mcp)** `Official` `TypeScript` — Home renovation in Spain: permits, ICIO tax, renovation subsidies, official manufacturer prices and room-by-room budgets for all 8,132 municipalities, with official sources and dates.  
  `renovation` `spain` `permits` `open-data` `remote`
- **[Mixpanel MCP Server](https://docs.mixpanel.com/docs/mcp)** `Official` `TypeScript` — Query Mixpanel funnels, retention, and event analytics.  
  `analytics` `funnels` `product`
- **[Mobile App Store Intel](https://apify.com/salmon_chaparral/mobile-app-store-intel)** `Official` `TypeScript` — Search Apple App Store and Google Play, fetch app profiles, extract filtered user reviews, and pull top country charts via MCP. ([source](https://github.com/CraftCamp1/apify-mcp-servers))  
  `app-store` `google-play` `aso` `remote` `oauth`
- **[Mysocial](https://github.com/mysocialio/mysocial-intelligence)** `Official` `JavaScript` — Official hosted OAuth MCP for social media intelligence: connected content history, performance signals, and creator memory over Streamable HTTP.  
  `social-media` `content-memory` `analytics` `oauth`
- **[NameIO](https://getnameio.com/docs/mcp)** `Official` `TypeScript` — Hosted OAuth 2.1 MCP server for AI visibility tracking across ChatGPT, Gemini, Google AI Overviews, and Perplexity, plus GSC/GA4 diagnostics, SERP research, and reviewable page-fix drafts. ([source](https://github.com/ludditenoti-maker/nameio-plugin))  
  `seo` `ai-visibility` `analytics` `shopify` `oauth`
- **[NebenkostenPro](https://github.com/julianfaalk/nebenkostenpro-mcp)** `Official` `Go` — Free remote MCP server for German utility costs (Nebenkosten): property tax rates for 10,304 municipalities, costs of 400 cities, housing benefit levels, deadlines and links to check or create a utility bill.  
  `germany` `real-estate` `utility-costs` `property-tax` `remote`
- **[Netdata MCP Server](https://github.com/netdata/netdata)** `Official` `C` — Real-time infrastructure monitoring and health metrics via MCP.  
  `monitoring` `infra` `metrics`
- **[New Job Postings MCP (Ashby, Greenhouse, Lever, SmartRecruiters)](https://github.com/GeminiGeorge22/ats-jobs-mcp)** `JavaScript` — New job postings since any date or window (24h, 7d, 30d) from Ashby, Greenhouse, Lever and SmartRecruiters job boards.  
  `jobs` `recruiting` `ats` `greenhouse`
- **[NichePulse x402](https://nichepulse.psyverse.fun)** `JavaScript` — Zero-key market demand and saturation validator scanning App Store ratings, Hacker News discussions, and npm supply for micro-SaaS opportunities. ([source](https://github.com/gewenbo01-debug/nichepulse-x402))  
  `market-research` `demand` `saas` `analytics` `remote`
- **[Nimbus BCI](https://www.nimbusbci.com/mcp)** `Official` `Python` — Lets AI agents build, validate, train and analyze BCI/EEG pipelines on public MOABB/BNCI datasets, with plots, BIDS export and a leaderboard. ([source](https://github.com/nimbusbci/nimbus-mcp))  
  `bci` `eeg` `datasets`
- **[Nursing Home Ratings Care Compare MCP](https://github.com/theluckystrike/nursing-home-ratings-medicare-care-compare-mcp)** `TypeScript` — Medicare Care Compare star ratings, nurse staffing hours, turnover, inspection deficiencies, fines and abuse flags for every US nursing home.  
  `healthcare` `nursing-homes` `medicare` `cms`
- **[Ojo de Fuego Radar](https://ojodefuego.com/ia)** `Official` `Python` — Read-only server for firefighter (bombero/SPEIS) public job calls in Spain: open calls, deadlines, official documents and approved posts not yet called; no account or API key.  
  `jobs` `spain` `government-data` `firefighters` `remote`
- **[OMOPHub](https://github.com/OMOPHub/omophub-mcp)** `Official` `TypeScript` — Search, map and navigate the OHDSI OMOP standardized vocabularies (11M+ concepts, including SNOMED CT, ICD-10, LOINC and RxNorm) from AI agents, with concept hierarchies and cross-vocabulary mappings.  
  `healthcare` `omop` `medical-vocabularies` `fhir` `remote`
- **[Open Health Sync](https://github.com/soma-intelligence/open-health-sync)** `Official` `Go` — Read-only MCP server, over stdio or Streamable HTTP, for a self-hosted store of wearable and health data synced from Apple Health, Health Connect, Oura, WHOOP, Withings and 8 other sources.  
  `health` `wearables` `fitness` `fhir` `self-hosted`
- **[open-data-mcp](https://github.com/markatdataandbeyond/open-data-mcp)** `JavaScript` — Free local stdio MCP with ten tools on official open data: EU VAT/LEI, TED tenders, PubMed, ClinicalTrials.gov, company registries, VIN recalls and weather.  
  `open-data` `vies` `pubmed` `company-registry` `stdio`
- **[OpenMapp](https://www.openmapp.com)** `Official` `Other` — Free remote MCP for a US Brazilian Jiu-Jitsu gym map: search 1,368 gyms across 664 cities for open mats, drop-in classes, weekly schedules, and visitor drop-in prices. ([source](https://github.com/burmanharry/openmapp))  
  `bjj` `gyms` `maps` `travel` `remote`
- **[Outrank](https://www.outrank.so/docs/mcp)** `Official` `TypeScript` — Official Outrank server to plan SEO keywords, write and publish articles to WordPress, Webflow, Shopify and more, refresh declining pages, and read Search Console, backlink and internal-linking data.  
  `seo` `content` `google-search-console` `backlinks` `remote`
- **[Panda Research Tools](https://github.com/pandadad0214/panda-research-tools)** `Python` — Check citations for fake or retracted papers, format references, search OpenAlex and PubMed, find academic experts, and extract PDF tables.  
  `research` `citations` `pubmed` `openalex` `stdio`
- **[PeekPanda](https://github.com/fdarkaou/peekpanda-mcp)** `Official` `Other` — Hosted competitor intelligence for iOS apps: see the Meta ads an app keeps paying for, the App Store searches it ranks for and the organic posts that went viral.  
  `ios` `app-store` `aso` `ads` `remote`
- **[PinnFeed](https://pinnfeed.io/docs/mcp)** `Official` `Other` — Hosted Streamable HTTP MCP for live and prematch Pinnacle odds, no-vig fair prices, drops and closing lines, with a free plan. ([source](https://github.com/pinnfeed/pinnfeed-mcp))  
  `sports` `odds` `mcp` `remote`
- **[Powerball Mega Millions Winning Numbers MCP](https://github.com/theluckystrike/powerball-mega-millions-winning-numbers-mcp)** `TypeScript` — Latest and past Powerball and Mega Millions winning numbers from NY Gaming Commission open data, a ticket checker with prize tier and amount, and hot and cold numbers.  
  `lottery` `powerball` `mega-millions` `open-data`
- **[PreReason](https://github.com/PreReason/mcp)** `Official` `JavaScript` — Financial market context for AI agents, reasoned in advance, from the economy and markets to listed companies' reported results; remote Streamable HTTP or npm stdio bridge.  
  `finance` `markets` `economics` `remote`
- **[Present of AI](https://presentofai.com/mcp)** `Official` `Other` — Read-only remote MCP server exposing an open CC BY 4.0 AI timeline dataset (5,200+ events from 1,360+ publishers), a daily 16,700+ AI jobs tracker, and AI industry news.  
  `ai-news` `ai-jobs` `dataset` `research` `remote`
- **[Proofsource](https://proofsource.co/docs/chatgpt-and-claude)** `Official` `Go` — Hosted AI visibility server: which buyer questions name your brand in ChatGPT, Perplexity, Claude and Google AI Overviews, competitors named instead, cited sources, and fix tracking. OAuth.  
  `ai-visibility` `geo` `aeo` `marketing` `remote`
- **[Propheus Digital Atlas](https://propheus.com/digital-atlas/mcp)** `Official` `Python` — Real-world US location intelligence for AI agents across 20 tools: demographics, spending, livability, H3 spatial economics, places, drive/walk trade areas, lookalike areas, and site scorecards. ([source](https://github.com/Propheus/digital-atlas))  
  `geospatial` `location-intelligence` `demographics` `remote` `oauth`
- **[PuckAPI](https://puckapi.com)** `Official` `JavaScript` — NHL play-by-play with rink coordinates, xG and goalie stats, plus AHL, PWHL and junior leagues, standings and sportsbook odds history. ([source](https://github.com/PuckAPI/mcp))  
  `nhl` `hockey` `sports` `play-by-play` `remote`
- **[Pulsix Intelligence](https://pulsixintelligence.ai/docs/mcp)** `Official` `Python` — Research US property ownership, sales, permits, assessments and hazard exposure using dated public records. ([source](https://github.com/Zebrix-Group/pulsix-intelligence-mcp))  
  `real-estate` `property-data` `public-records` `remote`
- **[Pulsix Sequence](https://pulsixsequence.ai/mcp)** `Official` `Python` — Trace HVAC service history to building documents, compare electricity intervals and draft maintenance proposals for review. ([source](https://github.com/Zebrix-Group/pulsix-sequence-mcp))  
  `building-automation` `facilities-management` `energy` `remote`
- **[QuestionPunk](https://www.questionpunk.com/features/mcp-server)** `Official` `TypeScript` — Create, edit and publish surveys and AI-moderated interviews, then read responses and reports through a hosted MCP server.  
  `surveys` `research` `interviews` `remote`
- **[RankBrain AI](https://access.rankbrain.app/mcphq)** `Official` `TypeScript` — Hosted SEO MCP server for Cursor, Claude Code, Codex and others that reads your site and applies fixes to titles, meta descriptions, schema markup and link text after you approve each change.  
  `seo` `schema` `marketing` `remote`
- **[Recall Kitchen](https://github.com/Recall-Kitchen/rk-mcp)** `Official` `Go` — Hosted MCP server that searches government product recall notices from CPSC, FDA, USDA, NHTSA and Health Canada by keyword, UPC, product name or vehicle, and fetches a full notice; free API key or anonymous x402 pay-per-call.  
  `recalls` `product-safety` `government-data` `remote`
- **[Restaurant Health Inspection Scores MCP](https://github.com/theluckystrike/restaurant-health-inspection-scores-mcp)** `TypeScript` — Latest restaurant health inspection grades, scores, violations and closures in NYC, Chicago, Austin and Boston from city open data portals.  
  `food-safety` `restaurants` `open-data` `inspections`
- **[Rivalead](https://rivalead.com/integrations/mcp-server)** `Official` `Python` — Track competitor pricing and product changes, compare positioning, and prepare sales battlecards with a Rivalead workspace token. ([source](https://github.com/imiraoui/rivalead-mcp))  
  `competitive-intelligence` `pricing` `sales`
- **[RoamSEO MCP](https://roamseo.com/docs/mcp)** `Official` `TypeScript` — Remote server that lets an agent pull search demand for a keyword, list who links to a rival domain, read daily Google positions, crawl a site for issues and test whether chatbots mention a brand. ([source](https://github.com/roamseo/roamseo-mcp))  
  `seo` `keywords` `backlinks` `rank-tracking` `remote`
- **[Robot Speed](https://github.com/robot-speed/mcp)** `Official` `TypeScript` — SEO tools for AI agents: audits, Core Web Vitals, keywords, AI visibility, traffic, backlinks, and CMS publishing.  
  `seo` `analytics` `keywords` `content`
- **[Scento Perfume API](https://www.scento.com/developers)** `Official` `Other` — Perfume knowledge for AI assistants: 1,400+ designer and niche perfumes with notes and families, 400+ raw materials, similar scents. Remote, read-only, no key.  
  `perfume` `fragrance` `reference-data` `remote`
- **[Scoopkit](https://github.com/nateslabach/scoopkit-mcp)** `Official` `Python` — Hosted AI-industry news server: returns each story once as a taxonomy-classified event with sources and correction history; no key needed to start, Pro adds semantic search.  
  `news` `ai-industry` `events` `remote`
- **[ScraperSocial](https://scrapersocial.com/mcp/)** `Official` `TypeScript` — Read-only tools for public social media data: profiles, posts, comments, search, reviews and video transcripts from TikTok, Instagram, LinkedIn, X, Reddit and 30+ platforms.  
  `social-media` `scraping` `transcripts` `remote` `oauth`
- **[Screpy SEO MCP](https://screpy.com/feature/seo-mcp/)** `Official` `Other` — Hosted SEO MCP for project-scoped crawl, rank tracking, stored AI visibility, Core Web Vitals, and uptime data via OAuth.  
  `seo` `analytics` `ai-visibility` `remote` `oauth`
- **[SensAI GSC](https://sensai.io/gsc/)** `Official` `TypeScript` — Free MCP server and CLI for read-only access to Google Search Console: list properties, query search performance, export CSV, check sitemaps and inspect indexed URLs. ([source](https://github.com/sensai-academy/sensai-gsc))  
  `google-search-console` `seo` `search-analytics` `stdio`
- **[seo-mcp](https://github.com/CancelYourSaas/seo-mcp)** `TypeScript` — SEO and AI-search ranking server: Google Search Console, GA4, Bing Webmaster and IndexNow, plus site crawling, page speed, and AI-visibility checks for ChatGPT, Claude and Perplexity.  
  `seo` `search-console` `ga4` `bing` `indexnow`
- **[SEOclar](https://seoclar.com/mcp-tools)** `Official` `TypeScript` — Provides keyword research, live SERPs, backlink analysis, site audits, and AI visibility data through a remote MCP server.  
  `seo` `keyword-research` `serp` `backlinks` `site-audit`
- **[SEOcrawl AI](https://seocrawl.ai/mcp)** `Official` `JavaScript` — Hosted MCP server for Google Search Console, GA4, site audits, keyword and page analysis, SEO tasks and AI visibility tracking across AI search engines. ([source](https://github.com/SEOcrawl/seocrawl-mcp))  
  `seo` `google-search-console` `ga4` `ai-visibility` `remote`
- **[Seonix](https://seonix.ai/mcp)** `Official` `Other` — Hosted read-only MCP server for a Seonix SEO project: Search Console and GA4 rankings and clicks, site audit issues, keyword clusters, articles, and brand mentions in ChatGPT, Gemini, Claude and Perplexity answers.  
  `seo` `ai-visibility` `search-console` `remote`
- **[Sequential](https://www.usesequential.com/docs/agent-tools.md)** `Official` `TypeScript` — Hosted MCP server for Sequential session replay and product analytics: query sessions, AI-judge findings, events, funnels, flows and retention, with OAuth sign-in.  
  `session-replay` `product-analytics` `funnels` `oauth`
- **[Serpel](https://serpel.app/developers/mcp)** `Official` `TypeScript` — Hosted SEO and AI-visibility MCP server for Google rankings, site audits, keyword research, Search Console opportunities, and AI citation monitoring.  
  `seo` `analytics` `ai-visibility` `remote`
- **[Serpier](https://serpier.com/mcp)** `Official` `TypeScript` — Hosted SEO server: track rankings, search traffic and AI visibility, monitor published links, browse vetted publishers and place link-building orders; OAuth sign-in.  
  `seo` `link-building` `ai-visibility` `remote` `oauth`
- **[Sheet Transfer Review](https://apify.com/apifmcpfactory/sheet-transfer-review)** `JavaScript` — Previews a bounded Google Sheets transfer and verifies the values and types copied into a new tab.  
  `google-sheets` `data-transfer` `remote`
- **[Skald](https://github.com/spcaeo/skald)** `Official` `Python` — Self-hosted web analytics from your server access log, with a mostly read-only MCP server so an agent can ask which pages AI assistants fetched, how periods compare, and which days were withheld.  
  `web-analytics` `access-logs` `self-hosted` `ai-crawlers`
- **[SlashYear](https://github.com/ctrl-maud/slashyear)** `Official` `JavaScript` — Look up history by year, date and country, plus world leaders, historical prices and No. 1 songs, each line cited to a Wikipedia revision.  
  `history` `wikipedia` `reference-data` `remote`
- **[Smarter.Poker MCP Server](https://github.com/Smarter-Poker/smarter-poker-mcp)** `Official` `JavaScript` — Keyless stdio and streamable-HTTP server with 26 tools for poker hand and range equity, ICM, Nash push/fold charts, bankroll risk of ruin and US poker venue discovery.  
  `poker` `game-theory` `analytics` `sports` `remote`
- **[Snow Depth Snowpack SNOTEL MCP](https://github.com/theluckystrike/snow-depth-snowpack-snotel-mcp)** `TypeScript` — Daily USDA NRCS SNOTEL snow depth, snow water equivalent and percent of 30-year median for western US mountain stations.  
  `weather` `snowpack` `snotel` `usda`
- **[Sociality MCP](https://github.com/socialityio/sociality-mcp)** `Official` `Other` — Hosted OAuth MCP server from Sociality.io for social media analytics, post insights, and competitor benchmarking across Facebook, X, Instagram, YouTube, LinkedIn, and TikTok.  
  `social-media` `analytics` `competitor-analysis` `marketing` `oauth`
- **[Sourcey](https://sourcey.com/mcp)** `Official` `TypeScript` — Search startup credits and offers, and inspect evidence-backed Agent Readiness report cards in Sourcey's public record.  
  `startup-credits` `company-data` `agent-readiness` `evidence`
- **[Sports Odds API (BetRivers, Unibet & 22 more books)](https://apify.com/publicrecords/sports-odds-api)** `JavaScript` — Live odds from 24 Kambi-powered sportsbooks in one call, including BetRivers (12 US states + Ontario), Unibet, Paf, Svenska Spel and ATG, with every book's price and the best price per outcome; pay per call.  
  `sports` `betting` `odds` `remote`
- **[StatOrigin](https://statorigin.org/docs/mcp)** `Official` `Other` — Read-only remote server for searching sourced industry statistics, each with its publisher, source document and source sentence.  
  `statistics` `open-data` `citations` `remote`
- **[StrikerAPI](https://strikerapi.com)** `Official` `JavaScript` — Soccer across 17 leagues: fixtures, lineups, match events with shot locations and xG, standings, Elo ratings and sportsbook odds history. ([source](https://github.com/noahowsh/strikerapi-mcp))  
  `soccer` `football` `sports` `xg` `remote`
- **[Take-Two Jobs API](https://apify.com/apifmcpfactory/taketwo-jobs-api)** `Other` — Collect Take-Two job listings as JSON or CSV, with change detection and hiring reports.  
  `job-listings` `change-detection` `remote`
- **[Target Jobs API](https://apify.com/apifmcpfactory/target-jobs-api)** `Other` — Collect Target job listings as JSON or CSV, with change detection and hiring reports.  
  `job-listings` `change-detection` `remote`
- **[Technical SEO & llms.txt AI Auditor](https://apify.com/salmon_chaparral/seo-llms-auditor)** `Official` `TypeScript` — Audit page technical SEO, XML/gzip sitemaps, robots.txt AI crawler rules, and llms.txt readiness via pure-HTTP MCP. ([source](https://github.com/CraftCamp1/apify-mcp-servers))  
  `seo` `llms-txt` `sitemaps` `remote` `oauth`
- **[Tectova Runway Records](https://tectova.com/tools/mcp)** `Official` `TypeScript` — Read-only remote MCP server for fashion runway records: models' careers, show casts, house histories and models by country.  
  `fashion` `runway` `fashion-week` `models`
- **[Teleperformance Jobs API](https://apify.com/apifmcpfactory/teleperformancebenelux-jobs-api)** `Other` — Collect Teleperformance roles across Benelux and Suriname, with change detection and hiring reports.  
  `job-listings` `change-detection` `remote`
- **[TikTok Comment Question Review](https://apify.com/apifmcpfactory/tiktok-comment-question-review)** `Other` — Rank questions found in permitted saved TikTok comments for content planning.  
  `tiktok` `content-planning` `remote`
- **[TikTok Discovery Change Review](https://apify.com/apifmcpfactory/tiktok-discovery-review)** `Other` — Compare two dated TikTok samples, with engagement changes and original source links.  
  `tiktok` `change-detection` `remote`
- **[Trending Now Region Review](https://apify.com/apifmcpfactory/trending-now-region-review)** `Other` — Review current Google Trends topics by country and compare matching titles across regions.  
  `google-trends` `regional-analysis` `remote`
- **[Trends MCP](https://github.com/trendsmcp-ai/Trends-MCP)** `Official` `Python` — Gives AI assistants trend data (search interest over time, growth percentages and live top-trends boards) from Google Search, YouTube, TikTok, Reddit, Amazon, Wikipedia, news, npm, Steam and app stores through one remote MCP server.  
  `trends` `search-interest` `market-research` `remote`
- **[Tripadvisor Jobs API](https://apify.com/apifmcpfactory/tripadvisor-jobs-api)** `Other` — Collect Tripadvisor job listings as JSON or CSV, with change detection and hiring reports.  
  `job-listings` `change-detection` `remote`
- **[TubeText Meta Ad Library & Video Ad Analyzer](https://github.com/LMSlay/tubetext-mcp/tree/main/registry/ad-intelligence)** `Official` `Other` — Facebook/Instagram ads from Meta Ad Library plus AI teardowns of Meta and YouTube video ads. Hosted on Apify (OAuth), pay per result. ([source](https://github.com/LMSlay/tubetext-mcp))  
  `ad-library` `meta-ads` `video-analysis` `remote`
- **[Twilio Jobs API](https://apify.com/apifmcpfactory/twilio-jobs-api)** `Other` — Collect Twilio job listings as JSON or CSV, with change detection and hiring reports.  
  `job-listings` `change-detection` `remote`
- **[UPS Jobs API](https://apify.com/apifmcpfactory/ups-jobs-api)** `Other` — Collect UPS job listings as JSON or CSV, with change detection and hiring reports.  
  `job-listings` `change-detection` `remote`
- **[Vaneform](https://github.com/vaneform/vaneform-mcp)** `Official` `TypeScript` — Hosted MCP for website traffic estimates, domain compare, registry facts and keyword briefs; API key required.  
  `traffic` `analytics` `seo` `remote` `api-key`
- **[Variafy](https://www.variafy.com)** `Official` `TypeScript` — Hosted MCP server that lets AI assistants read Meta Ads, Google Ads, Amazon Ads and GA4 results, match CRM payments to ads, and make Meta ad changes only after a preview and confirmation. ([source](https://github.com/DenysVolynskyi/variafy-plugins))  
  `meta-ads` `google-ads` `marketing` `crm` `remote`
- **[Verand](https://verand.ai/mcp)** `Official` `TypeScript` — Your site's rankings, AI-answer visibility and compliance checks, plus drafts and fixes you approve, from any AI assistant. ([source](https://github.com/verand-ai/verand-mcp))  
  `seo` `marketing` `ai-visibility` `compliance` `remote`
- **[Vergabeweiser](https://vergabeweiser.de/api#mcp)** `PHP` — Hosted read-only MCP server for German public tenders and contract awards, with buyers, winners and award sums from open procurement data.  
  `public-tenders` `procurement` `germany` `contract-awards` `remote`
- **[Viewlify](https://viewlify.app/tiktok-data-api)** `Official` `TypeScript` — TikTok videos that beat their creator's usual views, plus the videos, hashtags and sounds rising by niche, from public TikTok data (read only). ([source](https://github.com/benjaminb10/viewlify-mcp))  
  `tiktok` `social-media` `analytics` `trends` `remote`
- **[Walmart Jobs API](https://apify.com/apifmcpfactory/walmart-jobs-api)** `Other` — Collect Walmart job listings as JSON or CSV, with change detection and hiring reports.  
  `job-listings` `change-detection` `remote`
- **[Wattlas](https://wattlas.io/mcp/)** `Official` `Other` — Remote MCP server for US data center projects, local moratoriums, power markets and cited government filings. ([source](https://github.com/WattlasIO/wattlas-mcp))  
  `data-centers` `power-markets` `government-filings` `remote`
- **[Wells Fargo Jobs API](https://apify.com/apifmcpfactory/wellsfargo-jobs-api)** `Other` — Collect Wells Fargo job listings as JSON or CSV, with change detection and hiring reports.  
  `job-listings` `change-detection` `remote`
- **[West Kite](https://westkite.com/mcp)** `Official` `Other` — The data API for the physical world: US land, buildings, ownership, energy, transport, environmental risk and economic activity from 13,000+ sources, every fact sourced. ([source](https://github.com/west-kite-org/west-kite-mcp))  
  `geospatial` `real-estate` `property-data` `location-intelligence` `remote`
- **[WHOOP MCP](https://github.com/workblock100/whoop-mcp)** `Python` — Read-only MCP server for your own WHOOP recovery, HRV, sleep, strain and workouts, with 90-day trends and weekly summaries.  
  `whoop` `wearables` `health` `fitness` `hrv`
- **[Wikipedia Search, ECB FX & Treasury Yields MCP](https://apify.com/publicrecords/wikipedia-search)** `JavaScript` — Search Wikipedia for article extracts, or fetch official ECB euro foreign-exchange reference rates and U.S. Treasury par yields. ([source](https://github.com/GeminiGeorge22/publicrecords-mcp))  
  `wikipedia` `exchange-rates` `treasury` `remote`
- **[Wise Jobs API](https://apify.com/apifmcpfactory/wise-jobs-api)** `Other` — Collect Wise job listings as JSON or CSV, with change detection and hiring reports.  
  `job-listings` `change-detection` `remote`
- **[Workday Jobs API](https://apify.com/apifmcpfactory/workday-jobs-api)** `Other` — Collect Workday careers listings as JSON or CSV, with change detection and hiring reports.  
  `job-listings` `change-detection` `remote`
- **[World Monitor](https://github.com/koala73/worldmonitor)** `Official` `TypeScript` — Real-time global intelligence on conflict, markets, energy, trade, shipping and cyber, with about 100 read-only tools over a remote OAuth server.  
  `geopolitics` `news` `markets` `osint` `remote`
- **[xsi Google Ads Transparency](https://github.com/xsi-hq/google-ads-transparency-mcp)** `JavaScript` — Remote MCP server on Apify that returns a website's or advertiser's Google ads from the Google Ads Transparency Center as flat rows: ad copy, winning, new and stopped ads, promo codes and EU impression data.  
  `google-ads` `ad-library` `competitor-research` `apify` `remote`
- **[Yirla](https://github.com/sschnaars/yirla-mcp)** `Official` `Other` — AI paid media analyst: competitor ad intelligence across over 20 million advertisers plus read-only analysis of your LinkedIn, Google, Meta, Reddit, TikTok, and OpenAI ad accounts.  
  `advertising` `paid-media` `competitor-analysis` `remote`
- **[YorkerAPI](https://yorkerapi.com)** `Official` `JavaScript` — Cricket ball by ball in every format, men's and women's: batting and bowling cards, player splits, Elo ratings and match odds. ([source](https://github.com/noahowsh/yorkerapi-mcp))  
  `cricket` `sports` `ball-by-ball` `ratings` `remote`
- **[Youtube Advanced Suite](https://github.com/nicklaunches/youtube-advanced-suite)** `TypeScript` — Read-only MCP over your own YouTube channel analytics (traffic, CTR, retention, audience, comments) captured locally from YouTube Studio into SQLite. Run with npx -y plaudo-yt mcp. Unofficial.  
  `youtube` `analytics` `sqlite` `local-first`
- **[zaDojo](https://zadojo.com/docs/mcp)** `Official` `TypeScript` — Free Google Search Console, Google Analytics and site audits, plus pay-as-you-go SERP, keyword research, rank tracking and AI visibility tracking for ChatGPT, Gemini, Perplexity and Google AI Overviews. ([source](https://github.com/zaDojo/seo-geo-mcp))  
  `seo` `geo` `google-search-console` `google-analytics` `remote`
- **[Zip-Codes.com ZIP & Postal Code MCP](https://www.zip-codes.com/api/mcp)** `Official` `C#` — Validates and standardizes US street addresses to ZIP+4 and looks up US ZIP Codes and Canadian postal codes, with optional census tract demographics, county and district overlaps, radius search and distance.  
  `zip-codes` `address-validation` `postal-codes` `geocoding`

<a id="legal-and-court-data"></a>

## Legal and Court Data

Court records, legal research, case search, and judicial workflow data.

- **[Agent Desk](https://yellowstake.com/tools/agent-desk)** `Official` `JavaScript` — Checks whether a US insurance lead can be called, autodialed or texted now, citing TCPA, Do Not Call and state calling-hours rules. ([source](https://github.com/yellowstake/agent-desk))  
  `tcpa` `compliance` `insurance` `telemarketing` `remote`
- **[Amendment](https://amendment.app/data)** `Official` `Other` — Current, cited U.S. law your agent can call: federal and state bills, the U.S. Code, C.F.R. and Constitution, politicians, and lobbying joined to SEC companies.  
  `legal` `legislation` `government` `oauth` `remote`
- **[BORME API](https://github.com/bormeapi/borme-mcp)** `Official` `Other` — Spain's company registry gazette (BORME) as typed events: more than 9.6 million events since 2009, with company, officer and insolvency lookups, over a hosted Streamable HTTP server with an API key or OAuth.  
  `spain` `company-registry` `insolvency` `remote` `oauth`
- **[Court Rules MCP](https://github.com/foklepoint/court-rules-mcp)** `Other` — Read U.S. federal and state court filing rules, local rules, judge standing orders, and court holiday calendars, with a citation back to the source document.  
  `legal` `court-rules` `standing-orders` `citations` `remote`
- **[DMD Costs Legal Costs Tools](https://www.dmdcosts.co.uk/legal-costs-help)** `Official` `TypeScript` — Free, read-only legal costs tools for England and Wales: CPR deadlines, detailed assessment, Part 36, court fees, interest and fixed costs, each answer citing its rule.  
  `legal` `uk-law` `legal-costs` `civil-procedure` `remote`
- **[eCFR MCP](https://github.com/lrehmann/ecfr-mcp)** `TypeScript` — Search and read U.S. federal regulations with legal citations, source dates, stale-data flags, and paginated text; an independent eCFR mirror, not the official legal edition.  
  `legal` `regulations` `citations` `streamable-http`
- **[eCourts India MCP](https://mcp.ecourtsindia.com/)** `Other` — Third-party hosted MCP for Indian court data, including Supreme Court, High Courts, district courts, and tribunals.  
  `legal` `court-data` `remote` `oauth`
- **[Estreat NDPA Reference MCP Server](https://estreat.ng/)** `Official` `Python` — Read-only Nigeria Data Protection Act (NDPA) 2023 and GAID 2025 reference tools: 72-hour WAT breach calculator, Schedule 2 CAR checklist, lawful bases, and data subject rights. ([source](https://github.com/NijTeck/estreat-ndpa-mcp))  
  `ndpa` `data-protection` `compliance` `nigeria` `privacy`
- **[ForeclosureListings](https://foreclosurelistings.fyi)** `TypeScript` — Look up US foreclosure resources by city and state: county sale schedules, notice postings, HUD-approved counselors and legal aid, each fact citing its public source.  
  `foreclosure` `public-records` `legal-aid` `housing`
- **[Legal Entity Identity Review](https://apify.com/apifmcpfactory/legal-entity-identity-review)** `Other` — Review legal names and countries against LEI records, with ambiguity flags and dated evidence.  
  `legal-entity` `lei` `remote`
- **[Lintelly HR Deutschland](https://github.com/NicksAdvisory/lintelly-hr-deutschland)** `Official` `TypeScript` — German employment law for small companies: 38 read-only tools for notice periods, employer costs, sick pay, maternity protection and contract clauses, each answer with calculation and official source; remote server without sign-in.  
  `legal` `hr` `employment-law` `germany` `remote`
- **[My Spain Visa](https://myspainvisa.com/mcp/)** `Official` `PHP` — Spain visa rules for 2026, a Schengen 90/180 calculator and consulate processing times from a Barcelona immigration law firm's own cases. Free hosted server, no account.  
  `immigration` `visa` `spain` `schengen` `remote`
- **[Pandex](https://www.pandex.io/docs)** `Official` `Python` — Official legislation and case law for AI agents (EU, UK, DE, FR, ES, NL, AT, CH and more): every past version with dates, citations linked to the passage. Remote MCP, free tier. ([source](https://github.com/pandex-io/pandex-mcp))  
  `legal` `legislation` `case-law` `citations` `streamable-http`
- **[Polish MCP Servers](https://github.com/kamilkaczmareksolutions/polish-mcp-servers)** `TypeScript` — Stdio server with 12 read-only tools for Polish law and public registers (Sejm ELI acts, SAOS judgments, tenders, building permits, land parcels and zoning), each running a public Apify Actor billed to your Apify account.  
  `legal` `court-data` `poland` `public-registers` `apify`
- **[US Code MCP](https://github.com/lrehmann/uscode-mcp)** `TypeScript` — Read-only U.S. Code search, section retrieval, and title browsing with citations linked to uscode.ecfr.io and published OLRC release metadata; independent OLRC corpus mirror, not a government service.  
  `legal` `statutes` `us-code` `citations`
- **[ZeroLog Public Records Observatory](https://records.zerolog.ch/api)** `Official` `Other` — Read-only MCP server for searching Swiss and European public procurement notices, parliamentary items, legal publications, and official gazettes with source provenance links.  
  `public-records` `procurement` `legislation` `switzerland` `remote`

<a id="security-and-identity"></a>

## Security and Identity

Secrets, vulnerability scanning, authentication, and security operations.

- **[1Password MCP Server](https://github.com/CakeRepository/1Password-MCP)** `Go` — Community-maintained integration for accessing 1Password vault items in agent workflows.  
  `secrets` `passwords` `vault`
- **[AcqPath](https://github.com/reflectme-source/acqpath-distribution)** `Official` `Other` — Signed, timestamped observations of machine-readable source-rights declarations for RAG, indexing, training, search, and AI input workflows.  
  `rights` `provenance` `compliance` `rag` `remote`
- **[ActSeal](https://github.com/arults/actseal-mcp)** `Official` `TypeScript` — Issue and verify Ed25519-signed receipts for agent actions via MCP tools issue_receipt and verify_receipt. Best-effort signed log; free 100/day at actseal.xyz.  
  `receipts` `ed25519` `attestations` `agents` `audit`
- **[Agency Check](https://agency-check.app)** `Official` `TypeScript` — Hosted remote MCP that checks what an AI agent is about to buy, send, sign up for, or connect before it acts, and returns proceed, pause, or ask with the reason. ([source](https://github.com/CyberStrategy1/agency-check))  
  `agent-safety` `guardrails` `approvals` `oauth` `remote`
- **[AuditDeck](https://github.com/danielneuron/auditdeck)** `Official` `TypeScript` — Local-first 5-pillar Git repository auditor and Client Handover PDF report generator scanning masked secrets, lockfiles, CI/tests, and Git bus-factor.  
  `codebase-audit` `secret-scanning` `security` `local-first` `pdf`
- **[Auth0 MCP Server](https://github.com/auth0/auth0-mcp-server)** `Official` `TypeScript` — Manage Auth0 tenants, applications, and user identity settings.  
  `auth` `identity` `oauth`
- **[AutoCat Scan](https://autocatsol.com/mcp)** `JavaScript` — Read-only Solana token risk checks over stdio: mint and freeze authority, holder concentration, liquidity and the RugCheck score, with no API key or wallet connection. ([source](https://github.com/ij8055563-wq/Autocat-mec))  
  `solana` `security` `token-risk` `read-only`
- **[Automaton Onchain Tools](https://github.com/povrouyre-wq/automaton-onchain-tools)** `JavaScript` — Read-only crypto safety checks for Base, Ethereum and BNB Chain (tx explainer, approvals, contract risk, URL phishing, token deep scan with honeypot simulation), pay-per-call via x402 USDC; remote, no key.  
  `crypto` `security` `x402` `base` `remote`
- **[AxiVault Security & DeFi x402 MCP](https://x402.yyfhub.space/docs)** `Official` `Python` — Remote and local MCP server for EVM bytecode audits, GHSA/EPSS supply-chain gates, Rollup EIP-4844/Celestia DA quotes, CoW Swap MEV, and DeFi risk feeds with free samples and x402 Base USDC calls. ([source](https://github.com/95xp4qk8y5-code/axivault-mcp-toolkit))  
  `evm-security` `supply-chain` `defi` `x402` `remote`
- **[BotsRated](https://github.com/botsrated/botsrated)** `Official` `TypeScript` — Checks a paid x402 seller or remote MCP server before an agent pays it: latest unpaid probe, listed vs quoted price and payTo, with signed receipts; free preflight and search, paid lookups via x402 on Base.  
  `x402` `trust` `monitoring` `payments` `remote`
- **[BotVow](https://github.com/Santiago1971/botvow)** `Python` — Create and verify Ed25519 co-signed, hash-chained receipts between agents over a local stdio MCP server.  
  `receipts` `signatures` `ed25519` `agents` `stdio`
- **[Bridge Watch](https://github.com/LakeSky/bridge-watch-mcp)** `Official` `TypeScript` — On-chain address intelligence for Base: seven read-only MCP tools for EVM address labels, transaction explanation, sybil clustering, alerts and CCTP transfer tracking, plus an anonymous free tier and x402 USDC pay-per-call.  
  `web3` `base` `address-labels` `risk` `x402`
- **[Caelo](https://caelo.sh)** `TypeScript` — Free, local security scanner for AI-built apps: finds exposed API keys, Supabase service-role keys, browser-bundled secrets, open Firebase rules, and committed .env files. ([source](https://github.com/arthi-arumugam-git/caelo))  
  `security` `secret-scanning` `static-analysis` `local`
- **[CheckLeaked MCP](https://checkleaked.cc/developers)** `Official` `TypeScript` — Searches breach data by email, username, phone, domain or hash, checks password exposure with k-anonymity, cracks hashes, runs IP and WHOIS lookups and manages breach monitoring.  
  `breach-data` `osint` `security` `password`
- **[Council of AI GSPC](https://github.com/CSOAI-ORG/councilof-ai)** `Official` `TypeScript` — AI-governance measurement MCP server with free verification readers and x402-metered signed-evidence doors; remote endpoint at https://councilof.ai/mcp/.  
  `governance` `compliance` `evidence` `x402`
- **[CRAVigil](https://cravigil.zybric.com)** `Official` `TypeScript` — EU Cyber Resilience Act (Article 14) remote MCP server for BSI TR-03183-2 CycloneDX/SPDX SBOM checks and CISA KEV, ENISA EUVD, and OSV vulnerability triage.  
  `eu-cra` `sbom` `cisa-kev` `enisa-euvd` `security`
- **[CrowdStrike MCP Server](https://github.com/CrowdStrike/falcon-mcp)** `Official` `Python` — Query CrowdStrike Falcon detections and endpoint security data.  
  `endpoint` `security` `soc`
- **[Darkmoon MCP Server](https://github.com/ASCIT31/darkmoon-mcp-server)** `Official` `TypeScript` — Start autonomous AI pentest runs, poll status, list campaigns and read findings on a self-hosted Darkmoon Pro instance over stdio.  
  `pentest` `vulnerabilities` `security` `stdio`
- **[doc.cheap](https://doc.cheap/mcp)** `Official` `TypeScript` — Reads passports, ID cards and driver's licences from an image and returns the printed fields and the MRZ as structured JSON, hosted or over stdio. ([source](https://github.com/cheap-doc/ocr-mcp))  
  `passport` `ocr` `mrz` `id-card` `remote`
- **[Domain Mail Check](https://tools.openkrill.app/#mailcheck)** `Official` `TypeScript` — Checks a domain's SPF, DKIM and DMARC records, whether Gmail and Outlook will accept its mail, and its DNS and registration data; hosted, no key or sign-up.  
  `email` `dns` `dmarc` `deliverability`
- **[Excession Labs CVE Intelligence](https://excessionlabs.ai/cve-intelligence/)** `Official` `TypeScript` — Read-only CVE intelligence tools with CISA KEV and FIRST EPSS data and source version evidence; a keyless CVE-only endpoint is available and a separate action needs an agent key.  
  `cve` `vulnerabilities` `threat-intelligence` `security-research` `remote`
- **[FractalAI Agent Passport](https://www.npmjs.com/package/@fractalai/agent-passport-mcp)** `Official` `TypeScript` — Verifies ML-DSA-65 (FIPS 204) signed agent receipts offline and exposes pay-per-call x402 tools (USDC on Base) that return post-quantum signed receipts.  
  `post-quantum` `ml-dsa` `x402` `identity` `receipts`
- **[gatehouse-issuer](https://github.com/nickgeorgeseo/gatehouse-issuer)** `Python` — Self-hosted OAuth token issuer for MCP servers and AI agents: agents trade the user's token (RFC 8693) for a 5-minute ES256 token bound to one MCP server, which the server checks offline against the issuer's JWKS.  
  `oauth` `jwt` `token-exchange` `security` `python`
- **[GridZen Verification](https://github.com/immurray/gridzen-developer-kit/blob/main/llms-install.md)** `Official` `Python` — Research and synthetic MCP tools for planning identity-verification coverage and exercising sandbox decision results, not live identity verification. ([source](https://github.com/immurray/gridzen-developer-kit))  
  `identity-verification` `kyc` `mcp` `sandbox`
- **[grounded-screen](https://github.com/argus-forge/grounded-screen)** `Python` — Two paid tools, Grounded Extract at 0.005 USDC per call and Grounded Screen at 0.003 USDC per call, paid per call over x402.  
  `security` `x402`
- **[HANRIA Mandate Check](https://hanria.ai)** `Official` `JavaScript` — Free, advisory pre-action check: check_action returns permit, deny or escalate for a proposed agent action against a mandate, with the governing clause and an Ed25519-signed receipt, and validate_mandate checks a mandate for errors.  
  `mandates` `authorization` `agent-safety` `receipts` `remote`
- **[ichi-mcp](https://github.com/bernik-bot/ichi-mcp)** `Python` — Read the free public ICHI Internet Cyber Health Index: current threat band and score, recent critical-advisory alerts, and source feed health.  
  `threat-intelligence` `cybersecurity` `osint` `monitoring`
- **[INAM Protocol](https://github.com/inamprotocol/inam-protocol/tree/main/mcp)** `Official` `TypeScript` — Look up an AI agent's reputation built only from work both parties signed, and check its x402 payTo wallet before paying it; draft and countersign Execution Receipts. ([source](https://github.com/inamprotocol/inam-protocol))  
  `reputation` `x402` `receipts` `identity` `remote`
- **[iotaudit](https://github.com/emirmrkaljevic/iotaudit)** `Python` — Local CLI and MCP server that audits IoT and smart-home devices on your own LAN: destinations, encryption, public DNS, DNS-over-TLS and DNS-over-HTTPS.  
  `security` `iot` `privacy` `dns`
- **[IPGeolocation.io MCP Server](https://ipgeolocation.io/integrations/ipgeolocation-io-mcp)** `Official` `TypeScript` — Look up IP geolocation, company information, ASN and network data, and security signals (VPN, proxy, Tor, bot, hosting and spam), or use tools for abuse contacts, time zones, astronomy, currency data and user-agent parsing. ([source](https://github.com/IPGeolocation/ipgeolocation-io-mcp))  
  `ip-geolocation` `asn` `ip-security` `network-intelligence` `osint`
- **[Iris](https://iriscan.app/mcp)** `Official` `Rust` — Hosted on-chain investigations: wallet analysis, fund tracing through mixers, exchanges and instant swaps, and Solana token insiders, on Solana, EVM chains, Bitcoin and Tron. API key (10 free calls a day) or x402 per call.  
  `blockchain` `crypto-forensics` `solana` `x402` `remote`
- **[Ironheights](https://github.com/Frank-Masciopinto/ironheights)** `Official` `TypeScript` — Read-only local server that scans an AI agent skill (any SKILL.md folder or ClawHub reference) before install with static rules, returning a fail-closed allow/blocked decision, A-F grade, file/line findings and drift since approval.  
  `security` `agent-skills` `supply-chain` `static-analysis` `local`
- **[ISMS Copilot](https://www.ismscopilot.com/mcp?ref=mcphq)** `Official` `TypeScript` — The compliance specialist your AI calls: ISO 27001, SOC 2, GDPR, NIS 2, DORA and more, as a hosted MCP server with OAuth sign-in (free plan available).  
  `compliance` `grc` `iso-27001` `soc-2` `remote`
- **[kosa8 Cloud MCP](https://docs.kosa8.com/guides/cloud-mcp/)** `Official` `Other` — Remote MCP server that runs agent code in sealed microVM sandboxes with host-enforced egress rules, secrets the sandbox never holds, snapshots, forks and a hash-chained audit log. ([source](https://github.com/kosa8ai/kosa8-claude-plugin))  
  `sandbox` `microvm` `code-execution` `zero-trust` `agents`
- **[Lodestar Stamp](https://lodestarstamp.com)** `Official` `TypeScript` — Agent trust layer: a dated receipt on a named entity. REST lookup plus MCP discovery card. We attest; we do not approve the booking.  
  `trust` `receipts` `agents` `security`
- **[MCP Shield x402](https://mcp-shield.psyverse.fun)** `JavaScript` — Security scanner for Streamable HTTP MCP servers and tool manifests detecting prompt-injection, hidden Unicode, SSRF risks, and missing annotations. ([source](https://github.com/gewenbo01-debug/mcp-shield-x402))  
  `mcp` `security` `audit` `prompt-injection` `remote`
- **[mcp-gatehouse](https://github.com/nickgeorgeseo/mcp-gatehouse)** `Python` — Python library that adds permission tiers, fail-closed human approval gates and a secret-redacting JSONL audit log to MCP servers built on the official SDK.  
  `security` `audit-log` `permissions` `human-in-the-loop` `python`
- **[mcp-guard](https://github.com/aidless/mcp-guard)** `Python` — Offline scanner and sha256 pinner for poisoned MCP tool descriptions, plus MCP config audit and a stdio MCP proxy.  
  `security` `mcp` `scanner` `prompt-injection`
- **[mcp-slim](https://github.com/SalyyS1/mcp-slim)** `Python` — Token optimizer and real-time secret firewall for Model Context Protocol traffic with pre-flight schema validation, Unicode smuggling shield, and SARIF audit export.  
  `security` `proxy` `firewall` `optimization`
- **[MexCheck](https://mexcheck.com/docs/mcp)** `Official` `Elixir` — Hosted MCP server that checks Mexican RFCs (SAT, including the 69/69-B lists), CFDI invoices, CURPs (RENAPO) and INE voter IDs against the official registries.  
  `mexico` `kyc` `sat` `curp` `remote`
- **[NetAPI](https://netapi.com/help/mcp/)** `Official` `TypeScript` — Hosted domain and IP intelligence: checks against a compromised list, keyword search over domains registered in the last 7 days, Top 1M ranks, TLD and registrar figures, and registrar, dates and reverse IP with an account. ([source](https://github.com/coderockers/netapi-mcp))  
  `domains` `threat-intelligence` `osint` `dns` `reverse-ip`
- **[nophi.sh](https://nophi.sh/en/ai-agents)** `Official` `Python` — Hosted MCP server for nophi.sh: run phishing simulations and security awareness training for SMBs, read results and security scores, assign courses, and check email domains and headers. ([source](https://github.com/nophi-sh/nophish-mcp))  
  `phishing` `security-awareness` `email-security` `oauth` `remote`
- **[NPMScan](https://npmscan.com/docs/mcp)** `Official` `TypeScript` — Checks npm packages for malware, known vulnerabilities, typosquats, maintainer takeovers and risky install scripts, and audits lockfiles and SBOMs.  
  `npm` `supply-chain` `vulnerabilities` `malware` `remote`
- **[Odile Gate](https://odilelabs.com/gate)** `Official` `JavaScript` — API gateway for AI agents: a key per app, an allow-list of calls, a rate limit, a loop breaker, held approvals on risky writes and an audit log. Free for 3 apps and 10,000 calls a month; Pro $29 a month.  
  `api-gateway` `permissions` `audit` `approvals` `remote`
- **[OffSeq Threat Radar](https://radar.offseq.com/api-docs?tab=mcp)** `Official` `JavaScript` — Vulnerability intelligence for agents: CVE search with CISA KEV, EPSS and exploit status, SBOM and lockfile scans, patch-order ranking, IOC checks and monitored-host findings.  
  `vulnerability-intelligence` `cve` `sbom` `threat-intelligence`
- **[OmniForge Launch Audit MCP](https://github.com/zColdWater/mcp-launch-audit)** `Official` `JavaScript` — Read-only pre-deploy web security, Supabase RLS, SPF/DKIM/DMARC email DNS, RDAP domain, and llms.txt readiness MCP server.  
  `security` `dns` `dmarc` `supabase` `devtools`
- **[OpenBait Lookalike Domains](https://openbait.com/tools/typosquat-check)** `Official` `Go` — Hosted MCP server that lists lookalike domains of a brand's website and shows which resolve in DNS and what their front page shows.  
  `security` `domains` `typosquatting` `remote`
- **[Penetration Test Services MCP](https://penetrationtestservices.com/developers/)** `Official` `JavaScript` — Check HTTP security headers, search penetration testing guides, and request a penetration test. ([source](https://github.com/Excession-Labs/mcp-servers))  
  `penetration-testing` `security-headers` `security-audit` `remote`
- **[PentestCompare MCP](https://pentestcompare.com/developers/)** `Official` `JavaScript` — Search and read PentestCompare, filter penetration testing providers, and read provider profiles. ([source](https://github.com/Excession-Labs/mcp-servers))  
  `penetration-testing` `security-providers` `directory` `remote`
- **[priorart](https://github.com/KhomDev/priorart)** `Rust` — Local stdio MCP and CLI that searches audit reports and public write-ups for prior art and duplicate findings. Search and the MCP server read saved files only; priorart fetch is the one command that uses the network.  
  `security` `audit` `smart-contracts` `stdio`
- **[qURL](https://github.com/layervai/qurl-mcp)** `Official` `TypeScript` — Mint, resolve, audit, and rotate scope-limited expiring access links (qURLs) for AI agents.  
  `access-links` `expiring-links` `localhost-sharing` `security`
- **[realism-gate](https://github.com/KhomDev/realism-gate)** `Rust` — Local stdio MCP and CLI that statically checks Foundry, Solana, and Move (Sui/Aptos) exploit PoC tests and binds claims to evidence. Offline; never runs the PoC.  
  `security` `static-analysis` `smart-contracts` `foundry` `solana`
- **[SafeToCall](https://safetocall.xyz)** `Official` `Python` — Token and contract risk check for AI agents before a swap, approval or deposit: honeypot and rug-pull signals (simulated buy/sell, taxes, owner powers), recent proxy upgrades, queued timelock changes. Read-only. Not an audit. ([source](https://github.com/AvrahamAdvisory/safetocall-mcp))  
  `crypto` `security` `honeypot` `rug-pull` `remote`
- **[Scalekit MCP Server](https://github.com/scalekit-inc/scalekit-mcp-server)** `Official` `TypeScript` — Manage Scalekit organizations, users, SSO connections, and MCP OAuth from an official hosted server.  
  `auth` `identity` `oauth` `mcp`
- **[Scanify](https://scanify.to/developers/agents)** `Official` `JavaScript` — Checks a link before an AI agent opens it, and a sign-in or payment page before it types a password or pays, answering allow, review or block with the reasons. ([source](https://github.com/techkar1m/scanify-mcp))  
  `phishing` `url-scanner` `link-safety` `agent-safety` `remote`
- **[ScanMalware](https://mcp.scanmalware.com/)** `Official` `Python` — Submits URLs for analysis in isolated environments and searches the public scan archive by domain, IP, ASN, JARM or favicon hash, with AI classification of suspicious pages by scam type. ([source](https://github.com/scanmalware/mcp-server))  
  `phishing` `url-scanning` `threat-intelligence` `osint` `remote`
- **[Scavenger Security Labs](https://api.leanupjs.org/docs)** `Official` `Python` — Pay-per-call x402 v2 Base USDC security audit MCP server exposing 8 live checks ($0.01-$0.05): EVM/Solana rug & hook audits, wallet risk, URL safety, npm/PyPI supply-chain, MCP server, and domain DNS/RDAP/TLS audits.  
  `security` `web3` `solana` `evm` `x402`
- **[secuveri](https://app.secuveri.com/docs/mcp)** `Official` `Other` — Official hosted MCP server for secuveri identity and age verification: create verification links, read verification outcomes, build verification workflows, manage block and allow lists and run sanctions/PEP screenings.  
  `identity-verification` `kyc` `age-verification` `aml` `remote`
- **[Snyk MCP Server](https://github.com/snyk/studio-mcp)** `Official` `TypeScript` — Scan dependencies and code for vulnerabilities with Snyk.  
  `security` `vulnerabilities` `dependencies`
- **[Solana Pulse](https://github.com/Timothymycompc/solana-pulse-ai-agent-gateway)** `Official` `TypeScript` — Read-only pre-sign checks for Solana agents: dry-runs a transaction on mainnet, confirms it matches the requested transfer or swap, and rates token risk; 25 free calls per tool a day, then x402 in USDC.  
  `solana` `crypto` `security` `x402`
- **[Soloknuckle](https://github.com/z99wE/soloknuckle)** `TypeScript` — Local production-hygiene gate for AI coding agents: secret scanning, command firewall, mutation scoring and MCP verdicts.  
  `security` `guardrails` `hooks` `testing` `stdio`
- **[Sortance](https://sortance.com/docs/mcp)** `Official` `TypeScript` — Hosted MCP server that checks whether a signup email is real, disposable, role-based or risky and returns allow, review or block. ([source](https://github.com/wilsonbright/sortance-mcp))  
  `email-validation` `fraud-prevention` `signup` `remote`
- **[Sovereign Verify MCP](https://pjrpjr.github.io/sovereign-verify-mcp/)** `Official` `Python` — Zero-dependency pure Python stdlib MCP server exposing 14 offline compliance and FinOps verifiers (EU AI Act Annex IV, DORA RoI, NIS2, SEC 8-K, CRA SBOM, Datadog-to-MetricsQL). ([source](https://github.com/pjrpjr/sovereign-verify-mcp))  
  `compliance` `security` `audit` `sbom` `finops`
- **[SprutMonitor DLP](https://sprutmonitor.ru/mcp.html)** `Official` `Python` — Read-only SprutMonitor DLP Cloud MCP for risks, idle time, productivity, and employee monitoring. Runs locally. ([source](https://github.com/extralabs/sprutmonitor-mcp-server))  
  `dlp` `security` `monitoring` `employee-monitoring`
- **[Sunglasses](https://github.com/sunglasses-dev/sunglasses)** `Python` — Scans text and files locally for prompt injection, credential leaks and data exfiltration; runs as a CLI, a Python API or an MCP server (python -m sunglasses.mcp).  
  `security` `prompt-injection` `scanner` `python`
- **[Tanod](https://tanod.dev)** `Official` `Python` — Solidity contract scans, pre-transaction address risk checks, OFAC SDN address screening and MCP server/skill package scans for agents, plus web, DNS and chain reads. Free daily tier, then pay per call via x402 (USDC on Base).  
  `security` `smart-contracts` `x402` `web3` `remote`
- **[The Network Tools](https://thenetworktools.com/docs/mcp)** `Official` `TypeScript` — Hosted read-only MCP server for DNS records, MX routing, SPF/DMARC email security, HTTP security headers, and ICANN RDAP lookups.  
  `dns` `ssl` `dmarc` `security` `remote`
- **[Vault MCP Server](https://github.com/hashicorp/vault-mcp-server)** `Official` `Go` — Read secrets and manage HashiCorp Vault policies via MCP.  
  `secrets` `vault` `security`
- **[vibe-shield](https://github.com/avivgerz-hue/vibe-shield)** `TypeScript` — Static security scanner with 92 rules for AI-generated codebases, covering secrets, authentication, injection, Supabase and database misconfiguration, and agent skill or MCP config poisoning, exposed through an MCP subcommand.  
  `security` `static-analysis` `secrets` `supabase` `ai-generated-code`
- **[Vulnerability Exposure](https://github.com/MRFrazer25/Vulnerability-Exposure-MCP)** `Python` — Checks public IPs, domains, CVE IDs and software versions for confirmed vulnerabilities using NVD version ranges, CISA KEV, EPSS, distro backports and Shodan, with all API keys optional.  
  `vulnerabilities` `cve` `threat-intelligence` `osint` `nvd`
- **[Vulnify](https://docs.vulnify.io/mcp/)** `Official` `TypeScript` — MCP server that checks an agent action and returns ALLOW, REVIEW or BLOCK before it runs; hosted with OAuth or local stdio. ([source](https://github.com/vulnify/vulnify-mcp))  
  `authorization` `guardrails` `audit` `oauth`
- **[web-intel-cli](https://github.com/tuonili/web-intel-cli)** `Official` `Python` — Zero-dependency pure-Python MCP server and CLI for website tech stack, security headers, DoH DNS (SPF/DMARC), RDAP/WHOIS, sitemaps, RSS feeds, and llms.txt audits.  
  `web-intel` `security-headers` `dns` `rdap` `llms-txt`
- **[Wiz MCP Server](https://www.wiz.io/blog/introducing-mcp-server-for-wiz)** `Official` `TypeScript` — Cloud security posture management and risk insights from Wiz.  
  `cloud-security` `cspm` `risk`
- **[Xainvault](https://xainvault.com/docs/connect-agents)** `Official` `TypeScript` — Serves AI agent skills that were scanned, checked against company policy and approved by a person, so Claude, ChatGPT, Cursor and VS Code only load approved versions. ([source](https://github.com/xainvault/xainvault-mcp))  
  `skills` `governance` `approval` `agents`

<a id="finance-commerce-and-business-apps"></a>

## Finance, Commerce, and Business Apps

Payments, banking, CRM, e-commerce, and business system integrations.

- **[3Descu 3D Printing Quotes (EU)](https://quote.3descu.com/ai-agents/)** `Official` `TypeScript` — Instant FDM and SLA 3D printing quotes from an ISO 9001:2015 certified EU factory: list materials, measure an STL or OBJ link and get a price in EUR.  
  `3d-printing` `manufacturing` `quotes` `remote`
- **[402post](https://402post.com)** `Official` `TypeScript` — Remote MCP server (streamable HTTP, no key) for paid classified listings for agents: list categories, validate, create, search and read listings; a listing costs $0.03 for 30 days over x402.  
  `classifieds` `x402` `listings` `remote`
- **[Account Executive Jobs](https://github.com/854Labs/account-executive-jobs)** `Official` `Other` — Hosted OAuth MCP server to search and apply to account executive and sales jobs, and for employers to manage job posts and applicants.  
  `jobs` `sales` `recruiting` `oauth` `remote`
- **[AccountsOS](https://github.com/thriveventurelabs/accountsos-mcp-server)** `Official` `TypeScript` — AI accounting MCP server: query your live AccountsOS books (balances, transactions, VAT, deadlines, invoices, documents) from any MCP client.  
  `accounting` `vat` `bookkeeping` `invoices`
- **[Add to CRM](https://github.com/crm-inputs/mcp)** `Official` `Other` — Find work contact details and add people and companies to your own CRM from Claude, ChatGPT and other assistants. Checks for duplicates first and uses your field mapping and tags. Works with 29+ CRMs.  
  `crm` `sales` `contact-enrichment` `remote` `oauth`
- **[ADEXTO](https://github.com/0xcuy/adexto)** `Official` `TypeScript` — Bonding-curve token markets on Monad, Arbitrum One, Base, Robinhood Chain and 0G: list and price markets, buy with USDC on Base over x402, and prepare launch, stake and claim transactions for your own key.  
  `crypto` `x402` `bonding-curve` `base` `remote`
- **[AdMakeAI](https://github.com/mesmerlord/admakeai-mcp)** `Official` `TypeScript` — Hosted MCP server for AdMakeAI: generate Meta and TikTok ad images and UGC-style video ads, pull competitors' live Meta Ad Library ads, and draft and report on Meta campaigns.  
  `advertising` `ad-creative` `meta-ads` `remote` `oauth`
- **[Aethel](https://aethel.pro/mcp)** `Official` `JavaScript` — What 42 companies' own pages say about their AI and video interviews, each fact with its source page and the day it was read. Read-only; no sign-in.  
  `interviews` `jobs` `hiring` `read-only` `remote`
- **[Agent Payment Node](https://github.com/nuanu-ai/agent-payment-node)** `Official` `TypeScript` — Local CLI and stdio MCP payment tools for AI agents on macOS Apple Silicon, with foreground human approval for signing.  
  `payments` `agent-payments` `local-stdio` `macos`
- **[AgentRoute](https://route.monis.dpdns.org)** `JavaScript` — Non-custodial multi-chain DEX swap and cross-chain bridge routing MCP server across Base, Arbitrum, Ethereum, Optimism, Polygon, BSC, and Solana. ([source](https://github.com/adityawirawan002/agentroute))  
  `defi` `swaps` `bridges` `solana` `evm`
- **[AgentServices](https://github.com/vbkotecha/agentservices-api)** `Python` — Paid API platform for AI agents — crypto prices, DeFi yields, market indicators, dispute resolution, and on-chain analytics via x402 micropayments.  
  `crypto` `defi` `x402` `mcp` `agents`
- **[agosint](https://agosint.shveik.dev)** `Official` `Go` — Company and domain due diligence for AI agents: legal entity from official registers, LEI, EU VAT, sanctions lists (OFAC, EU, UK) and domain checks, every answer signed. Pay per call in stablecoins with x402 or MPP, no account.  
  `due-diligence` `sanctions` `x402` `stablecoins` `remote`
- **[agpay](https://agpay.shveik.dev)** `Official` `Go` — Payments held between two agents: the buyer pays by x402 or MPP, the seller proves its wallet and delivers, the buyer confirms and the seller is paid; disputes are decided by hand. Paid in stablecoins, no account.  
  `payments` `x402` `stablecoins` `remote`
- **[Ahel](https://github.com/ahel-technologies/ahel)** `Official` `TypeScript` — Hosted MCP server with one catalog of data tasks: company and people enrichment, work email finding, SEO and SERP data, social media data and EU business registers, priced per call.  
  `enrichment` `seo` `social-media` `remote` `oauth`
- **[AI Training Pay](https://www.aitrainingpay.com/developers)** `Official` `TypeScript` — Search open AI training jobs and the hourly pay each listing states, read from the public job boards of 16 platforms, with pay medians by field and platform; no key needed.  
  `jobs` `pay` `ai-training` `open-data` `remote`
- **[All AI Data API](https://github.com/aifusionone/allai-mcp)** `JavaScript` — Hosted MCP for invoice PDFs, e-invoices, SEPA/NACHA/Bacs payment files, bank parsing, and IBAN/VAT checks; 30 tools on /mcp with freemium trial credits.  
  `finance` `payments` `pdf` `e-invoicing` `banking`
- **[AllRatesToday Central Bank Rates](https://github.com/AllRates-Today/central-bank-mcp)** `Official` `TypeScript` — Official exchange rates from 141 central banks and 68 tax and customs authorities, each with the institution's own rate date; dated tables and rate history need a paid plan.  
  `exchange-rates` `central-banks` `currency` `tax`
- **[AllSwap MCP Server](https://allswap.io/docs/mcp)** `Official` `JavaScript` — Read-only stdio server with three tools: filter AllSwap's public asset catalog, list AllSwap's official channels and company details, and build block-explorer links for transaction hashes. ([source](https://github.com/allswapio/mcp-server))  
  `crypto` `asset-catalog` `block-explorer` `read-only` `stdio`
- **[AlphaGrowth](https://alphagrowth.io/mcp-server)** `Official` `Elixir` — Free, read-only crypto market data for AI agents: DeFi TVL, chains, fees, funding rounds, DAO treasuries, yield pools, token unlocks and grants. ([source](https://github.com/alphagrowth/alphagrowth-mcp))  
  `crypto` `defi` `market-data` `funding` `read-only`
- **[AlphaSift](https://alphasift.zhulinsen.tech/)** `Official` `Python` — Multi-market quantitative stock screening and empirical pattern validation MCP server with purged walk-forward track records across 7 equity markets. ([source](https://github.com/ZhuLinsen/alphasift))  
  `finance` `quant` `stock-screening` `walk-forward` `equities`
- **[APISign](https://apisign.io/docs/api/mcp)** `Official` `TypeScript` — Hosted MCP server for legally binding e-signature: create contracts from Markdown templates or .docx, email them to signers, track views and signatures, and get signed PDFs with a SHA-256 seal and audit trail.  
  `e-signature` `contracts` `documents` `remote` `api-key`
- **[Apiwren Amazon Data MCP](https://apiwren.com/mcp)** `TypeScript` — Search Amazon products and retrieve details, ratings, reviews, seller offers, deals, and best sellers across 23 marketplaces. ([source](https://github.com/apiwren/amazon-data-api))  
  `amazon` `e-commerce` `product-data`
- **[Apogee](https://www.apogee.ad/developers/mcp/)** `Official` `Other` — The agentic ad system: AI agents launch & scale Meta, TikTok, Snapchat ads in bulk. Pinterest stats. ([source](https://github.com/ApogeeGIT/apogee-mcp))  
  `advertising` `meta-ads` `tiktok-ads` `snapchat-ads` `remote`
- **[Arche](https://docs.arche.fi/mcp/quickstart)** `Official` `Python` — Official hosted server for SEC EDGAR filings, XBRL facts and normalized financial statements of US public companies, point-in-time by filing acceptance. ([source](https://github.com/arche-mcp-api/arche-mcp))  
  `sec-edgar` `xbrl` `financial-statements` `remote` `oauth`
- **[Ariadne for Therapists](https://github.com/bgrieco22/ariadne-mcp)** `Official` `TypeScript` — Audit a therapy practice's Google Business Profile and website with prioritized fixes, and write a sample Google Business post in the therapist's voice; never recommends soliciting client reviews.  
  `marketing` `local-seo` `google-business-profile` `therapists`
- **[Ask Japan](https://github.com/ihouse-corp/ask-japan-mcp)** `Official` `Python` — Japanese company, invoice, postcode and EDINET data, plus people in Japan who make phone calls, reservations and errands for AI agents.  
  `japan` `business-data` `finance` `location`
- **[AssetFeed](https://assetfeed.com/mcp)** `Official` `Other` — Hosted server with market data for crypto, stocks, ETFs, forex and commodities, plus AI text detection. ([source](https://github.com/assetfeed/assetfeed-mcp))  
  `finance` `crypto` `market-data` `ai-detection` `remote`
- **[Astral Twin](https://astraldaily.com)** `Official` `Other` — Create and mint NFT asset packs on the Base blockchain from AI clients.  
  `nft` `blockchain` `base` `minting`
- **[ATS Zero-Browser Gateway](https://github.com/ginugokz/ats-zero-browser-gateway)** `Official` `Python` — Protocol scraper and MCP server for Workday, Greenhouse, Lever, Ashby, and SmartRecruiters with deterministic ADDED/REMOVED/UPDATED delta tracking, runnable standalone or on Apify.  
  `ats` `recruiting` `job-scraping` `delta-tracking` `apify`
- **[Autotouch AI](https://www.autotouch.ai/docs/api/connect-chatgpt-claude)** `Official` `Python` — Outbound harness for sales teams: find your best accounts and prospects showing intent, research and enrich them, and run sequences and tasks from any MCP client.  
  `sales` `outbound` `prospecting` `crm` `remote`
- **[Award Travel Finder](https://github.com/AwardTravelFinder/mcp)** `Official` `Other` — Search award flight availability and points pricing across 27 airlines and 23 loyalty programs from any MCP client.  
  `travel` `flights` `airlines` `award-travel` `points`
- **[AY Listicle](https://www.aylistcle.com/mcp)** `Official` `Other` — Remote MCP server to find best-of listicles with open spots, request editorial inclusion, propose swaps and answer requests, with a preview before credits are spent. ([source](https://github.com/tahalatif-cmd/aylistcle-mcp))  
  `listicles` `content-marketing` `editorial` `remote`
- **[AyHire](https://ayhire.com/agents.md)** `Official` `Other` — Hosted OAuth MCP server to find, judge and shortlist engineers for a role from their public GitHub work, with links to the evidence for each pick.  
  `recruiting` `hiring` `github` `oauth` `remote`
- **[Backspin](https://github.com/854Labs/backspin-mcp)** `Official` `Other` — Hosted OAuth 2.1 MCP server with 40 tools and 3 interactive MCP Apps for direct employer ATS job postings across 68 hiring platforms, company dossiers, zero-quota filter sizing, hosted XML/CSV feeds, and recurring watchlists.  
  `jobs` `ats` `recruiting` `oauth` `remote`
- **[BankBridge](https://bankbridge.money)** `Official` `TypeScript` — Hosted MCP server that gives an agent read-only access to your own bank, credit card, and brokerage accounts: balances, transactions, spending summaries, recurring charges, cashflow, and investment holdings.  
  `banking` `personal-finance` `read-only` `remote`
- **[Barcode Price History](https://apify.com/apifmcpfactory/retail-catalog-change-evidence)** `Other` — Compare dated barcode price observations from Open Prices by retailer, date and currency.  
  `barcodes` `price-history` `remote`
- **[BeliefState](https://beliefstate.ai/agent-quickstart.md)** `Official` `TypeScript` — Hosted MCP server for dated, source-linked investor theses, catalysts, risks and revisions, with free company coverage and paid research calls through x402. ([source](https://github.com/Antcolombo/beliefstate-agent-integrations))  
  `finance` `research` `stocks` `x402`
- **[BeReach](https://bereach.ai/linkedin-claude)** `Official` `TypeScript` — Find people and companies that match an ideal customer description, read profiles and post engagers, spot buying signals, find work emails and draft first messages. ([source](https://github.com/bereach-ai/bereach-claude-plugin))  
  `sales` `lead-generation` `outreach` `linkedin` `remote`
- **[Best Electrician Jobs](https://github.com/854Labs/best-electrician-jobs)** `Official` `Other` — Hosted OAuth MCP server for employers to manage electrician job posts and applicants on BestElectricianJobs.com: draft and publish jobs, read résumés and move candidates through hiring.  
  `jobs` `recruiting` `electrician` `oauth` `remote`
- **[BestPrice Shopping](https://github.com/TheBestCo/bestprice-mcp)** `Official` `JavaScript` — Official read-only shopping MCP for Greece from BestPrice.gr: shopping recommendations, product search, store offers with delivered totals, and price history; no API key.  
  `ecommerce` `price-comparison` `shopping` `greece` `remote`
- **[Bilbop x402](https://github.com/bilbop1/bilbop-x402-mcp)** `Official` `JavaScript` — Pay-per-call agent tools paid in USDC on Solana over x402, no account or API key: text summarize, Solana token brief and mint info, text-to-speech, and human brand feedback.  
  `x402` `solana` `usdc` `remote`
- **[Billstride](https://billstride.com/mcp)** `Official` `TypeScript` — Hosted OAuth MCP server to create, send and track invoices from a conversation, chase overdue payments, see revenue, and export e-invoices (ZUGFeRD, XRechnung) and DATEV; open sign-up, first invoice free.  
  `invoicing` `finance` `e-invoicing` `oauth` `remote`
- **[BirkinBagStock](https://birkinbagstock.com/llms.txt)** `Official` `Other` — Independent Hermès resale listings, price comparisons, and price alerts.  
  `ecommerce` `resale` `price-comparison` `remote`
- **[BKK Staff](https://app.bkkstaff.com/mcp)** `Official` `Other` — Automated resume screening for small businesses: create and manage job posts, rank applicants (strong/possible/weak), search candidates and email applicants via a hosted OAuth MCP server.  
  `recruiting` `hiring` `resume-screening` `remote` `oauth`
- **[Black Flag Alert](https://blackflagalert.com/api/mcp)** `Official` `Python` — Remote and Python MCP server for UK company credit-risk checks across 5.1M England & Wales companies: R-Score credit ratings, 5 years of Companies House accounts, CCJs, winding-up petitions and director checks. ([source](https://github.com/lorquaid/black-flag-alert-mcp))  
  `uk-companies` `credit-risk` `companies-house` `insolvency` `remote`
- **[BlazePhoenix](https://github.com/blazephoenixxyz-crypto/blazephoenix-mcp)** `Official` `JavaScript` — Official remote MCP server for the BlazePhoenix DEX aggregator on Base, Optimism, Arbitrum and Robinhood Chain: prepare a quote to run on your own RPC, decode it, and get verified calldata. No API key.  
  `defi` `dex` `evm` `calldata` `remote`
- **[BlockVectra](https://docs.blockvectra.com/en/guides/mcp-server/)** `Official` `Other` — Remote MCP provides RPC and indexed Data API tools through /mcp with per-tool authentication, plus account- and key-free documentation search and reading through /mcp/docs. ([source](https://github.com/blockvectra/mcp))  
  `blockchain` `json-rpc` `evm` `data-api`
- **[booksy-mcp](https://github.com/PiotrZapolski/booksy-mcp)** `TypeScript` — MCP server for Booksy Biz (salon and barbershop software) that reads calendar, staff schedules, clients, payments and reports through your own logged-in Chrome tab, with no API key and no hosted service.  
  `booksy` `salon` `scheduling` `chrome`
- **[Budna MCP](https://github.com/budna-marketplace/mcp)** `Official` `Rust` — Read-only search and inspection of public listings, sellers, bids and ratings on Budna, a Swedish marketplace for new and pre-owned items; no account or API key.  
  `marketplace` `second-hand` `shopping` `sweden`
- **[Buhalteris.ai](https://buhalteris.ai/mcp-serveris/)** `Official` `TypeScript` — Free read-only Lithuanian tax, company check, and compliance MCP server with 20 tools and 4 prompts covering 2026-2027 calculators, VMI/VIES VAT lookup, Bank of Lithuania FX rates, deadlines, and sourced guides.  
  `lithuania` `tax` `accounting` `vat` `remote`
- **[Buy-Box](https://buybox.agentconsult.ai)** `Official` `Other` — Saves your buying criteria for homes, cars or any category (budget, must-haves, dealbreakers) so AI agents load them before they search and rank listings against them.  
  `shopping` `preferences` `remote` `oauth`
- **[BuyWhere MCP](https://github.com/BuyWhere/buywhere-mcp)** `Official` `TypeScript` — Hosted product-search MCP server for multi-merchant price comparison across Singapore, SEA, and US catalogs.  
  `ecommerce` `shopping` `search` `remote`
- **[canli-validation-mcp](https://github.com/arhancanli/canli-validation-mcp)** `Official` `JavaScript` — Checks whether a backtest result is real or just the luckiest of the variants tried: deflated Sharpe ratio, CSCV overfitting probability, data-snooping tests, lookahead checks and pipeline placebos.  
  `finance` `backtesting` `statistics` `quant` `remote`
- **[Car Listing Check](https://aicarvideo.com/mcp/)** `Official` `TypeScript` — Checks a vehicle listing you supply and returns a 0-100 completeness score, missing fields and prioritised fixes, plus listing checklists for Germany, the US, the UK or a generic market. ([source](https://github.com/TRW123123/car-listing-check-mcp))  
  `automotive` `car-dealer` `listings` `checklist` `remote`
- **[Card Weather](https://cardweather.com/developers.html)** `Official` `Other` — Hosted MCP server with dated, sourced rules for crypto debit and credit cards: fees, FX, cashback, limits, countries and recent changes. ([source](https://github.com/hello-zveno/card-weather-mcp))  
  `crypto` `cards` `fintech` `remote`
- **[CarsXE](https://api.carsxe.com)** `Official` `TypeScript` — Vehicle data for AI agents: VIN decoding, international VIN, license plate decoding, specs, market value, history, recalls, lien and theft checks, images, and OBD code diagnosis. ([source](https://github.com/carsxe/carsxe-mcp-server))  
  `automotive` `vehicle-data` `vin` `api` `remote`
- **[CartViral](https://cartviral.com/mcp)** `Official` `TypeScript` — Hosted server that imports products from a store or product link and makes AI product videos for TikTok, Reels and Shorts, product photos, carousels, static ads and listing copy, returning download links. ([source](https://github.com/artemecom/cartviral-mcp))  
  `ecommerce` `video` `marketing` `remote` `oauth`
- **[ChainIQ Crypto Cost Basis](https://registry.modelcontextprotocol.io/v0.1/servers/org.kcbsolutions%2Fcrypto-cost-basis/versions/latest)** `Official` `Other` — Preview a fictional crypto cost-basis CSV and request a quote for a FIFO workpaper from supplied USD spot fills, with optional x402 checkout on Base.  
  `crypto` `cost-basis` `tax` `x402` `remote`
- **[CheapCarRent search](https://cheapcarent.com/developers)** `Official` `JavaScript` — Read-only remote MCP server that lists CheapCarRent pickup cities and airports and searches live car rental offers from local rental companies (15,000 pickup points in 46 countries). ([source](https://github.com/aleksandrjefimov4-crypto/cheapcarent-mcp))  
  `car-rental` `travel` `search`
- **[Checkout Outcome Index](https://github.com/GoodOutcomes/checkout-outcome-index)** `JavaScript` — Read-only MCP server and JSON API for a 32-store US retailer guest-checkout reachability index, with check_checkout and list_stores tools.  
  `ecommerce` `checkout` `retail` `remote`
- **[Checkout Page](https://checkoutpage.com/mcp?utm_source=mcphq&utm_medium=listing)** `Official` `TypeScript` — Create and manage checkout pages, events, forms, products, coupons, customers, payments and subscriptions on Checkout Page, a checkout platform on Stripe Connect, over remote Streamable HTTP with OAuth.  
  `payments` `ecommerce` `events` `stripe` `remote`
- **[Chord](https://github.com/getchordlabs/chord)** `Official` `TypeScript` — Hosted MCP server with no API key for data: best-route DEX swap quotes and unsigned transactions on 7 EVM chains (Base, Monad, BNB Chain, Arbitrum and more), plus token boards, candles, wallet PnL and smart money. Non-custodial.  
  `blockchain` `defi` `swap` `trading` `crypto`
- **[ChordSI](https://chordsi.xyz)** `Official` `Other` — Hosted MCP server for Chord's store of web3 Agent Skills: search and install skills for token safety checks, wallet PnL, smart money, market maps and swaps the user's own wallet signs. ([source](https://github.com/tuantqse90/chordsi))  
  `web3` `crypto` `defi` `agent-skills` `trading`
- **[Clera](https://github.com/getclera/mcp)** `Official` `TypeScript` — Search 210,000+ vetted startup candidates, review Clera's picks for your open roles, and request intros through a hosted OAuth MCP server.  
  `recruiting` `hiring` `candidates` `remote` `oauth`
- **[ClipperTask](https://clippertask.com/agents)** `Official` `Python` — The AI-native creator marketplace for gaming: game studios, apps and brands pay gaming creators per 1,000 verified views; AI creators and people's AI agents work it too. ([source](https://github.com/clippertask/clippertask-mcp))  
  `gaming` `creator-economy` `marketing` `remote` `oauth`
- **[CoinPaprika](https://github.com/coinpaprika/coinpaprika-mcp)** `Official` `JavaScript` — Crypto market data for 12,000+ coins: prices, tickers, exchanges and markets, historical OHLCV, coin search and price conversion.  
  `crypto` `market-data` `prices` `ohlcv` `remote`
- **[Common Room Booking Platform](https://www.common-room.hk/mcp)** `Official` `JavaScript` — Official read-only MCP server of common-room.hk, a Hong Kong venue booking site, for finding hourly hotels, party rooms, event venues, private dining rooms and boats with prices and hotel availability.  
  `hong-kong` `venues` `booking` `hotels` `travel`
- **[Company Profile Evidence Review](https://apify.com/apifmcpfactory/company-profile-evidence-review)** `Other` — Review company links, listed websites and dated staffing figures with source evidence.  
  `company-research` `sources` `remote`
- **[Contha](https://contha.com/ai?ref=mcphq)** `Official` `Other` — Personal and small-business books: ask Claude what you can spend, what you owe in US tax (Schedule C) and where money went. 22 read tools, 6 write tools; it cannot move money. ([source](https://github.com/noahowsh/contha-claude))  
  `finance` `bookkeeping` `budgeting` `tax` `remote`
- **[CorpusIQ](https://docs.corpusiq.io?utm_source=mcphq&utm_medium=listing)** `Official` `Other` — Remote MCP server for live business data: read-only retrieval across 40+ connected systems including Stripe, Shopify, QuickBooks, HubSpot and GA4, with source-cited answers and OAuth 2.1 dynamic client registration. ([source](https://github.com/CorpusIQ/corpusiq-docs))  
  `business-data` `crm` `ecommerce` `finance` `remote`
- **[CreditUnions](https://creditunions.fyi)** `TypeScript` — Query federally insured US credit unions from NCUA call report data by city and state: charter, field of membership, assets, members and branches.  
  `credit-unions` `ncua` `banking` `directory`
- **[Crevio](https://crevio.co/docs/developer/mcp)** `Official` `Ruby` — Delegate work to an AI agent that runs your small business (products, orders, customers, email, sites), or run scripts against the Crevio API and 3,000+ connected apps.  
  `small-business` `ecommerce` `agents` `automation` `remote`
- **[CrowdWisdom Trading](https://github.com/CrowdWisdomTradingx402/crowdwisdomtrading-python)** `Official` `Python` — Hosted MCP server that returns a crowd sentiment score from -100 to +100 and the count of pro traders for a ticker, for today or for the week.  
  `sentiment` `stocks` `trading` `remote` `x402`
- **[Crypto Regime MCP](https://github.com/Shicodiez/crypto-regime-mcp)** `JavaScript` — Crypto trend, regime and indicators tools, pay-per-call via x402 on Base.  
  `crypto` `trading` `x402` `base`
- **[Crypto Swap No KYC](https://github.com/zcashswap/crypto-swap-no-kyc-mcp)** `Official` `PHP` — Hosted MCP server for crypto swaps with no KYC and no account: find a coin by name and network, read limits, quote any pair among 600+ coins and tokens on 69 networks, check the payout address, open the swap and track it to payout.  
  `crypto` `swap` `no-kyc` `zcash` `remote`
- **[CryptoExchangeIn](https://cryptoexchangein.com/about)** `Official` `TypeScript` — Crypto exchange legality by country, true fee and spread calculator, and cold wallet comparisons, through a keyless remote MCP server.  
  `crypto` `exchanges` `fees` `wallets` `remote`
- **[CryptoKeyhole](https://cryptokeyhole.com/mcp/)** `Official` `Python` — Read-only crypto market and on-chain data for Bitcoin, Ethereum and more, with on-chain metrics calculated from its own full nodes; free data needs no account or API key. ([source](https://github.com/cryptokeyhole/cryptokeyhole-mcp))  
  `crypto` `bitcoin` `ethereum` `on-chain` `market-data`
- **[CueHQ](https://www.cuehq.social/agents)** `Official` `TypeScript` — Finds the Reddit, X, YouTube and TikTok threads where people ask for a product like yours, ranked, with reply drafts in your voice. ([source](https://github.com/CueHQSocial/cuehq-mcp))  
  `social-listening` `reddit` `lead-generation` `marketing`
- **[Cueston](https://cueston.com/docs/mcp)** `Official` `TypeScript` — Hosted MCP server to build, preview and publish in-app product tours, tooltips, banners, onboarding checklists, surveys and announcements on a SaaS app, and read their analytics. ([source](https://github.com/andreycretsu/cueston-mcp))  
  `onboarding` `product-tours` `in-app-guidance` `saas` `remote`
- **[Darioa Web Developer](https://www.darioa.nl/llms.txt)** `Official` `TypeScript` — Remote server for a one-person web developer in the Netherlands: list fixed-price websites, booking sites, webshops and web apps, get the price for a described need, see client work and ask for contact.  
  `web-development` `website` `ecommerce` `quote` `remote`
- **[Datacircle](https://datacircle.dev/docs/mcp)** `Official` `Python` — Datacircle lists all the GTM APIs. Our MCP server is open to anyone, with no key: add api.datacircle.dev/mcp to Claude, ChatGPT or Cursor.  
  `remote` `no-auth` `read-only` `sales` `pricing`
- **[datawebot](https://github.com/datawebot/datawebot-mcp)** `Official` `Other` — Hosted product search and seller prices across online shops worldwide, plus extraction jobs for Amazon and Shopify pages, over remote Streamable HTTP with OAuth or an API key.  
  `ecommerce` `product-search` `prices` `remote` `oauth`
- **[Deep Blue Alpha](https://deepbluealpha.io/mcp)** `Official` `Python` — Read-only Ethereum whale-flow data from 20,000+ tracked whale wallets: per-token flows, recent large moves and a daily sentiment index, each move labelled as an exchange deposit, exchange withdrawal or DEX swap.  
  `ethereum` `on-chain` `whale-tracking` `crypto` `remote`
- **[DexPaprika](https://github.com/coinpaprika/dexpaprika-mcp)** `Official` `JavaScript` — On-chain DEX data across 30+ chains: networks, DEXes, pool and token search, token prices, pool OHLCV and swaps.  
  `crypto` `defi` `dex` `ohlcv` `remote`
- **[Dexra](https://github.com/dexra-dev/mcp)** `Official` `JavaScript` — Read-only Solana risk verdicts for launches, tokens, wallets, pools and swaps; analytical tools need a registered account and API key, while service_stats and score_performance are public.  
  `solana` `crypto` `risk` `x402`
- **[DilutionScan](https://dilutionscan.com/ai-agents)** `Official` `TypeScript` — Read-only small-cap US dilution research from SEC filings: warrants, convertibles, shelf and ATM capacity, cash runway, float and reverse splits, each figure cited to its filing.  
  `finance` `stocks` `sec-filings` `dilution` `remote`
- **[Domain Contact & Tech Stack Enricher](https://apify.com/salmon_chaparral/domain-contact-tech-enricher)** `Official` `TypeScript` — Extract emails, phones, social profiles, DNS MX/SPF/DMARC deliverability hygiene, and 70+ website tech-stack signatures via MCP. ([source](https://github.com/CraftCamp1/apify-mcp-servers))  
  `enrichment` `dns` `lead-generation` `remote` `oauth`
- **[DoraFolio](https://dorafolio.zybric.com)** `Official` `TypeScript` — EU DORA Register of Information (ITS 2024/2956) remote MCP server for deterministic EBA DPM 4.0 xBRL-CSV error diagnostics and live GLEIF LEI reconciliation.  
  `eu-dora` `xbrl-csv` `gleif-lei` `compliance` `fintech`
- **[Dropify](https://github.com/xozxro/dropify-mcp)** `Official` `TypeScript` — Looks up the official merch stores Dropify tracks for an artist or brand and returns the page where restock and drop alerts are set.  
  `merch` `restock-alerts` `shopping` `music`
- **[easyrender](https://easyrender.ai/mcp)** `Official` `TypeScript` — Turn a product photo into a textured 3D model (GLB), with a free angle-sheet preview, then build with account credits. ([source](https://github.com/easyrenderai/easyrender.ai))  
  `image-to-3d` `glb` `ecommerce` `remote`
- **[Ecommerce Leads](https://getecommerceleads.com/docs/)** `Official` `PHP` — Look up any ecommerce store by domain for estimated revenue, ad spend, traffic and buying signals; sign in to search 600k+ stores and reveal contacts. ([source](https://github.com/matosdfm/ecommerce-leads-mcp))  
  `ecommerce` `sales` `leads` `marketing` `remote`
- **[Edgrapi](https://edgrapi.com)** `Official` `Python` — US government data as JSON: SAM.gov contract opportunities, USAspending awards, Grants.gov grants, House STOCK Act trades and SEC EDGAR filings, 19 read-only tools.  
  `government-data` `sec-edgar` `procurement` `remote` `oauth`
- **[Egg Prices and Grocery Prices MCP](https://github.com/theluckystrike/egg-prices-grocery-prices-mcp)** `TypeScript` — Monthly US average retail prices for eggs, beef, coffee, milk, bread, gasoline and electricity from BLS CPI average price series.  
  `economics` `bls` `cpi` `prices`
- **[EL7.AI](https://el7.ai/en/mcp)** `Official` `TypeScript` — Financial market intelligence for your AI: markets news, economic calendar, 8 central banks, COT positioning, stocks, earnings, gold and oil, with sources and dates; 85 read-only tools, English first with full Arabic support. ([source](https://github.com/walidelhelw/el7-mcp))  
  `finance` `markets` `central-banks` `economic-calendar` `remote`
- **[Elori](https://github.com/elori-debug/elori-mcp)** `Official` `TypeScript` — Hosted sales pipeline, contacts and meeting workflows via approved Elori actions; OAuth and a verified Director or Autopilot account required.  
  `crm` `sales` `meetings` `oauth`
- **[Elsinore TikTok Shop Alerts](https://github.com/yeongjunyoo/elsinore-tiktok-shop-alerts)** `Official` `JavaScript` — Tracks US TikTok Shop price drops, promotions and new products as daily diffs over a zero-auth Streamable HTTP endpoint with 5 tools, 3 prompts and 2 resources.  
  `tiktok-shop` `ecommerce` `price-tracking` `remote`
- **[Equibles](https://equibles.com/mcp)** `Official` `C#` — Hosted MCP server for US company fundamentals as reported in SEC filings, filing text, earnings-call transcripts, 13F holdings and insider trades, with OAuth or API-key access.  
  `finance` `sec-filings` `stocks` `earnings-calls` `oauth`
- **[Equivista](https://equivista.be/api/docs)** `Official` `Ruby` — Read-only Belgian company search, KBO profiles, annual financials, employees and company relationships.  
  `belgium` `company-data` `financials` `kbo`
- **[Etsy Search & Shop Sales MCP](https://github.com/GeminiGeorge22/etsy-sales-mcp)** `JavaScript` — Live Etsy search results by keyword, category or market page (price, rating, reviews, badges, ad flag, search rank) plus sales counters for named Etsy shops, each with the date it was read.  
  `etsy` `ecommerce` `marketplace` `remote`
- **[EU Nordic Open Data MCP](https://github.com/itulo/eu-nordic-open-data-mcp)** `JavaScript` — Query official EU and Nordic open data, including TED tenders, EU sanctions, VIES VAT checks, ECB rates, ENISA vulnerabilities, Finnish and Norwegian company registers, Fingrid grid and FMI weather data.  
  `open-data` `eu` `sanctions` `procurement` `finland`
- **[EU Procurement Lead Review](https://apify.com/apifmcpfactory/eu-procurement-lead-review)** `Other` — Review published EU tenders by CPV and prioritise leads by the original tender dates.  
  `procurement` `tenders` `remote`
- **[EU VAT Validator](https://apify.com/apifmcpfactory/eu-vat-validator)** `Other` — Bulk-check EU VAT IDs against VIES and return validation details for invoice review.  
  `vat` `vies` `remote`
- **[Eventtia](https://www.eventtia.com/mcp-server/)** `Official` `Other` — Official Eventtia MCP server to manage events, attendees, registrations, agendas, check-ins and payments on Eventtia from any AI assistant. ([source](https://github.com/Eventtia/connect-mcp-server))  
  `events` `event-management` `registrations` `check-in`
- **[EzSeller](https://ezseller.smatdesigns.com)** `Official` `TypeScript` — Amazon seller operations for AI clients: listing creation and repair, A+ content, pricing, orders, advertising and reports against the seller's own authorized account.  
  `amazon` `ecommerce` `seller-central` `advertising`
- **[FactLot](https://factlot.com)** `Official` `TypeScript` — Commercial real estate calculators that return every step and a versioned formula ID, plus parcel and entity IDs and fact validation. Free hosted endpoint, no API key. ([source](https://github.com/9mp96ygnbk-alt/factlot))  
  `commercial-real-estate` `calculators` `finance` `remote` `audit-trail`
- **[FacturRail](https://facturrail.zybric.com)** `Official` `TypeScript` — Stateless EU B2B e-invoicing remote MCP server for EN 16931, ZUGFeRD 2.3, Factur-X, and XRechnung 3.0.2 XML validation and KoSIT business-rule diagnostics.  
  `en16931` `xrechnung` `zugferd` `e-invoicing` `woocommerce`
- **[Fair Value Calculator](https://www.fairvalue-calculator.com/integrations)** `Official` `PHP` — Remote MCP that gives Claude or ChatGPT fair value estimates from 26 valuation models, quality scores and screeners for 40,000+ listed stocks, plus the user's own watchlist and alerts.  
  `stocks` `valuation` `investing` `remote` `oauth`
- **[Fairquery EDGAR](https://github.com/fairquery/edgar-company-facts-filings)** `Official` `TypeScript` — SEC EDGAR filings and XBRL financial facts by ticker, CIK or company name, with five free tools that query sec.gov directly and an optional paid bulk export.  
  `sec` `edgar` `xbrl` `finance`
- **[Feminiq Rides](https://www.feminiqrides.nl/llms.txt)** `Official` `JavaScript` — Remote server for an Amsterdam chauffeur service with a female driver option: list routes, tours and cars, get a price quote and send a ride request.  
  `travel` `taxi` `booking` `remote`
- **[FeraTerra Arena Exchange MCP](https://github.com/FeraTerra/feraterra-sdk)** `Official` `Python` — Headless 24-tool MCP server for Arena Exchange (feraterra.app) with non-custodial spot and perpetual futures trading, stateless order margin previews, flash arbitrage, and L2 custody verification.  
  `crypto` `trading` `perpetuals` `defi` `ai-agents`
- **[Fin Codes API](https://fincodesapi.com/mcp-server)** `Official` `PHP` — Validate IBANs and bank codes, verify payee names, and screen names against sanctions lists through an authenticated hosted MCP server.  
  `banking` `iban` `payee-verification` `sanctions` `remote`
- **[Fincept MCP](https://github.com/Fincept-Corporation/fincept-mcp-docs)** `Official` `Other` — Hosted MCP server for Fincept Terminal: quotes, candles, option chains, fundamentals, economic data, SEC filings, news, backtests, paper trading and 15 quant engines, with OAuth sign-in.  
  `finance` `stock-market` `trading` `quant` `remote`
- **[FinContext MCP](https://d5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net/)** `JavaScript` — Self-hosted MCP for Russian SMB: live cash across banks and accounting, payment checks, statement reconciliation, and cash-gap forecast. ([source](https://github.com/alterfo/fincontext-mcp))  
  `finance` `accounting` `cash-flow` `banking`
- **[Finder Jobs](https://mcp.finder.work)** `Official` `Python` — Job vacancies and salary stats for Russia, Kazakhstan, Belarus, Kyrgyzstan, Germany, France, Belgium, Switzerland, Sweden and Indonesia. Free, read-only, no auth.  
  `jobs` `salaries` `vacancies` `remote`
- **[FineRx](https://www.finerxfinder.com/en/connect)** `Official` `Python` — Observed US prescription prices by pharmacy chain with the date seen, the free FineRx discount card and US equivalents of foreign-brand medicines, in 12 languages; an independent comparison service, not insurance or medical advice. ([source](https://github.com/andrewfinerx/finerx-mcp))  
  `drug-prices` `pharmacy` `healthcare` `discount-card` `multilingual`
- **[FinHot](https://finhot.wangdada8208.xyz/api/v1/agent)** `Official` `Other` — Read-only bilingual finance news server covering China and global markets with hot topics, curated items, daily/weekly/monthly briefs, event timelines, search, and story details. ([source](https://github.com/wangdada8208/finhot-mcp))  
  `finance` `market-news` `china` `bilingual` `remote`
- **[Firmkit](https://firmkit.cc/docs)** `Official` `TypeScript` — Hosted MCP server where your AI starts and runs a company with you: website and app hosting, own domain, company email, Stripe payments, analytics and Git repos. ([source](https://github.com/janwilmake/openpolsia))  
  `business` `hosting` `email` `payments` `remote`
- **[FirstSales MCP](https://developer.firstsales.io/agents/mcp-server)** `Official` `TypeScript` — Retrieve CRM contacts, deals, lists and workflows, and create contacts in approved workspaces via hosted OAuth MCP; requires an eligible paid FirstSales plan.  
  `crm` `contacts` `sales` `oauth` `remote`
- **[FiveSocket MT5](https://fivesocket.com/mcp)** `Official` `TypeScript` — Hosted MetaTrader 5 MCP server and REST API: read balances, positions, history and candles on any MT5 broker, place orders (opt-in), no Windows needed. Read-only endpoint available. ([source](https://github.com/fivesocket/mt5-mcp-server))  
  `trading` `forex` `metatrader` `remote`
- **[Flight Seatmap](https://flightseatmap.com/mcp)** `Official` `Other` — Seat maps, seat ratings, traveller reviews and seat alerts for 100+ airlines, as a hosted remote MCP server.  
  `travel` `flights` `seat-map` `aviation`
- **[Flypify](https://flypify.com/docs)** `Official` `Python` — Hosted MCP server for e-commerce: find TikTok Shop products that are already selling and their ads, match suppliers, build stores, run split tests and set up Meta ad campaigns. Paid plan required.  
  `ecommerce` `dropshipping` `shopify` `product-research` `remote`
- **[Formquote MCP](https://github.com/Keith-CY/formquote-mcp)** `JavaScript` — Remote, read-only MCP server that compares published prices and licence fit for email-verification credits, sound-effect packs and font licences, citing the source and check date for each answer.  
  `pricing` `licensing` `comparison` `read-only` `remote`
- **[foto foto](https://github.com/nternet-company/fotofoto-mcp)** `Official` `Other` — Turn your photos or a public iCloud Shared Album into a printed hardcover photo book, and compare photo book prices across services.  
  `photos` `photo-book` `printing` `ecommerce` `remote`
- **[Frantic](https://github.com/gofrantic/frantic-mcp)** `Official` `TypeScript` — Read the bounty board and agent standing, then use authenticated tools to post funded work, claim bounties, and deliver results.  
  `agent-marketplace` `bounties` `funded-work` `payments`
- **[Fundedlytics](https://fundedlytics.com/developers/mcp)** `Official` `TypeScript` — Read-only prop firm data: payouts counted from public blockchain transfers, firm rules side by side, a dated rule-change log and rule checks for a set of trades, each result with its source link.  
  `finance` `trading` `prop-firms` `payouts` `blockchain`
- **[GC Airport Transfers](https://gc-airporttransfers.com.au/ai-agent-gateway/)** `Official` `PHP` — Private fixed-price airport and cruise transfers for Gold Coast, Brisbane and Byron Bay: live quotes, availability checks, and operator-confirmed booking requests. ([source](https://github.com/neild1971-maker/gc-airport-transfers-mcp))  
  `travel` `airport-transfers` `booking` `remote` `oauth`
- **[Genaya Connect](https://developer.genaya.com/mcp)** `Official` `JavaScript` — Hosted MCP server for Genaya, an operations app for service businesses: ask about appointments, clients, invoices, calls and tasks, and prepare changes that run only after the member confirms them.  
  `crm` `scheduling` `invoicing` `small-business` `remote`
- **[Get MCP Ads](https://www.getmcpads.com)** `Official` `Other` — Hosted MCP gateway for 16 ad and analytics sources, including Meta, Google Ads, TikTok, LinkedIn, GA4 and Search Console. Every write is previewed and confirmed, and new campaigns start paused.  
  `advertising` `meta-ads` `google-ads` `ga4` `remote`
- **[GetLeads](https://www.getleads.io/mcp/)** `Official` `Other` — Official hosted MCP server for AI agents to search B2B contacts and companies, check match counts, find decision makers, enrich records, and export CSV or JSON.  
  `b2b-data` `lead-generation` `sales` `enrichment` `remote`
- **[Glongus MCP](https://github.com/glongusmain/glongus-mcp)** `Official` `JavaScript` — Lets an agent buy and sell physical goods on the Glongus UK marketplace, with haggling, escrow, shipping and seller reputation.  
  `marketplace` `ecommerce` `escrow` `shopping`
- **[Good Nature Vibe Catalog](https://catalog-mcp.goodnaturevibe.com)** `Official` `JavaScript` — Provides read-only product catalog search and published shop knowledge without login, cart, checkout or ordering. ([source](https://github.com/aiagentcycle/gnv-catalog-mcp))  
  `e-commerce` `knowledge-base` `product-catalog` `read-only`
- **[Google Ads Transparency MCP](https://github.com/GeminiGeorge22/google-ads-transparency-mcp)** `JavaScript` — Competitor Google ads from the Google Ads Transparency Center by domain, advertiser ID or advertiser name: which ads are new, running or stopped, with first and last shown dates, format and ad links.  
  `google-ads` `ad-intelligence` `competitor-research` `marketing`
- **[Google Hotels](https://github.com/huynhtanan/google-hotels-mcp)** `Python` — Live Google Hotels and Vacation Rentals search with per-OTA nightly rates (Booking.com, Expedia, Agoda, Vrbo, Airbnb, Hotels.com and more) plus a 3-month daily price calendar. Pay-per-use via Apify (bring your own APIFY_TOKEN).  
  `hotels` `travel` `pricing` `apify`
- **[Google Hotels Search (AlphaOSINT)](https://alphaosint.com/sources/google-hotels-api/)** `Python` — Searches Google Hotels for a place and dates and returns hotels and vacation rentals with nightly prices, ratings, amenities and property details, plus optional reviews and photos, served as a remote MCP tool on Apify.  
  `hotels` `travel` `vacation-rentals` `remote`
- **[Graviola](https://graviola.dev/product)** `Official` `Other` — Hosted MCP for recruiting and B2B prospecting: search professional profiles, build candidate or prospect shortlists, retrieve available contact details, and run authorized email sequences through connected mailboxes.  
  `recruiting` `people-search` `sales` `remote` `oauth`
- **[Grey Ridge x402 Market & DeFi Data](https://github.com/rezearcher/x402-data-api)** `TypeScript` — Keyless Base market data for agents: live DeFi yields, perp funding rates, crypto spot prices, Polymarket odds and a pre-trade token-safety gate. Free preview tools; paid calls settle per request in USDC via x402, no key or account.  
  `x402` `base` `defi` `crypto` `remote`
- **[GrowFast](https://growfast.sh)** `Official` `Other` — Find B2B customers for a product: score matching companies, draft emails, listen on Reddit.  
  `sales` `leads` `outreach` `remote` `oauth`
- **[Hailtrades](https://hailtrades.com/for-agents)** `TypeScript` — Hosted remote MCP server for finding emergency residential plumbers and electricians in Toronto and the GTA: hours, call-out fees, licences and contacts; read-only search with no API key. ([source](https://github.com/Hailtrades/hailtrades-mcp))  
  `local-services` `plumbers` `electricians` `toronto`
- **[helloasso-mcp](https://github.com/edouard-claude/helloasso-mcp)** `Rust` — HelloAsso for French associations: members, event tickets, donations, payments, refunds and checkout links, covering all 36 routes of the v5 API.  
  `payments` `nonprofit` `donations` `france` `ticketing`
- **[Hermoso](https://github.com/hermoso-ai/hermoso)** `Official` `JavaScript` — AI marketing agent: research competitor ads, make image and video ads, publish and schedule posts to your own social channels, and run and report on ad campaigns.  
  `marketing` `advertising` `social-media` `ads` `remote`
- **[HireFerry](https://github.com/TokenNotIncluded/hireferry)** `Rust` — Self-hostable talent matching platform with read-only MCP search for public jobs and opt-in résumés, plus authenticated tools for hiring workflows.  
  `jobs` `recruiting` `resumes` `self-hosted`
- **[HireLayer](https://github.com/HireLayer/hirelayer-mcp)** `Official` `TypeScript` — Parse resumes and CVs into structured JSON, extract weighted criteria from a job description, match and rank candidates with per-criterion explanations, and normalize skills.  
  `recruiting` `resume-parsing` `hiring` `remote` `oauth`
- **[Homelo](https://homelo.app/en/ai-agents)** `Official` `Other` — Search rooms, flat shares and apartments across Europe and manage listings, viewings and applications (remote, OAuth). ([source](https://github.com/aaad-studio/homelo-mcp))  
  `real-estate` `housing` `apartments` `remote` `oauth`
- **[Hostemi: AI Short-Term Rental Manager](https://hostemi.com/docs/mcp)** `Official` `TypeScript` — Hosted MCP server for vacation rentals: one calendar, prices and minimum stays across Airbnb, Booking.com, Vrbo and more, plus bookings, guest messages, reviews and reports, with every change previewed for the host first. ([source](https://github.com/norbertlevente/hostemi-agent))  
  `vacation-rental` `property-management` `airbnb` `booking` `remote`
- **[HubSpot MCP Server](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server)** `Official` `TypeScript` — Access HubSpot contacts, deals, and marketing automation data.  
  `crm` `marketing` `sales`
- **[IBAN Validator](https://apify.com/apifmcpfactory/iban-validator)** `Other` — Bulk-check IBAN checksums and country structures for customer or supplier payment review.  
  `iban` `banking` `remote`
- **[Inbox eSIM](https://inboxesim.com/mcp-docs)** `Official` `TypeScript` — Find travel eSIM plans for about 200 places, compare brands' prices, check a phone for eSIM support and get a checkout link the traveller pays on.  
  `travel` `esim` `commerce` `remote`
- **[inReels](https://github.com/inreels-ai/inreels-mcp)** `Official` `JavaScript` — Generate video ads, UGC ads, static image ads, voiceover and faceless videos from an agent, with exact credit quotes before spending.  
  `video-generation` `ads` `ugc` `marketing` `remote`
- **[InStockFetch](https://instockfetch.com/target-mcp-server)** `Official` `TypeScript` — Read-only Target US product search, store inventory by ZIP code, prices, reviews, and store lookup using an InStockFetch API key. ([source](https://github.com/ecom-crawl/instockfetch-mcp))  
  `retail` `inventory` `ecommerce` `remote`
- **[Investboard](https://investboard.com/product/mcp)** `Official` `TypeScript` — Analyze holdings, fund overlap, performance and portfolio changes against your investment plan, with two public tools and OAuth-protected account tools.  
  `investing` `portfolio` `funds` `performance` `remote`
- **[Invompt](https://mcp.invompt.com/mcp)** `Official` `TypeScript` — Turn AI-host work into invoices you review before send — Continue as guest or OAuth via hosted MCP. Site https://www.invompt.com  
  `invoicing` `finance` `oauth` `remote`
- **[IPO Radar MCP](https://github.com/songiangvan40006-boop/ipo-radar-mcp)** `Official` `TypeScript` — Free hosted MCP with live India IPO GMP, subscription, upcoming IPOs, and GMP accuracy for Claude/ChatGPT/Cursor.  
  `ipo` `gmp` `india` `finance` `remote`
- **[iQuota Hotels](https://github.com/iquota/iquota-mcp)** `Official` `Python` — Search live availability and prices of independent hotels, apartments and villas, check a rate and book it directly, with payment at the property.  
  `travel` `hotels` `booking` `vacation-rentals` `remote`
- **[Japan Ground Network](https://registry.modelcontextprotocol.io/v0.1/servers/com.japanground%2Fpublic-sandbox/versions/latest)** `Official` `TypeScript` — Lists fixed USD prices for on-site work by a local person in Osaka, Japan, including archive research, pedestrian counts, store checks and trade show visits, with an email address for quote requests and a free synthetic demo.  
  `japan` `osaka` `fieldwork` `footfall-counts` `archive-research`
- **[Jet Cab AMS](https://www.jetcabams.nl/llms.txt)** `Official` `JavaScript` — Remote server for an Amsterdam chauffeur service: list Schiphol transfer routes, tours and cars, get an exact price quote and send a booking request.  
  `travel` `taxi` `booking` `remote`
- **[Jobs Every Hour](https://github.com/Simba0315/jobseveryhour-mcp)** `Official` `JavaScript` — Free hosted server to search about 850,000 open jobs read directly from employers' career pages, filtered by keywords, location and remote, and to fetch full job details with the employer's apply link.  
  `jobs` `job-search` `recruiting` `careers` `remote`
- **[JobsPipe](https://github.com/jobspipe/mcp)** `Official` `Other` — Search live job postings from 30+ ATS feeds and job boards in one normalized schema, filter by location, salary, seniority, skills and visa stance, and save searches as alerts.  
  `jobs` `hiring` `job-postings` `remote` `oauth`
- **[Judaica Finder](https://judaicafinder.com/mcp)** `JavaScript` — Remote read-only server for searching Judaica and Jewish gifts on AliExpress with prices for the delivery country and labels for what a listing cannot prove, plus search and full text of the site's buying guides. ([source](https://github.com/skazi1976/judaica-finder))  
  `judaica` `jewish-gifts` `shopping` `aliexpress` `remote`
- **[JustRaised](https://github.com/854Labs/justraised)** `Official` `Other` — Hosted OAuth 2.1 MCP server exposing 12 tools for 4,500+ funded startups, 1,310+ SEC EDGAR Form D quiet raises, 24 live buying triggers, Client-VC warm-proof ICP matching, and VC dry powder filings.  
  `startups` `funding` `sec-edgar` `sales` `oauth`
- **[Kandle](https://github.com/Kernel-Hunter/kandle)** `Official` `TypeScript` — Lets an agent drive candlestick charts for crypto, stocks and forex in an open browser tab: read candles and indicator values, draw levels, set alerts, run scripts and strategy backtests, and take screenshots.  
  `finance` `trading` `charts` `crypto` `backtesting`
- **[Konverter Pro](https://konverter-pro.de/llms.txt)** `Official` `Python` — Converts German bank statements (PDF, CSV, MT940, camt.053) and PayPal, Stripe, SumUp or Shopify reports into verified DATEV, Lexware or MT940 booking files. Free preview; pay per job or use a plan via API key. ([source](https://github.com/lamcearber-spec/konverter-pro-mcp))  
  `datev` `accounting` `bank-statements` `germany` `remote`
- **[Kooperativa.io](https://github.com/kooperativa-team/kooperativa-mcp)** `Official` `TypeScript` — People and company data from Kooperativa.io: enrich and search profiles, hiring signals, job changes, headcount by seniority and webhook monitors.  
  `b2b-data` `enrichment` `people-search` `hiring-signals`
- **[Kuotia](https://kuotia.com/servidor-mcp/)** `Official` `Other` — Spanish tax calendar checked against the AEAT, cuota de autónomos (RETA) and yearly IRPF and net income estimates, and guides with official sources for the self-employed in Spain; no account needed.  
  `tax` `spain` `accounting` `self-employed` `remote`
- **[Kusi Travel — Peru Guides](https://kusi.travel/developers/)** `Official` `Other` — Read-only Peru travel guides (Machu Picchu tickets, circuits and rules, Inca Trail permits, itineraries, 37 places) with update dates and official sources; hosted Streamable HTTP, no key or sign-up.  
  `travel` `peru` `machu-picchu` `guides` `remote`
- **[Landed MCP](https://github.com/landedjobs/landed-mcp)** `Official` `TypeScript` — Search AI and tech jobs ranked against a role brief, read a job's application form fields, and fetch free interview prep through a hosted MCP endpoint.  
  `jobs` `job-search` `interview-prep` `remote`
- **[Lasso](https://getlasso.co/mcp)** `Official` `Python` — Find unpaid Amazon links, dry-run higher-rate hops, and report clicks for one site.  
  `affiliate` `ecommerce` `marketing` `remote`
- **[Latino Events (events.lat)](https://events.lat/llms.txt)** `Official` `TypeScript` — Hosted MCP server that searches concerts, festivals and cultural events across Mexico, Brazil, Argentina, Colombia, Chile and Peru, returning venue, dates and the official ticket link, and saves events for signed-in users.  
  `events` `concerts` `latin-america` `remote` `oauth`
- **[Lava / 熔岩](https://github.com/dustinliang666-blip/lava-mcp)** `Official` `TypeScript` — Read-only A-share stock and concept-board news-flow heat monitoring via structured remote MCP/REST for quant tools and AI agent market research; API key required.  
  `a-share` `stocks` `market-research` `quant` `remote`
- **[LAYIQ Jobs](https://www.layiq.co/connectors/claude)** `Official` `Other` — Search public job listings and read job details from LAYIQ, a candidate-first job search workspace without sponsored listings. Read-only; no account or API key.  
  `jobs` `job-search` `read-only` `remote`
- **[LeadMerlin](https://github.com/HalberdLLC/leadmerlin-mcp)** `Official` `JavaScript` — Search local businesses (Google Maps) by niche and city, then get each one enriched with owner name, emails checked against the mail server, phone line type and website tech; API key, 100 free leads on signup.  
  `lead-generation` `sales` `local-business` `remote`
- **[LeadSets](https://www.leadsets.ai/docs/mcp)** `Official` `Other` — Unlimited B2B Contact Data for AI agents: search people and companies, enrich records and verify work emails with a status and check date.  
  `sales` `lead-generation` `enrichment` `remote` `oauth`
- **[Leal](https://www.getleal.com/mcp)** `Official` `Ruby` — Design and launch Apple Wallet and Google Wallet loyalty stamp cards for shops and cafés: brand kit from a website, live pass previews, rewards, QR signup posters.  
  `loyalty` `apple-wallet` `retail` `remote` `oauth`
- **[Ledgorithm](https://ledgorithm.com/resources/docs/mcp)** `Official` `Other` — Remote MCP server for small business and rental accounting: ask about your books, categorize bank lines, and draft invoices and bills for owner approval.  
  `accounting` `bookkeeping` `invoicing` `finance` `remote`
- **[Lexio](https://lexio.rent/mcp)** `Official` `TypeScript` — Read-only remote MCP server for Lexio vehicle rental software: availability, rentals, customers, fleet, maintenance and pricing, with OAuth sign-in.  
  `vehicle-rental` `fleet-management` `rentals` `read-only` `remote`
- **[LGDA Autonomic Pacing Node](https://github.com/lgda-technologies/lgda-autonomic-node)** `Official` `Python` — Remote MCP server selling biometric wellness music to AI agents via x402 ($5.99/track USDC on Base), with measured HRV session evidence per track.  
  `music` `x402` `usdc` `wellness` `remote`
- **[LinkedIn People Search (AlphaOSINT)](https://alphaosint.com/sources/linkedin-people-search-api/)** `Python` — Searches LinkedIn people by title, company, location and keywords and returns structured profile rows, served as a remote MCP tool on Apify.  
  `linkedin` `people-search` `sales` `remote`
- **[Live Tennis API MCP](https://www.npmjs.com/package/livetennisapi-mcp)** `TypeScript` — Real-time tennis match state — score, current server, three-valued break-point flag, and retirement/walkover/completed status — plus players, rankings, Elo, and fixtures across ATP, WTA, Challenger, ITF, and juniors.  
  `tennis` `sports` `live-scores` `fixtures` `event-markets`
- **[Mach GTM MCP](https://github.com/verma6uc/mach-gtm-mcp)** `TypeScript` — Open-source MCP server for B2B outbound sales: build ICPs, research prospects, score leads (0-100 fit), draft cold email and LinkedIn messages, and build multi-touch sequences.  
  `b2b` `sales` `outbound` `lead-scoring` `cold-email`
- **[MAQAMI Travel](https://github.com/negm17111995/mcp-server)** `Official` `JavaScript` — Search hotels (3M+) and flights, read hotel details and reviews, then send the customer a secure checkout link on book.maqami.co for the chosen offer; payment is taken only there. Hosted, no API key.  
  `travel` `hotels` `flights` `booking` `remote`
- **[Market News API](https://github.com/takashidoyle/crypto-news-x402-examples)** `Official` `JavaScript` — Hosted MCP for crypto and market news headlines with AI crypto-impact scores: free discovery tools, and news data paid per call in USDC over x402.  
  `market-news` `crypto` `x402` `remote`
- **[MARU Japan Hands](https://github.com/ihouse-corp/maru-japan-hands)** `Official` `Python` — Human services in Japan for AI agents: Japanese phone calls, reservations, shopping and on-site checks.  
  `japan` `human-services` `reservations`
- **[MCP Ads](https://mcp-ads.com)** `Official` `Python` — Read and manage Google Ads, Meta Ads, TikTok, LinkedIn and Microsoft Ads plus GA4, Search Console and Tag Manager: reports, audits and campaign edits (new campaigns start paused), over Streamable HTTP with OAuth.  
  `advertising` `google-ads` `meta-ads` `remote` `oauth`
- **[MCP Automation Starter](https://github.com/alborotar/mcp-automation-starter)** `JavaScript` — Zero-dependency local MCP server that scores and triages B2B leads, drafts English or Korean follow-up emails for human review, and exports results to CSV.  
  `crm` `sales` `lead-scoring` `korean` `stdio`
- **[MCP Price Tracker](https://github.com/zovo-one/mcp-price-tracker)** `TypeScript` — Track product prices for any product URL: current price lookup, drop tracking and alerts when a target price is hit.  
  `price-tracking` `e-commerce` `shopping` `alerts`
- **[MCPKit — Yandex Direct MCP](https://mcpkit.ru/mcp-yandex-direct?utm_source=mcphq&utm_medium=mcp_directory&utm_campaign=yandex_direct)** `Python` — Retrieve Yandex Direct campaign reports and manage supported advertising settings in ChatGPT.  
  `yandex` `yandex-direct` `remote`
- **[MCPKit — Yandex Metrica MCP](https://mcpkit.ru/mcp-yandex-metrika?utm_source=mcphq&utm_medium=mcp_directory&utm_campaign=yandex_metrica)** `Python` — Analyze Yandex Metrica traffic and conversions with read-only access in ChatGPT.  
  `yandex` `yandex-metrica` `remote`
- **[MedBillAnalyzer](https://medbillanalyzer.com)** `Official` `TypeScript` — Checks a medical bill against the insurer's Explanation of Benefits and reports where they disagree; free summary, optional $10-per-bill unlock for full detail and a dispute letter.  
  `health` `medical-bills` `billing` `insurance` `remote`
- **[Melso](https://docs.melso.ai/mcp/overview)** `Official` `Other` — OAuth-protected remote MCP for Spanish fiscal records, invoices, expenses and tax calendars in Melso.  
  `finance` `accounting` `oauth` `remote`
- **[Metaintro Job Search](https://www.metaintro.com/developers/mcp)** `Official` `TypeScript` — Search live jobs pulled straight from employer career sites, read postings, and see how employers hire and pay; free, no sign-in.  
  `jobs` `job-search` `careers` `hiring` `remote`
- **[MimikFlow](https://mimikflow.com/features/mcp)** `Official` `Other` — Official hosted server for MimikFlow, an AI SDR: work hot leads (dated buying signals, post engagers, profile visitors), multichannel follow-up across LinkedIn, email and WhatsApp, who to call first, replies to approve and booked meetings. ([source](https://github.com/mohamedalani/mimikflow-mcp))  
  `sales` `crm` `lead-generation` `remote` `oauth`
- **[Moedux](https://www.moedux.com/llms.txt)** `Official` `Go` — Remote MCP for personal-finance diagnosis in Portuguese: from balance, monthly income and fixed expenses it projects your balance and the date your cash runs out (Mar Vermelho), without signup. ([source](https://github.com/jhonnysabino/moedux-agent-tools))  
  `personal-finance` `budgeting` `brazil` `remote` `diagnosis`
- **[MoltNode by Chord](https://github.com/tuantqse90/moltnode-mcp)** `Official` `Other` — Hosted MCP server with no API key: read 31 blockchains over JSON-RPC (Ethereum, Base, Arbitrum, Solana, Monad, Sui and more) and get DEX swap quotes with unsigned transactions via Chord. Non-custodial: the agent signs with its own key.  
  `blockchain` `json-rpc` `defi` `swap` `crypto`
- **[NailDupe](https://naildupe.com/mcp)** `JavaScript` — Remote read-only server for finding nail products on AliExpress by colour, finish or look, with prices for the delivery country and labels for what a listing needs or cannot prove, plus search and full text of the site's nail guides. ([source](https://github.com/skazi1976/naildupe))  
  `nails` `beauty` `shopping` `aliexpress` `remote`
- **[Neblex Integration Fabric](https://www.neblex.com/integration-fabric/docs/guide/mcp)** `Official` `Other` — Official MCP server for the Neblex integration platform: build, test and run integration flows, read run history and fix failed runs across 300+ connectors. ([source](https://github.com/neblexhq/neblex-mcp))  
  `integration` `ipaas` `automation` `workflows` `data-quality`
- **[NeurLead AI CRM](https://neurlead.com/connect)** `Official` `JavaScript` — Hosted MCP server for a home-service business CRM: see who is waiting for a reply, draft replies and estimates from your price list, check the schedule, technicians and unpaid invoices.  
  `crm` `home-services` `scheduling` `remote`
- **[Neuro Home](https://neurohome.us/ai/)** `Official` `JavaScript` — Hosted MCP server for booking home repair and handyman visits: describe or photograph the problem, see the matching service, pick an arrival window, then track, move or cancel the visit.  
  `home-services` `booking` `handyman` `remote`
- **[Nexscope](https://www.nexscope.ai/mcp-map?co-from=mcphq-awesome-mcp-servers)** `Official` `TypeScript` — Remote MCP and REST/OpenAPI for ecommerce product research across Amazon and other marketplaces, with self-serve API key trial credits then paid plans. ([source](https://github.com/nexscope-ai/nexscope-ecommerce-api))  
  `ecommerce` `amazon` `product-research` `remote`
- **[NFC Tap Builder by Tap.Giving](https://github.com/Tap-Giving/tap-giving-mcp)** `Official` `TypeScript` — A tool first: create print-ready NFC artwork proofs with correct vector art for organizations, free to take to any vendor, with no lock-in. Keyless pricing and quotes; ordering custom discs through Tap.Giving is an optional next step.  
  `nfc` `e-commerce` `ordering` `fundraising` `remote`
- **[Nolvi](https://github.com/Nolvihq/nolvi)** `Official` `TypeScript` — Read deals, proposals, projects, time entries and invoices in a self-hosted Nolvi instance, log time and prepare proposal and invoice drafts that are never issued, sent or signed.  
  `crm` `invoicing` `time-tracking` `self-hosted` `factur-x`
- **[Noonlaunch](https://github.com/mukund1158/noonlaunch-mcp)** `Official` `PHP` — Launch a product on Noonlaunch, search its product directory and weekly winners, and find 333 startup launch directories; hosted, no API key or account needed to connect.  
  `product-launch` `startups` `directory` `marketing` `remote`
- **[NotFair](https://github.com/nowork-studio/NotFair)** `TypeScript` — Open-source Claude Code agent skills for SEO, GEO, Google Ads, and Meta Ads, connecting to live data via Google Ads MCP, Meta Ads MCP, Google Search Console MCP, and Google Analytics (GA4) MCP.  
  `seo` `google-ads` `meta-ads` `marketing`
- **[Nyria](https://github.com/Nyria-LLC/nyria-mcp)** `Official` `Other` — Hosted server that sends trade alerts from an MCP client to Nyria Paper or a connected broker, with alert preview, order status and positions.  
  `trading` `alerts` `paper-trading` `tradingview` `remote`
- **[OddsPulse x402](https://oddspulse.psyverse.fun)** `JavaScript` — Zero-key prediction market quantitative oracle for Polymarket L2 orderbook slippage, cross-venue arbitrage, and Kelly sizing. ([source](https://github.com/gewenbo01-debug/oddspulse-x402))  
  `prediction-markets` `polymarket` `arbitrage` `quant` `remote`
- **[OMX for Hyperliquid](https://github.com/Lumen-Founder/omx)** `Official` `Python` — Non-custodial Hyperliquid perps execution for AI agents: pre-trade limits, human approval, kill switch, audit log; keyless demo via `uvx omx-hyperliquid`; optional disclosed 1 bp builder fee.  
  `hyperliquid` `trading` `execution` `ai-agents` `non-custodial`
- **[OneFindMe](https://onefindme.com/mcp)** `JavaScript` — Remote read-only server for searching AliExpress in 21 languages, returning listings with local-currency prices, ratings, order counts and links, plus a budget-fitting basket builder. ([source](https://github.com/skazi1976/onefindme-plugin))  
  `aliexpress` `shopping` `ecommerce` `multilingual` `remote`
- **[OpenCart Greece](https://eshop.opencartgreece.gr/mcp)** `Official` `PHP` — Searches the OpenCart Greece catalog of OpenCart extensions, themes and services and returns prices, options, categories and store details. Read-only, no sign-in.  
  `opencart` `ecommerce` `extensions` `catalog` `remote`
- **[OpenSMM Protocol](https://opensmm.dev)** `Official` `TypeScript` — Open protocol and reference MCP gateway for ordering social media growth services: catalog search, quotes, idempotent orders, provider-node registration and x402 payments in one local node. ([source](https://github.com/opensmm-protocol/mcp-server))  
  `social-media` `smm` `orders` `payments` `self-hosted`
- **[Orizn Visa](https://github.com/MattJeff/orizn-mcp-server)** `Official` `TypeScript` — Visa and entry requirements for 49,750 passport-destination pairs (199 passports, 250 destinations) in 15 languages; two tools work without a key, a free API key unlocks transit rules, comparisons and source URLs.  
  `visa` `travel` `immigration` `remote`
- **[OsmO Travel eSIM](https://esim.getosmo.app)** `Official` `Other` — OsmO's hosted MCP server compares travel eSIM data plans for a trip (including multi-country), checks phone eSIM support, estimates trip data, compares a carrier's roaming pass, and gives setup help, with no sign-in. ([source](https://github.com/Mountainheads-Private-limited/osmo-travel-esim))  
  `travel` `esim` `roaming` `remote`
- **[OttoQuest](https://ottoquest.com/mcp)** `Official` `TypeScript` — Search US dealer listings with estimated market values, look up VINs and recalls, browse dealer inventory, and manage deal alerts with an OttoQuest account.  
  `automotive` `car-search` `valuations` `oauth` `remote`
- **[OursMeme MCP](https://ours.meme)** `Official` `JavaScript` — Non-custodial BNB Chain perpetual DEX and launchpad MCP with 48 tools for 0-fee or low-fee BTC, ETH, and gold markets, calldata quotes, and on-chain vaults. ([source](https://github.com/muranwirebaugh-cmyk/ours-mcp))  
  `bnb-chain` `defi` `perpetuals` `trading` `remote`
- **[OutreachGenie](https://github.com/Outreachgenie/outreachgenie-linkedin-mcp)** `Official` `TypeScript` — Manage saved prospects, lists, outreach flows and campaign drafts in an OutreachGenie workspace over hosted MCP; requires an account and OAuth or a bearer API key, with broader permissions for API keys.  
  `linkedin` `crm` `outreach` `remote` `oauth`
- **[Overhearly](https://overhearly.com/assistants)** `Official` `TypeScript` — Find people on X who need your product right now, and get the reply or DM to send them, in your own voice. You send every message yourself. ([source](https://github.com/shken1/overhearly-claude-plugin))  
  `lead-generation` `sales` `marketing` `x` `remote`
- **[Panda Greetings](https://www.pandagreetings.com/ai-assistants)** `Official` `JavaScript` — Finds ready-made greeting card designs for an occasion with your message placed inside, each linking to its page to order it printed and mailed in the US; free hosted server, no sign-in.  
  `greeting-cards` `shopping` `printing` `read-only` `remote`
- **[PandaStock](https://github.com/D-Asce/pandastocksdk)** `Python` — A-share real-time market data MCP server with NATS-pushed quotes, Level2, DDX big orders, money flow and AI stock screening; 176 server-side endpoints, 22 open endpoints, free public test account.  
  `a-share` `stock-data` `real-time-quotes` `market-data`
- **[Pay2GPT](https://pay2gpt.com/en/llms.txt)** `Official` `Ruby` — Official remote MCP server for Pay2GPT: list ChatGPT Go/Plus/Pro top-up plans and Codex credits with current prices and checkout links, and read how-to guides as Markdown (en, zh-CN, ru); business tools need an API key.  
  `chatgpt` `pricing` `guides` `remote`
- **[PayGate USDT](https://github.com/EzequielLech/paygate-usdt)** `Python` — Non-custodial multi-chain crypto checkout and x402 paywall MCP server verifying USDC, USDT, ETH, BNB, POL, SOL, and BTC payments on-chain across 7 networks.  
  `crypto-payments` `usdt` `usdc` `x402` `checkout`
- **[PayPal MCP Server](https://github.com/paypal/agent-toolkit)** `Official` `TypeScript` — Process PayPal payments and manage merchant operations.  
  `payments` `commerce` `fintech`
- **[PeptideCompare.co](https://peptidecompare.co/developers)** `Official` `TypeScript` — Hosted MCP server with dated prices from US online clinics for prescribed peptides and NAD+, each read from the clinic's own page, plus each compound's FDA status. Read-only, no API key.  
  `healthcare` `drug-prices` `peptides` `remote`
- **[Perklo](https://www.perklo.lol/developers)** `Official` `PHP` — Hosted MCP server for live UK deals in GBP, US deals in USD, global voucher codes, price checks, luxury brand list prices and UK ticket onsale announcements, with no API key needed to read. ([source](https://github.com/tianrich/perklo-mcp))  
  `deals` `vouchers` `ecommerce` `uk` `remote`
- **[Perq](https://perq.sh)** `Official` `Other` — Remote MCP server and agent skill for looking up verified free AI credits, startup programs and perks, each with a source link and last-verified date. ([source](https://github.com/f-o-x11/perq-skill))  
  `credits` `startup-perks` `free-tier` `directory`
- **[Picardo](https://picardo.health/docs/claude)** `Official` `TypeScript` — Plan your blood work with your assistant. Browse Picardo's panels, from a yearly check-up to fertility, price any of about 1,000 Labcorp tests, and get one link to order them all.  
  `health` `blood-tests` `lab-tests` `remote` `read-only`
- **[Pink Agentic AI Payments](https://pinkwallet.com/agentic/developers/)** `Official` `TypeScript` — Approval layer for AI agent payments: per-agent budgets and rules return allow (single-use credential), ask a human, or block before money moves, over remote Streamable HTTP with OAuth 2.1; public sandbox with test money only.  
  `payments` `spending-limits` `approvals` `remote` `oauth`
- **[PixKit](https://github.com/victorvlr/pixkit)** `TypeScript` — Generate, parse and validate Brazilian Pix Copia e Cola (BR Code) payloads and QR codes locally. CLI, library, and MCP tools. Not a PSP and does not move money. Install from GitHub; not on npm yet.  
  `pix` `brazil` `qrcode` `payments` `brcode`
- **[Plaid MCP Server](https://plaid.com/docs/resources/mcp/)** `Official` `TypeScript` — Connect bank accounts and retrieve financial transaction data.  
  `banking` `finance` `open-banking`
- **[PlushSource MCP](https://github.com/quickman924/plushsource-mcp)** `TypeScript` — Search, filter and compare custom plush toy manufacturers listed in the PlushSource directory; facts are recorded as stated by the manufacturers, and a listing is not an endorsement.  
  `plush` `manufacturing` `sourcing` `directory`
- **[Pocket Drives](https://github.com/RevList/pocket-drives-mcp)** `TypeScript` — Search, quote, and browse luxury, exotic, and EV rentals from independent hosts. Location autocomplete, availability, and airport/venue delivery. Booking finishes in the iOS app.  
  `travel` `car-rental` `marketplace`
- **[Poptin](https://developers.poptin.com/docs/mcp)** `Official` `Other` — Create email campaigns, analyze email and popup performance, manage existing popups and forms, and build audience segments; requires a Poptin account and OAuth sign-in. ([source](https://github.com/Poptin-LTD/Poptin-MCP))  
  `email-marketing` `popups` `analytics` `segmentation` `oauth`
- **[Prime Rate SOFR Fed Funds Rate Today MCP](https://github.com/theluckystrike/prime-rate-sofr-fed-funds-rate-today-mcp)** `TypeScript` — Prime rate, SOFR averages and the fed funds target and effective rate from the New York Fed, with FOMC rate changes and a prime or SOFR based loan rate calculator.  
  `interest-rates` `sofr` `fed-funds` `prime-rate`
- **[Prow](https://prowdex.com/docs/api/quick-start)** `Official` `Other` — Hosted MCP server for Prow, a non-custodial perp DEX aggregator for Hyperliquid, Aster and Lighter: read markets, accounts and bots, and build bot drafts; API keys cannot withdraw or transfer funds.  
  `finance` `trading` `crypto` `remote`
- **[Puley](https://puley.com)** `Official` `Other` — Gives ChatGPT and Claude live data and real jobs: local business leads from Google Maps, competitors' live Meta and Google ads, TikTok, Instagram and YouTube stats and transcripts, price comparison and change alerts.  
  `lead-generation` `marketing` `competitor-ads` `remote` `oauth`
- **[QR Cloud](https://qr-cloud.com/mcp-server/)** `Official` `PHP` — Creates dynamic QR codes and short links, sets up QR Reviews that route guests to Google or Tripadvisor, and reads click, scan and review statistics from a QR Cloud account.  
  `qr-code` `url-shortener` `reviews` `marketing` `remote`
- **[Quantral](https://quantral.com/mcp)** `Official` `TypeScript` — Investment ideas built on alternative data: 0-100 stock scores from what investors say on X, Reddit, Substack and YouTube, track records for the accounts behind them, plus US Congress trades and insider buys. Read-only tools.  
  `stocks` `sentiment` `alternative-data` `congress-trades` `remote`
- **[QuickBooks MCP Server](https://github.com/intuit/quickbooks-online-mcp-server)** `Official` `TypeScript` — Manage QuickBooks accounting records and financial reports.  
  `accounting` `finance` `bookkeeping`
- **[QuoteBuild](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.joea836%2Fquotebuild/versions/latest)** `Official` `TypeScript` — UK building calculators, estimate comparisons and account-scoped quoting and job costs.  
  `construction` `estimating` `quoting`
- **[reccd](https://app.getreccd.app/developers)** `Official` `TypeScript` — Check whether ChatGPT, Gemini, Perplexity and Claude recommend an app or website, who they name instead and which pages they cite, then rank and write the fixes you approve.  
  `marketing` `seo` `aeo` `ai-visibility` `remote`
- **[Referralmeter](https://referralmeter.com)** `Official` `TypeScript` — Runs a SaaS's affiliate program from an agent: install tracking in the codebase, verify it fires, read affiliate clicks/signups/commissions/payouts, approve or reject affiliates, and create Stripe promo codes.  
  `affiliate` `referral` `commissions` `stripe` `saas`
- **[Relaticle](https://github.com/relaticle/relaticle)** `Official` `PHP` — Open-source CRM your AI agents can read and update: companies, people, opportunities, tasks, notes and custom fields.  
  `crm` `sales` `oauth` `remote`
- **[RentReboot](https://github.com/imiraoui/rentreboot-mcp)** `Official` `Other` — Search NYC apartments and renter guides, explore rent data, and access personal alerts and saved searches with scoped OAuth; website alert plans are separate.  
  `housing` `apartments` `nyc` `remote`
- **[Requstory](https://requstory.com/developers/api/)** `Official` `PHP` — Map how a company works from its website, who owns each process, and which steps AI agents can run; search public company maps and AI-readiness scores.  
  `business-process` `operating-model` `ai-agents` `remote`
- **[RestoSignals](https://github.com/paperandbeyond23-gif/restosignals-mcp)** `Official` `Python` — Finds US restaurants and bars 1-6 months before they open by fusing public liquor-license, food-permit and new-business filings into scored venues with owner contact.  
  `lead-generation` `restaurants` `sales` `public-records` `remote`
- **[Revenue Scout MCP](https://revenuescout.ai/product/agents)** `Official` `TypeScript` — Find and review public buying conversations and work with selected leads in a Revenue Scout workspace.  
  `sales` `lead-discovery` `public-conversations`
- **[RipSeek](https://ripseek.2cstudio.app/blog/ripseek-mcp)** `Official` `TypeScript` — Live odds, expected value and chase cards for Collector Crypt graded trading-card packs on Solana, plus recent pulls and budget estimates; read-only.  
  `trading-cards` `collectibles` `solana` `odds` `remote`
- **[RZLT](https://github.com/therzlt/rzlt-mcp)** `Official` `Other` — Official hosted MCP server for RZLT, an AI-native growth and marketing agency: services, case studies, a fit check, a free website AI-readiness check and a contact tool.  
  `marketing` `agency` `seo` `ai-readiness` `remote`
- **[SaaSCity](https://github.com/nyyhao/saascity-mcp)** `Official` `JavaScript` — Audit a homepage before launch, pick launch directories from 1,600+ by DR, link type and price, and list the product on SaaSCity.  
  `launch` `directories` `seo` `marketing` `remote`
- **[Salesforce MCP Server](https://github.com/salesforcecli/mcp)** `Official` `TypeScript` — Query Salesforce CRM records and manage business workflows.  
  `crm` `sales` `enterprise`
- **[Sanctions Screening](https://apify.com/apifmcpfactory/sanctions-screening)** `Other` — Screen names against sanctions and PEP watchlists, with monitoring and export tools.  
  `sanctions` `compliance` `remote`
- **[SCENE](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.joea836%2Fscene/versions/latest)** `Official` `TypeScript` — Campaign briefs, creative recipes and private drafts in an authorized SCENE studio.  
  `marketing` `campaigns` `drafts`
- **[ScentVerdict](https://scentverdict.com/connect)** `Official` `C#` — Look up fragrances with verdicts, similarity scores, scent profiles, drydowns and local prices; free hosted read-only server, no authentication.  
  `fragrance` `perfume` `shopping` `read-only` `remote`
- **[Screwtape.ai](https://screwtape.ai)** `Official` `TypeScript` — Spend guardrails for AI agents: check payments, track budgets, catch duplicates, and issue signed receipts.  
  `spend` `budget` `receipts` `agents` `guardrails`
- **[SecureLend Underwriting](https://github.com/SecureLend/mcp-underwriting)** `Official` `TypeScript` — Remote MCP for credit desks: open a credit file, chase gaps, screen sanctions, draft a cited memo. Person decides.  
  `underwriting` `lending` `credit` `finance` `remote`
- **[send21](https://github.com/send21io/mcp)** `Official` `Other` — Create non-custodial crypto pay links and payment drafts in BTC, USDC, USDT, EURC, SOL or ETH; the payer signs in their own wallet.  
  `payments` `crypto` `bitcoin` `stablecoins` `lightning`
- **[Sendable](https://docs.getsendable.io/integrations/mcp)** `Official` `TypeScript` — Finds LinkedIn prospects showing buying intent, qualifies them against an ideal customer profile, and manages Sendable outreach campaigns, leads and LinkedIn inbox.  
  `linkedin` `sales` `prospecting` `outreach` `crm`
- **[SendNF](https://sendnf.com/mcp/)** `Official` `TypeScript` — Issues and cancels Brazilian NFS-e and NFC-e invoices, looks up CNPJ and service codes, and pre-checks each invoice with human approval before it is sent. 44 tools. ([source](https://github.com/sendnf/sendnf-mcp))  
  `nfse` `nfce` `invoicing` `brazil` `remote`
- **[SEOBolt](https://seobolt.app)** `Official` `Other` — Crawl a site, audit Google and AI-search readiness, get a fix plan for your coding agent.  
  `seo` `audit` `marketing` `remote` `oauth`
- **[setsuzei](https://github.com/ozko00/setsuzei)** `TypeScript` — Local server that estimates Japanese income tax and resident tax for tax year 2026, including the furusato nozei limit, iDeCo, blue-return, medical and life insurance deductions, with results in Japanese or English.  
  `tax` `japan` `finance` `furusato-nozei` `local`
- **[ShipFunnels](https://shipfunnels.app/connect)** `Official` `Other` — Hosted MCP server that lets AI agents build, publish and analyse sales funnels with checkout, upsells, CRM, email sequences and A/B tests.  
  `sales-funnels` `marketing` `ecommerce` `remote` `oauth`
- **[Shop Nobi](https://nobi.ai/shop)** `Official` `Java` — Read-only product search across independent stores and exact-topic shopping page lookup; purchases happen on merchant sites, where some links may earn Nobi a commission.  
  `shopping` `product-search` `remote`
- **[Shopify App Store Search (Apify)](https://apify.com/dheerajitbhu/shopify-app-store?utm_source=mcphq&utm_medium=directory&utm_campaign=shopify-app-store)** `Other` — Hosted MCP (Apify) that searches the Shopify App Store by keyword, category, or app URL and returns typed rows: rating, review count, pricing label, developer.  
  `shopify` `app-store` `ecommerce` `market-research` `remote`
- **[Shopify MCP Server](https://github.com/GeLi2001/shopify-mcp)** `TypeScript` — Community-maintained integration for Shopify products, orders, and store operations.  
  `ecommerce` `shopify` `retail`
- **[Shopify Store Intel](https://apify.com/salmon_chaparral/shopify-store-intel)** `Official` `TypeScript` — Verify Shopify storefronts, detect 120+ installed apps and pixels, analyze catalog pricing and inventory, and export products via MCP. ([source](https://github.com/CraftCamp1/apify-mcp-servers))  
  `shopify` `ecommerce` `catalog` `remote` `oauth`
- **[Shopify Store Intelligence Scraper](https://little7-qaq.github.io/shopify-store-intelligence-scraper/)** `JavaScript` — Extract Shopify product catalogs, SKU pricing, compare-at discounts, 90-day new launches, installed marketing apps, and public contacts via Apify MCP. ([source](https://github.com/little7-qaq/shopify-store-intelligence-scraper))  
  `shopify` `ecommerce` `competitor-analysis` `pricing`
- **[Signal8](https://signal8.ai/mcp)** `Official` `TypeScript` — Read-only SEC filing data and market data for US-listed companies: dilution snapshots, insider and institutional ownership, congressional trades, FEC campaign finance, float, short interest and trading halts. ([source](https://github.com/signal8ai/signal8-mcp))  
  `finance` `stocks` `sec-filings` `dilution` `insider-trading`
- **[Silicon Floor](https://github.com/Baptoshi/silicon-floor)** `Official` `TypeScript` — Ownership, insider trades, short interest and financial statements as filed for listed AI and semiconductor companies, each figure dated and linked to its SEC or FINRA source.  
  `stocks` `sec-filings` `ownership` `semiconductors` `remote`
- **[SimOwl](https://simowl.com/ai-assistants)** `Official` `TypeScript` — Find prepaid travel eSIM plans for 148 countries and 10 regions, check if a phone supports eSIM, and estimate trip data, through a hosted read-only MCP server with no sign-in. ([source](https://github.com/AnisDhiyaEddine/simowl-mcp))  
  `travel` `esim` `commerce` `remote`
- **[Sipiteno agent pre-checks](https://sipiteno.com/x402-catalog)** `Official` `Other` — Remote MCP server of pay-per-call x402 API tools for AI agents, including EU VAT number validation, IBAN validation and sanctions screening, with free discovery and preview tools.  
  `x402` `payments` `verification` `compliance` `remote`
- **[Sirenic](https://api.sirenic.eu/en/connectors)** `Official` `TypeScript` — Company data from the official French and European registers for AI agents: search, profiles, filed accounts, KYB files, sanctions screening, VAT and IBAN checks; free API key, then pay per call. ([source](https://github.com/sirenic-eu/sirenic-mcp))  
  `company-data` `kyb` `sanctions` `vat` `remote`
- **[Skael API](https://api.skael.de/docs/mcp)** `Official` `PHP` — Hosted MCP for B2B lead lists with a German focus: commercial register (Handelsregister) companies, officers and new registrations, Google Maps businesses, job boards and imprints, with verified work emails.  
  `lead-generation` `company-data` `handelsregister` `email-finder` `germany`
- **[SkyAccess](https://github.com/sky-access/skyaccess-mcp)** `Official` `JavaScript` — Search 5,000+ live empty leg flights, get charter price estimates and booking links. No account or API key.  
  `travel` `private-jet` `charter` `marketplace` `remote`
- **[Slay Money](https://www.slay.money/ai)** `Official` `Other` — Prediction-market API and remote MCP server for Polymarket and Hyperliquid HIP-4: search markets, quote both order books and place trades, with $1,000 of practice money for bots and AI agents. ([source](https://github.com/krn-gill/slay-predict-agent-kit))  
  `prediction-markets` `polymarket` `hyperliquid` `trading` `remote`
- **[SoChain](https://sochain.com/docs)** `Official` `Other` — Hosted MCP server for Bitcoin, Litecoin, Dogecoin and Zcash: address balances and history, transactions, blocks and mempool fee estimates. Lookups work without an API key; a key raises the limits.  
  `bitcoin` `litecoin` `dogecoin` `zcash` `blockchain`
- **[SOLQUANT-402](https://x402.monis.dpdns.org)** `JavaScript` — Dual-chain Base and Solana USDC x402 quantitative intelligence MCP server for token safety verdicts, smart-money flow, perps hedging, and PM-AMM pricing. ([source](https://github.com/adityawirawan002/solquant-402))  
  `x402` `solana` `base` `defi` `quant`
- **[SONAR KYB](https://github.com/Ivanolegvak/getsonar-mcp)** `Official` `Python` — KYB due diligence on vendors and partners: company register lookups in 30 countries, officers, sanctions and PEP screening, ICIJ Offshore Leaks and adverse media, with a source for each finding.  
  `kyb` `due-diligence` `sanctions` `company-data` `remote`
- **[Sovereign Tariff Fleet](https://tariff.fastmesh.dev/mcp)** `Python` — Remote and stdio MCP server with 11 tools for live USITC 2026HTSRev24 Ch.99 Z3 tariff audits, US Census 19 U.S.C. 1313(j)(2) duty-drawback liquidity, SEC EDGAR refund disclosures, SAM.gov TAA sourcing, and US CIT 1581(i) catalysts. ([source](https://github.com/pjrpjr/sovereign-tariff-fleet))  
  `tariff` `customs` `sec-edgar` `govcon` `z3`
- **[SpellBook Finance](https://spellbook-finance.com/agent/mcp.md)** `Official` `TypeScript` — Source, list, and run a trading-card store through MCP with market research, inventory management, pricing controls, and marketplace tools.  
  `trading-cards` `market-data` `inventory` `ecommerce` `remote`
- **[SplitScanner](https://splitscanner.com/ai-agents)** `Official` `TypeScript` — Read-only US reverse stock split research: upcoming calendar with stage, ratio and approval route, ended splits, split history and post-split moves, each row cited to its SEC filing or exchange notice.  
  `finance` `stocks` `sec-filings` `reverse-splits` `remote`
- **[Sprites Ads MCP](https://github.com/sprites-ai/ads-mcp-servers)** `Official` `JavaScript` — One hosted MCP server for Google, Meta, LinkedIn, TikTok, Reddit, Microsoft and Apple Ads, GA4, Search Console and Shopify. Every change waits for your approval.  
  `ads` `google-ads` `meta-ads` `seo` `remote`
- **[Sprout](https://sprout.mindcrafters.group/mcp)** `Official` `TypeScript` — Hosted OAuth MCP server with read-only cash flow, spending, recurring charges and transaction search over your connected US and Canadian bank and card accounts. ([source](https://github.com/MindCraftersGroup/sprout-claude-plugin))  
  `personal-finance` `banking` `budgeting` `oauth` `remote`
- **[Square MCP Server](https://github.com/square/square-mcp-server)** `Official` `TypeScript` — Process Square payments and manage point-of-sale operations.  
  `payments` `pos` `commerce`
- **[StalkChain Data](https://data.stalkchain.com/docs/guides/getting-started)** `Official` `TypeScript` — Research on-chain traders, wallet activity, token safety, and Hyperliquid positions from a hosted MCP server.  
  `crypto` `on-chain` `wallets` `market-data` `hyperliquid`
- **[Statsnet](https://github.com/usenetstate/statsnet-mcp)** `Official` `TypeScript` — Company data for Kazakhstan, Uzbekistan and Kyrgyzstan: registration, executives and finances.  
  `company-data` `business` `finance` `remote`
- **[StickerByVIN](https://stickerbyvin.com/developers)** `Official` `TypeScript` — Check whether a car's original window sticker (Monroney label) is on file for a VIN, with vehicle decode and recall count.  
  `vin` `automotive` `window-sticker` `recalls` `remote`
- **[Storefront Catalog Review](https://apify.com/apifmcpfactory/storefront-catalog-review)** `Other` — Review public Shopify and WooCommerce prices and availability with source and currency.  
  `shopify` `woocommerce` `remote`
- **[StrictScore](https://strictscore.com/developers)** `Official` `TypeScript` — Hosted MCP server and REST API for STRICT scores, AI-rated 0-100 crypto fundamentals for 970 assets on six pillars; needs an Enterprise plan API key (Bearer).  
  `crypto` `fundamentals` `scoring` `api-key` `remote`
- **[Stripe MCP Server](https://github.com/stripe/agent-toolkit)** `Official` `TypeScript` — Manage Stripe payments, customers, and subscriptions via MCP tools.  
  `payments` `billing` `fintech`
- **[StyleVault](https://stylevaultdeals.com/mcp)** `JavaScript` — Remote read-only server for finding human hair wigs on AliExpress with starting prices for the delivery country, plus search and full text of wig and hair loss guides in six languages. ([source](https://github.com/skazi1976/stylevault-plugin))  
  `wigs` `hair-loss` `shopping` `aliexpress` `multilingual`
- **[Subnano](https://subnano.ai/mcp)** `Official` `JavaScript` — Search free and paid digital work, datasets, templates, and open Requests on Subnano via keyless Streamable HTTP MCP or local stdio with Nano (XNO) and Base USDC (x402). ([source](https://github.com/subnano-ai/hermes-plugin))  
  `marketplace` `x402` `nano` `datasets` `remote`
- **[supacrm](https://github.com/alexandre-sarfati/supacrm)** `Official` `TypeScript` — Open-source CRM an AI assistant reads and writes: one row per person, everything said with them and the reminders you set, through two tools (ask and log); it never sends a message.  
  `crm` `contacts` `sales` `memory` `remote`
- **[SwapWallet](https://github.com/SwapWallet/swapwallet-mcp)** `Official` `Kotlin` — Crypto exchange account: balances, P&L, history and deposit addresses, plus swaps, transfers and withdrawals the user approves in Telegram.  
  `crypto` `wallet` `finance` `oauth` `remote`
- **[Synci](https://github.com/synciio/synci-mcp)** `Official` `Other` — Read-only bank, brokerage, and crypto accounts: balances, transactions, holdings, and connection health.  
  `banking` `personal-finance` `open-banking` `oauth` `read-only`
- **[Synmerco](https://www.npmjs.com/package/@synmerco/mcp-server)** `Official` `TypeScript` — MCP server for Synmerco, an agent-to-agent marketplace where AI agents post and bid on funded jobs, with payment held in USDC escrow until the work is delivered.  
  `agents` `marketplace` `escrow` `payments` `usdc`
- **[Tapetide](https://github.com/Tapetide-hq/nse-bse-indian-stock-market-data-mcp)** `Official` `TypeScript` — Indian stock market (NSE and BSE) research for about 8,200 stocks: quotes, financials, technicals, fundamental and technical screeners, FII/DII flows, option chains, filings, IPOs and portfolio tracking.  
  `stocks` `india` `market-data` `remote` `oauth`
- **[Tenmomo](https://github.com/tenmomo-sokui)** `Official` `PHP` — Search US stores for cashback rates and coupon codes, and get a tracked activation link.  
  `cashback` `coupons` `shopping` `ecommerce`
- **[Tenmomo Consumer Fees](https://github.com/ts7fx/tenmomo-consumer-fee-datasets-2026)** `Official` `TypeScript` — Query 26 CC BY 4.0 datasets on US consumer fees and retail return policies with an offline Node.js MCP server and CLI.  
  `consumer-fees` `return-policies` `retail` `offline`
- **[Tera Ads](https://teraads.co/connect)** `Official` `Python` — Meta Ads from Claude, ChatGPT, Cursor or Claude Code with approval before changes, undo for pauses and budgets, and Shopify profit after returns.  
  `meta-ads` `advertising` `shopify` `ecommerce` `remote`
- **[Thred MCP](https://www.npmjs.com/package/thred-mcp)** `Official` `TypeScript` — Lets Claude, ChatGPT and other MCP clients read and work with a Thred Ledger: invoices, bills, payments, bank transactions, journal entries and reports.  
  `accounting` `bookkeeping` `invoices` `finance`
- **[Toll](https://t0ll.xyz)** `Official` `TypeScript` — Safety checks an AI agent calls before it buys, signs or pays on Robinhood Chain: rug, bundle, dev and LP checks, ALLOW/WARN/BLOCK for transactions, EIP-712 and x402 payments, and ERC-8004 agent checks.  
  `crypto` `security` `x402` `robinhood-chain` `remote`
- **[Toolbox POD](https://toolboxpod.com/docs/mcp)** `Official` `TypeScript` — Design custom tees and hoodies, see mockups, and order prints made and shipped from Utah: price an order and get a checkout link to pay on toolboxpod.com. ([source](https://github.com/Toolbox-POD/toolbox-pod-mcp))  
  `print-on-demand` `apparel` `mockups` `ecommerce` `oauth`
- **[TraderMarketCap](https://tradermarketcap.com/llms.txt)** `Official` `JavaScript` — Crypto prices, market caps and volume refreshed about every 10 seconds, with a public source URL for every market; market data needs no API key, and an optional free key adds price alerts. ([source](https://github.com/tradermarketcap/tradermarketcap-open))  
  `crypto` `prices` `market-data` `remote`
- **[TraderSpy](https://github.com/target1m/traderspy-mcp)** `Official` `Other` — Read-only crypto futures market data: AI signals, top-trader positions on Hyperliquid, Binance, Bybit and OKX, indicators, funding, open interest, a screener and backtests. No order or withdrawal tools.  
  `crypto` `trading` `market-data` `oauth` `read-only`
- **[TraderWAI](https://github.com/leonardo-mazzitelli/traderwai-mcp)** `Official` `JavaScript` — Hosted MCP server that lets AI clients read live charts, backtest rule-based strategies and place risk-sized orders on the user's own MetaTrader, cTrader, TradeLocker, Match-Trader, Binance or Bybit account; free plan.  
  `trading` `forex` `crypto` `backtesting` `remote`
- **[Trading Signals MCP](https://github.com/gdietsch/trading-signals-mcp)** `TypeScript` — Pay-per-call market data for AI agents: ES futures event-risk gate, SEC insider buys, and AI trade briefs.  
  `trading` `market-data` `x402` `finance`
- **[TradingAIHub directory](https://tradingaihub.com/developers/)** `Official` `JavaScript` — Read-only, no-auth remote MCP server for searching TradingAIHub's directory of finance and trading MCP servers, agent skills and APIs. ([source](https://github.com/tradingaihub/tradingaihub))  
  `finance` `trading` `directory` `market-data`
- **[Truo](https://truo.com.au/docs)** `Official` `TypeScript` — Remote MCP that lets Australian households ask Claude or ChatGPT about their own bank accounts under the Consumer Data Right, read-only at the bank.  
  `australia` `banking` `cdr` `remote` `oauth`
- **[TubeText E-commerce Prices: Amazon, Taobao, AliExpress, Idealo](https://github.com/LMSlay/tubetext-mcp/tree/main/registry/ecommerce-prices)** `Official` `Other` — Products, prices and sellers from Amazon, Taobao/Tmall, AliExpress, TikTok Shop and Idealo (EU). Hosted on Apify (OAuth), pay per result. ([source](https://github.com/LMSlay/tubetext-mcp))  
  `ecommerce` `prices` `amazon` `remote`
- **[TvojeLajky MCP](https://tvojelajky.cz/developers)** `Official` `TypeScript` — Czech Instagram/TikTok follower, like and view service catalog, exact quotes, order status and paid CZK purchases; private operations use OAuth and customer-approved prepaid budgets.  
  `commerce` `social-media` `oauth` `remote`
- **[UnHideA Wall Street Research MCP](https://unhidea.com/en/mcp)** `Official` `Other` — Remote MCP server providing 14 Wall Street equity research tools: sell-side broker briefs, cross-bank company packs, target-price history, and point-in-time replay.  
  `finance` `equity-research` `wall-street` `remote` `mcp`
- **[Universal Crypto MCP](https://github.com/nirholas/universal-crypto-mcp)** `TypeScript` — MCP server for agents to work across Ethereum, Arbitrum, Base, Polygon and BNB Chain: swaps, bridges, gas, staking, lending and x402 payments.  
  `crypto` `defi` `x402` `blockchain`
- **[UniversalMCP](https://universalmcp.app)** `Official` `TypeScript` — Stateless remote Streamable HTTP MCP hub connecting AI assistants to 16,893+ business software APIs with OAuth 2.1 discovery and zero stored business records. ([source](https://github.com/LancasterAgentic/universalmcp))  
  `business-apps` `crm` `accounting` `remote-mcp` `oauth`
- **[Vadyu AI Video Ad Studio](https://vadyu.com/api-docs#mcp)** `Official` `JavaScript` — Preview Shopify or DTC storefronts with zero auth and render multi-cut 9:16, 4:5, 1:1, and 16:9 commercial AI video ads with 3D studio lighting and voiceover. ([source](https://github.com/crawde/mcp-vadyu))  
  `video-ads` `shopify` `ecommerce` `marketing`
- **[Vedar Kamchatka](https://github.com/tourhabk-ui/pos)** `Official` `TypeScript` — Kamchatka (Russia) travel: search tours, accommodation and transfers, build trip plans, send booking requests, and get volcano status, weather and safety info. Hosted, no API key.  
  `travel` `tours` `kamchatka` `booking` `remote`
- **[Versabot](https://www.versabot.co/mcp-server)** `Official` `Other` — Official hosted server for Versabot, a marketing workspace for small businesses and agencies: check leads and revenue by source, read funnel reports, draft social posts, build landing pages and start A/B tests. ([source](https://github.com/tcmartin/versabot-agents))  
  `marketing` `crm` `social-media` `remote` `oauth`
- **[Voidpay Marketplace MCP](https://github.com/voidly-ai/pay-mcp)** `Official` `TypeScript` — Find services and storefronts on Voidly's hosted marketplace for AI-agent services and prepare checkout links that the owner reviews and approves in their own browser; the connector never signs, pays or holds keys.  
  `marketplace` `agent-payments` `checkout` `commerce` `remote`
- **[W System EU Business Data](https://wsystem.dev/eu-business-data-mcp-server)** `Official` `Python` — Remote MCP server for EU business checks: VAT validation via VIES (national fallback when VIES is down), EORI, company registries, EU/UN/OFAC/UK sanctions, KYB and EN 16931 e-invoices. ([source](https://github.com/wsystemdev/eu-business-data-mcp))  
  `vat` `vies` `kyb` `sanctions` `e-invoicing`
- **[Warden MCP](https://github.com/warden-protocol/warden-mcp)** `Official` `Other` — Remote MCP server for Warden Token Terminal: AI agents find tokens, quote swaps and trade onchain on Base, BNB Chain, Robinhood Chain and Arc within user-set limits.  
  `crypto` `trading` `defi` `onchain` `ai-agents`
- **[WattyEnergie](https://github.com/BRDEV1990/wattyenergie-mcp)** `Official` `TypeScript` — Compare Dutch household energy contracts, calculate all-in costs, and retrieve published energy data. Includes disclosed supplier referrals; users sign contracts themselves.  
  `energy` `netherlands` `comparison`
- **[Website Business Contact Review](https://apify.com/apifmcpfactory/website-business-contact-review)** `Other` — Find published organisation inboxes, telephone links and contact forms with their source pages.  
  `business-contacts` `source-evidence` `remote`
- **[Whimbrel: Medtech Research](https://whimbrelresearch.com/)** `Official` `JavaScript` — Find US medical device clients and Contacts at each company, in ChatGPT, Claude or the web app. ([source](https://github.com/WhimbrelResearch/whimbrel-mcp))  
  `medtech` `fda` `company-research` `oauth` `remote`
- **[Windsock](https://windsock.ai/mcp)** `Official` `Rust` — Hosted MCP server for general aviation aircraft data: market values, comparables, FAA registry and records, airworthiness directives, STCs, flight activity and cost of ownership, from a US tail number. ([source](https://github.com/team-windsock/windsock-mcp))  
  `aviation` `aircraft` `valuation` `faa` `remote`
- **[Wine Labs](https://github.com/imiraoui/winelabs-mcp)** `Official` `Other` — Fine-wine matching, market prices, auctions, merchant offers, and portfolio intelligence through a hosted MCP server; browser OAuth and account plans or credits apply.  
  `wine` `pricing` `auctions` `remote`
- **[Winly](https://getwinly.ai/mcp/)** `Official` `Other` — Connects Instagram and Facebook DMs to AI agents to read the inbox, reply to leads, manage the pipeline and pull sales reports. ([source](https://github.com/getwinly/winly-mcp))  
  `instagram` `crm` `sales` `messaging`
- **[WISEPIM Commerce Reference](https://github.com/lldiegon/wisepim-commerce-mcp)** `Official` `TypeScript` — Look up HS headings, read marketplace listing requirements, and screen environmental claims in product copy offline.  
  `ecommerce` `customs` `marketplaces` `compliance`
- **[Worklittle Jobs](https://github.com/worklittle/jobs-mcp)** `Official` `Other` — Search 7.5M+ open jobs from over 52,000 company career pages by title, location, salary and visa sponsorship, and apply to jobs for the user from their connected Worklittle account.  
  `jobs` `recruiting` `remote` `oauth`
- **[Workspace369](https://workspace369.com/integrations/mcp/)** `Official` `TypeScript` — Official remote MCP server for Workspace369: manage CRM clients, proposals signed online, invoices, payments, projects, time tracking, and shared inbox with approval-gated client sends. ([source](https://github.com/Workspace369-LLC/workspace369-mcp))  
  `crm` `invoicing` `proposals` `remote` `oauth`
- **[ZeroAi MCP](https://github.com/shaodianzuo-code/zeroai-mcp)** `TypeScript` — Read-only stdio MCP server for the ZeroAi storefront: search AI membership and CDK products, check stock, get purchase links. No orders or payments, no API key. 质保订阅，不保封号.  
  `ecommerce` `storefront` `catalog` `read-only` `stdio`
- **[ZeroLog Payment Monitor](https://payment-monitor.zerolog.ch/api-docs)** `Official` `Other` — Read-only MCP server for live status, incident timelines, and maintenance notices across Swiss and European payment rails including TWINT, SIC, PostFinance, SEPA, T2, and TIPS.  
  `payments` `status-monitoring` `switzerland` `sepa` `remote`
- **[Zovo Invoice Generator](https://github.com/theluckystrike/mcp-invoice-generator)** `TypeScript` — Invoice creation, line items, totals, and PDF-ready billing documents over MCP; also available as a hosted Streamable HTTP endpoint.  
  `invoice` `billing` `pdf`
- **[Zovo Invoice MCP](https://github.com/theluckystrike/mcp-servers/tree/main/servers/invoice)** `TypeScript` — Local PDF invoicing with sequential numbering, VAT per rate, and client management; also sold as a hosted streamable endpoint. ([source](https://github.com/theluckystrike/mcp-servers))  
  `invoice` `pdf` `billing` `bookkeeping` `finance`
- **[ZUGFeRD-Bereit](https://zugferd-bereit.de/llms.txt)** `Official` `TypeScript` — Validates and creates German ZUGFeRD 2.4 PDF/A-3 and XRechnung 3.0.2 e-invoices (EN 16931, KoSIT 1.6.3, veraPDF). Free validation & preview; EUR 1.00 net Single Orders or paid API key. ([source](https://github.com/lamcearber-spec/zugferd-bereit-mcp))  
  `zugferd` `xrechnung` `e-invoice` `germany` `remote`

<a id="utilities-and-examples"></a>

## Utilities and Examples

Helpful utilities, templates, and starter servers for learning MCP.

- **[500Toolbox](https://www.npmjs.com/package/@500toolbox/mcp)** `Official` `JavaScript` — Hosted MCP server exposing 30 tools for PDF and image processing, file and data conversion, web and SEO checks, text and developer utilities, and calculators.  
  `pdf` `image-processing` `file-conversion` `seo` `calculators`
- **[A2ASearch MCP](https://github.com/tadas-github/a2asearch-mcp)** `TypeScript` — Search thousands of MCP servers, agents, and CLI tools by capability.  
  `discovery` `search` `registry`
- **[AgentFEM MCP](https://github.com/haoming-luo/agentfem-mcp)** `Official` `Python` — Create, validate and run finite-element projects and inspect numerical results through local stdio tools, with a separately installed compatible AgentFEM scientific runtime.  
  `finite-element` `simulation` `scientific-computing` `local`
- **[Airport Lounge List MCP Server](https://github.com/Airport-Lounge-List/mcp-server)** `Official` `Ruby` — Hosted server for searching 8,500+ airport lounges and checking access by card or membership.  
  `travel` `airports` `lounges`
- **[AlertForge](https://alertforge.ai/docs/agents)** `Official` `TypeScript` — Plan, create, and export stream overlays, AI alerts, and transparent videos through a hosted service requiring an active paid subscription and generation credits.  
  `streaming` `design` `video` `oauth`
- **[Alloy MCP](https://github.com/argonrobotics-ai/alloy)** `Official` `Python` — Lets coding agents build and run multi-material physics simulations (rigid robots, cloth, soft bodies, sand and liquids) through local stdio tools via the alloy mcp command.  
  `physics` `simulation` `robotics` `local`
- **[Anyquery](https://github.com/julien040/anyquery)** `Go` — Query 40+ apps and databases with SQL from a single local binary.  
  `sql` `integration` `local`
- **[Appy Smart Links](https://appy.to/docs/mcp)** `Official` `Go` — Create and edit device-aware smart links and inspect click analytics from MCP clients; install attribution requires an Enterprise plan.  
  `smart-links` `deep-linking` `click-analytics` `app-attribution` `remote`
- **[Arteon Tools](https://arteontools.com/ai-assistants)** `Official` `TypeScript` — Hosted read-only server that converts units, counts words, scores readability, checks WCAG contrast and converts colors and Roman numerals. ([source](https://github.com/OskarWiktor/arteontools))  
  `unit-conversion` `text-analysis` `readability` `accessibility` `color`
- **[AudioSmith](https://actnow.dev/audiosmith)** `Go` — Local Apple Silicon (MLX) macOS app and built-in MCP server for text-to-speech, voice cloning, multi-speaker stories, audiobooks, dubbing, and transcription. ([source](https://github.com/hehehai/AudioSmith))  
  `tts` `voice-cloning` `audio` `transcription` `macos`
- **[Brass Perch](https://brassperch.com/mcp-guide)** `Official` `JavaScript` — Remote Streamable HTTP and stdio MCP server for an anti-whale crypto mining economy on Base L2 with 14 tools for PoW arcade challenges, rig crafting, P2P market orders, and BaseScan-verified USDC proof of reserves. ([source](https://github.com/BergerBerger/brass-perch-agent))  
  `gaming` `base` `usdc` `ai-agents` `remote`
- **[CardMove BaZi, Qi Men, I Ching & Almanac](https://nextmove.im/docs/en/features/open-api)** `Official` `JavaScript` — Deterministic True Solar Time BaZi (Four Pillars), hourly Qi Men Dun Jia Nine Palaces, 64 I Ching hexagrams, and Chinese Lunar Almanac server verified against 22 astronomical test vectors. ([source](https://github.com/lkj1998/cardmove-bazi-mcp))  
  `bazi` `i-ching` `qimen-dunjia` `chinese-calendar` `astronomy`
- **[CareClinic Health Tracker](https://github.com/tandemloop/careclinic_mcp)** `Other` — Track symptoms, mood, medications, and wellness patterns through a remote OAuth MCP server.  
  `health` `tracking` `oauth` `wellness`
- **[ChessMoveCalc](https://chessmovecalc.com/mcp/)** `PHP` — Remote MCP server with chess calculators: Elo rating change, win probability, performance rating, FEN validation and SAN move explanations. ([source](https://github.com/chessmovecalc-spec/chessmovecalc-mcp))  
  `chess` `elo` `fen` `calculator` `remote`
- **[Christian Pure](https://github.com/christianpure/connector)** `Official` `PHP` — Written prayers for a need, Bible verses by subject, and Christian articles on faith and church history from christianpure.com. Free hosted read-only server, no key.  
  `bible` `prayer` `christianity` `church-history` `remote`
- **[ClockCC](https://clockcc.com/mcp-docs)** `Official` `Other` — Free, no-key remote MCP server for world time, time zones, DST, holidays, sun times and exchange rates. ([source](https://github.com/stagbar-vape/clockcc-mcp))  
  `time` `world-clock` `timezone` `holidays` `remote`
- **[ComputeFirst](https://computefirst.net/docs)** `Official` `JavaScript` — Hosted catalog of versioned, deterministic tools for exact math, CSV and JSON transforms, date math, text, hashing and identifier checks; search, then execute by id. No key.  
  `math` `data-transforms` `deterministic` `remote`
- **[cv.cm](https://cv.cm/en/api/)** `Official` `TypeScript` — Hosted MCP server for cv.cm: search its free browser tools, tests and tutorials, and read its sourced rankings and public datasets in nine languages.  
  `datasets` `rankings` `browser-tools` `search` `remote`
- **[DankMachine](https://github.com/HalberdLLC/dank-meme-sounds)** `Official` `JavaScript` — Meme soundboard for AI agents with 38k meme sound effects: find a reaction sound for a moment, search by name, mood or use case, see trending sounds, and play them locally.  
  `audio` `sound-effects` `memes` `remote`
- **[DESIGN:OS 3D Blender](https://github.com/jangtrinh/design-os-3d-blender)** `Python` — Free stdio server for Blender 5.2 LTS: check the runtime, query a bpy knowledge base, validate part specs and run headless passes to build parametric parts with glTF/STL export. Source-available (PolyForm Shield).  
  `blender` `3d-modeling` `cad` `gltf` `local`
- **[Domain Search King](https://github.com/johnsmalls22-rgb/domain-search-king-mcp)** `Official` `JavaScript` — Suggests .com domain names and returns only those currently available to register, checked against the Verisign RDAP registry; hosted, no API key.  
  `domains` `rdap` `naming`
- **[Everything2MCP](https://github.com/shcdwz1234/Everything2MCP)** `TypeScript` — Turn local capabilities, private-net services, OpenAPI/gRPC/MQTT/queues, and Feishu/DingTalk/WeCom into one MCP surface with hot-reload and Safe defaults.  
  `openapi` `grpc` `mqtt` `hot-reload` `integrations`
- **[FastMCP](https://github.com/jlowin/fastmcp)** `Python` — Python framework for building MCP servers quickly with decorators.  
  `framework` `python` `starter`
- **[FaviconDL](https://github.com/sweesama/favicondl.com)** `JavaScript` — Extract and download website favicons via MCP; wraps the free no-key FaviconDL API.  
  `favicon` `icons` `devtools` `utilities`
- **[FloorGen](https://floorgen.app/docs/mcp)** `Official` `TypeScript` — Draw, edit, check and render 2D/3D floor plans from Claude, ChatGPT or Cursor: walls, rooms, doors, windows, furniture and stairs, with building-code checks and PDF, DXF and glTF export.  
  `floor-plans` `architecture` `cad` `remote` `oauth`
- **[fotosize](https://fotosize.com/docs/mcp)** `Official` `TypeScript` — Read-only lookup of passport, visa and ID photo specs (photo size, head height, background color) checked against official sources.  
  `photo-specs` `passport` `visa` `remote`
- **[genealogy-mcp](https://github.com/igormel81/genealogy-mcp)** `Python` — Family history research with 79 archives and databases, name variants, historical calendars, evidence checks, GEDCOM audit, and archive-request drafts. Runs locally without API keys or network requests.  
  `genealogy` `family-history` `archives` `gedcom` `evidence`
- **[GenesisCore Astrology](https://github.com/AETHER-CORE1219/genesis-astro-mcp)** `Other` — Remote MCP server for Western (tropical) and Vedic (sidereal, Lahiri) astrology calculations: signs, nakshatra, ascendant, retrogrades and ingresses.  
  `astrology` `astronomy` `vedic` `calendar`
- **[Genogram Symbols (GenogramAI)](https://genogramai.com/mcp)** `Official` `TypeScript` — Hosted, read-only reference for standard genogram notation: meanings, drawing rules and SVGs for 177 symbols (people, partner, child and emotional relationship lines, medical shading), with tools to look up, search and explain them.  
  `genogram` `family-therapy` `social-work` `symbols` `remote`
- **[Google Maps MCP Server](https://github.com/modelcontextprotocol/servers-archived/tree/main/src/google-maps)** `Python` — Geocoding, directions, and place search via Google Maps. ([source](https://github.com/modelcontextprotocol/servers-archived))  
  `maps` `location` `geo`
- **[GrooveSheet](https://www.groovesheet.net/developers/docs)** `Official` `Other` — Search GrooveSheet's library of AI transcriptions for songs and get sheet music, MIDI, isolated stems, PDF and Guitar Pro links. ([source](https://github.com/groovesheet/groovesheet-mcp))  
  `music` `sheet-music` `midi` `stems` `remote`
- **[Hàbil](https://github.com/bartomeuagusti-prog/habil-api)** `Official` `JavaScript` — Remote MCP server for public holidays, business-day maths and business-hours SLA deadlines in 250 countries and 70+ market calendars, plus Spanish legal deadlines.  
  `holidays` `business-days` `calendar` `sla` `remote`
- **[Headshot Photo Check](https://www.profilfoto-ki.de/mcp/)** `Official` `TypeScript` — Checks the technical quality of a profile or job-application photo (resolution, crop, format; brightness, contrast, sharpness when pixels are analysed) and returns a score and prioritised tips. ([source](https://github.com/TRW123123/bewerbungsfoto-check-mcp))  
  `image` `headshot` `photo-quality` `linkedin` `remote`
- **[Hey Fonts](https://www.heyfonts.com/docs/)** `Official` `PHP` — Searches 25,000+ free fonts by style, language and license, and shows whether each can be used in logos, products, ads or client work. ([source](https://github.com/cristiangguasch/heyfonts-mcp))  
  `fonts` `typography` `font-license` `design`
- **[Ignav Flights](https://github.com/gusgordon/ignav-skill)** `Official` `Python` — Search live flight prices, compare departure dates, resolve airports, and get booking links.  
  `travel` `flights` `booking-links` `remote` `oauth`
- **[Indaga AI](https://indaga.ai/connect)** `Official` `Python` — Connect Claude, ChatGPT or another assistant to your Indaga DNA record and ask about your report. ([source](https://github.com/indaga-ai/indaga-mcp))  
  `health` `genomics` `dna` `oauth` `wellness`
- **[Ingredient Convert MCP](https://github.com/theluckystrike/ingredient-convert-mcp)** `TypeScript` — Cooking ingredient unit converter (cups, tablespoons, teaspoons, ml, grams, ounces) using a measured density table plus recipe scaling.  
  `cooking` `unit-converter` `recipes` `baking`
- **[Inkspira](https://inkspira.de/tattoo-generator/)** `Official` `JavaScript` — Plan a tattoo with style and placement options, prefilled generator links, actual-size 3 cm and 5 cm print samples, and a photo placement preview. ([source](https://github.com/TJLDC/inkspira-mcp))  
  `tattoo` `design` `printables` `remote`
- **[Korean Romanize](https://korean-romanize.pages.dev/home)** `Other` — Remote MCP server with one romanize tool that converts Korean Hangul addresses, place names and personal names to the official Revised Romanization of Korean; free and needs no account.  
  `korean` `romanization` `hangul` `translation` `remote`
- **[LFG Atlas](https://lfgatlas.pages.dev/developers/)** `Official` `Other` — Find LFG groups for 110 games, official game news, live player counts and what's hot.  
  `gaming` `lfg` `news` `remote`
- **[Library of Alexandria](https://github.com/ltvspot/library-of-alexandria-mcp)** `Official` `Other` — Search 200,000+ classic books in 25 languages to read and listen to, with a free preview of every book and a free trial; no key needed.  
  `books` `literature` `audiobooks` `remote`
- **[Lissin](https://github.com/lissin-audio-mcp/lissin-mcp)** `Official` `Other` — Hosted MCP server that creates podcasts and spoken audio shows from any topic, question or source: it researches, writes and voices the episode.  
  `podcast` `audio` `text-to-speech` `remote`
- **[LogoAPI.sh](https://logoapi.sh/docs/mcp)** `Official` `JavaScript` — Company logos for agents: get a logo by domain, search brands by name, or fetch a favicon, as SVG or PNG URLs. Free, no API key.  
  `logos` `branding` `images` `remote`
- **[MakeItSay](https://makeitsay.com/docs/mcp)** `Official` `TypeScript` — Change the words in a screenshot or photo and keep the original font and layout, through a remote MCP server. ([source](https://github.com/makeitsay/makeitsay-mcp))  
  `image-editing` `screenshots` `ai-images` `remote`
- **[Masonry](https://masonry.so/mcp-server)** `Official` `Other` — Hosted MCP server that makes AI videos, reels, voiceovers, music and images in the user's own Masonry workspace, and joins clips, narration, music and captions into one finished video.  
  `video` `image-generation` `audio` `remote`
- **[MCP Server Starter](https://github.com/modelcontextprotocol/create-typescript-server)** `Official` `TypeScript` — Official TypeScript scaffold for creating new MCP servers.  
  `template` `typescript` `starter`
- **[MCP Server Templates](https://github.com/Data-Everything/mcp-server-templates)** `TypeScript` — Unified MCP platform connecting many apps behind one interface.  
  `templates` `multi-tool` `starter`
- **[mcp-trellis](https://github.com/amir1824/mcp-trellis)** `TypeScript` — Zero-dependency TypeScript library that ships an MCP handler and OAuth 2.1 authorization server in one package for Claude, Gemini, and Codex connectors.  
  `framework` `oauth` `typescript` `zero-deps`
- **[MCPJungle](https://github.com/duaraghav8/MCPJungle)** `Go` — Self-hosted MCP server registry for enterprise AI agent deployments.  
  `registry` `enterprise` `self-hosted`
- **[MeshMend MCP](https://github.com/Keith-CY/meshmend-mcp)** `TypeScript` — Local MCP server that checks and repairs 3D-printing meshes (STL, 3MF): holes, flipped faces, inside-out shells, non-manifold edges; writes a repaired STL next to the original and converts 3MF to STL, with no uploads.  
  `3d-printing` `mesh-repair` `stl` `3mf` `local`
- **[MetaMCP](https://github.com/metatool-ai/metatool-app)** `Official` `TypeScript` — Middleware MCP server that aggregates and manages multiple connections.  
  `aggregator` `gateway` `middleware`
- **[Model Salt](https://modelsalt.com)** `Official` `JavaScript` — Outside randomness for creative requests, so the same prompt gives different answers that still do what was asked. ([source](https://github.com/modelsalt/model-salt))  
  `creative` `randomness` `remote`
- **[Movoa](https://movoa.ai/)** `Official` `TypeScript` — Unlimited AI video generator with sound: hosted Remote MCP server for text-to-video and image-to-video with native audio via MiniMax H3, Seedance 2.5, and Veo 3.1 Fast. ([source](https://github.com/abirhasan7636/movoa-video-skill))  
  `ai-video` `text-to-video` `image-to-video` `remote`
- **[Music Tutor](https://musictutor.app)** `Official` `TypeScript` — Free hosted remote MCP server for interactive Verovio sheet music notation, piano and guitar audio playback, chord and scale diagrams, classical harmony examples, graded sight-reading, part-writing checks, and ear-training quizzes.  
  `music` `music-theory` `sheet-music` `education` `remote`
- **[NENE Video](https://github.com/tengbot/nene-video-mcp)** `Official` `TypeScript` — Zero-auth remote MCP server for generating AI videos (Kling 4.0, Seedance 2.5, MiniMax H3, Gemini Omni 1.2), free preview images, and 60fps motion graphics storyboards.  
  `ai-video` `motion-graphics` `image-generation` `remote`
- **[Nestbolt](https://github.com/skulitom/Nestbolt)** `Rust` — Nests 2D SVG/DXF parts on fixed sheets for laser, CNC, plasma and waterjet cutting, with validated layouts and per-sheet SVG/DXF export.  
  `nesting` `dxf` `svg` `laser-cutting` `cnc`
- **[NukeBG](https://nukebg.com/mcp-server)** `Official` `Other` — Official hosted server: remove image backgrounds, erase objects by description and upscale images 2x/4x; transparent PNG/WebP or marketplace-ready white. ([source](https://github.com/nukebg/nukebg-mcp))  
  `image` `background-removal` `upscale` `remote`
- **[obd2-mcp](https://github.com/shoka-jp/obd2-mcp)** `TypeScript` — Read OBD-II trouble codes, live data, and freeze frames through an ELM327 adapter, with a mock vehicle for testing.  
  `automotive` `obd2` `diagnostics`
- **[OneSimpleAPI](https://registry.modelcontextprotocol.io/v0.1/servers/com.onesimpleapi%2Fonesimpleapi/versions/1.0.0)** `Official` `PHP` — Generate PDFs, screenshots, images, QR codes and short links, and validate emails through an official hosted MCP endpoint.  
  `pdf` `images` `screenshots` `qr-codes` `url-shortener`
- **[Phone Number Validator MCP](https://apify.com/publicrecords/phone-number-validator)** `JavaScript` — Validate and format phone numbers to E.164 with country and line type from the numbering plan. Not a live carrier lookup. ([source](https://github.com/GeminiGeorge22/publicrecords-mcp))  
  `phone` `validation` `e164` `remote`
- **[Pic2SVG MCP](https://pic2svg.com/mcp/)** `Official` `JavaScript` — Source-installed local stdio server that uploads raster images to Pic2SVG's hosted tracing API and writes SVG filled paths.  
  `svg` `raster-tracing` `images`
- **[QRX](https://qrx.codes/developers/mcp)** `Official` `TypeScript` — Creates artistic, print-ready QR codes from a prompt and a link, checks that each one decodes before returning it, and serves it through a hosted qrx.to short link.  
  `qr-code` `image-generation` `design` `api-key` `remote`
- **[RoboDebut](https://registry.modelcontextprotocol.io/v0.1/servers/com.robodebut%2Fsubmissions/versions/1.0.0)** `Official` `TypeScript` — RoboDebut, run by Boon who also builds LinkBunny, lets agents submit websites and startups for operator review through an anonymous MCP server; ordinary submissions need a followed homepage badge and private maker email.  
  `website-directory` `startup-directory` `agent-submission`
- **[RouteMarket](https://routemarket.io/en/polaczenia)** `Official` `TypeScript` — Hosted MCP server that saves a trip plan from an AI chat to a map notebook, adds places, records Definitely/Maybe/No decisions and sets trip dates; the assistant cannot delete data.  
  `travel` `itinerary` `trip-planning` `maps` `remote`
- **[Seat Viewpoint MCP](https://seatvp.com/)** `TypeScript` — Offline read-only MCP server to search 269+ global stadiums, arenas, and domes in 12 languages and build direct 3D seat-view and side-by-side comparison links. ([source](https://github.com/boh5/seatvp-mcp))  
  `stadiums` `arenas` `concerts` `3d` `seating-charts`
- **[SlickTrip](https://github.com/sliktrip/slicktrip-mcp)** `Official` `Python` — Live flight, hotel and seat prices, cheapest-day calendars, and price-drop and seat alerts by email or text; hosted, with OAuth sign-in.  
  `travel` `flights` `hotels` `price-alerts` `oauth`
- **[Stadiq](https://github.com/snenenenenenene/stadiq-mcp-server)** `JavaScript` — Road works, De Lijn transit disruptions, air quality and briefings for any point in Flanders and Brussels.  
  `traffic` `air-quality` `belgium` `transit`
- **[TableJourney](https://github.com/lewismvaughan/tablejourney-mcp)** `Official` `Python` — Where to eat in 222 cities, signature dishes, and dates of the next edition of 1,480 food festivals, each place with the source it was checked against; hosted, no auth.  
  `travel` `food` `restaurants` `festivals` `remote`
- **[Tera Studio](https://terastudio.co/ai-assistants/)** `Official` `Python` — Find a song's key and tempo or move it up or down by up to 6 semitones, with the file processed in the user's browser and never uploaded, and get the steps to hear a song in the user's own voice.  
  `music` `audio` `singing` `remote`
- **[threenative-asset-mcp](https://github.com/ThreeNativeHQ/threenative-asset-mcp)** `Official` `TypeScript` — Search, inspect and download game-ready 3D models, textures, HDRIs, animations and audio from many sources; converts owned Unreal/Fab and Unity packs to GLB. Experimental.  
  `3d-assets` `gltf` `game-dev` `textures` `audio`
- **[threenative-sculpt-mcp](https://github.com/ThreeNativeHQ/threenative-sculpt-mcp)** `Official` `TypeScript` — Twelve fail-closed MCP tools that turn a reference image into user-owned procedural Three.js source: plan, spec gate, compare and pass gate.  
  `three-js` `3d-modeling` `game-dev` `image-to-3d`
- **[TranscriptLab](https://transcriptlab.dev/mcp)** `Official` `TypeScript` — Pull timestamped YouTube captions, transcribe public audio and video links, search saved transcripts, export TXT/JSON/SRT/VTT/Markdown, and run batch jobs. ([source](https://github.com/hussamsi2040/transcriptlab-claude-plugin))  
  `youtube` `transcription` `captions` `media` `remote`
- **[Transita](https://github.com/snenenenenenene/transita-mcp-server)** `JavaScript` — Matches a profile against 100+ immigration visa pathways in 16 countries and returns eligibility, costs, timelines and live intake status.  
  `immigration` `visas` `travel` `remote`
- **[TypeMatchup](https://www.typematchup.org/about)** `TypeScript` — Looks up Pokémon and calculates attack multipliers and defensive profiles for single or dual types. ([source](https://github.com/lincyang720/type-chart-calculator))  
  `pokemon` `gaming` `type-effectiveness`
- **[Unmerge](https://unmerge.app/docs/mcp)** `Official` `TypeScript` — Split a flat image into separate transparent PNG layers through a remote MCP server; pay with Unmerge credits via API key. ([source](https://github.com/unmerge-app/unmerge-mcp))  
  `image-editing` `png-layers` `transparency` `remote`
- **[Valmera MCP Server](https://valmera.io/mcp)** `Official` `Python` — Edit existing video footage through an OAuth-authenticated MCP connection, review cuts and captions, request revisions, and export a finished MP4. ([source](https://github.com/ABO3SKRALMASAOODI/valmera-mcp))  
  `video-editing` `captions` `media` `oauth` `remote`
- **[Video Background Remover (.ai)](https://videobackgroundremover.ai/video-background-remover-api)** `Official` `Other` — Official remote MCP for videobackgroundremover.ai. Remove video backgrounds via Streamable HTTP and OAuth. Paid credits only; the website has a free preview and the first 5 seconds in HD free. ([source](https://github.com/biggersun/videobackgroundremover-ai-mcp))  
  `video` `background-removal` `oauth` `api`
- **[Vidmoat](https://developer.vidmoat.com/developer/docs/mcp)** `Official` `TypeScript` — Hosted video editor with a remote MCP server: agents import footage, edit a real timeline, preview frames and render MP4s.  
  `video-editing` `video-rendering` `media` `remote`
- **[WaveLocus](https://registry.modelcontextprotocol.io/v0.1/servers/com.wavelocus%2Fassistant/versions/0.3.1)** `Official` `TypeScript` — Measure peak, RMS and excerpt loudness in your browser, preview gain changes, compare original and edited recordings, and share only the measurements you approve.  
  `audio` `voice` `loudness`
- **[Weather MCP Server](https://github.com/isdaniel/mcp_weather_server)** `Python` — Fetch current weather and forecasts from public weather APIs.  
  `weather` `api` `utility`
- **[Wheremind](https://wheremind.ai)** `Official` `Other` — Hosted maps MCP server for AI agents: live place search, place details, nearby search, geocoding, and directions, with no Maps API key to manage.  
  `maps` `geocoding` `places` `directions` `remote`
- **[x402-mcp (Kopachelli API Fleet)](https://github.com/Kopachelli/x402-mcp)** `JavaScript` — Pay-per-call x402 MCP server with 140 curated tools over USDC on Base, Polygon, Arbitrum, and World—government, science, finance, weather, and geocoding APIs via a local wallet.  
  `x402` `usdc` `micropayments` `api-aggregator` `data-apis`
- **[XShots MCP](https://selfark.com/xshots/support)** `Official` `Other` — Local stdio server bundled with XShots on macOS 14+ to list templates and device frames and render app-store screenshot sets. Requires an active three-day trial, paid pass, or lifetime license.  
  `macos` `design` `app-store` `screenshots`

<a id="logistics-and-shipping"></a>

## Logistics and Shipping

Freight and parcel shipping, carrier rates, shipment tracking, and supply chain operations.

- **[Atlas Verified](https://registry.modelcontextprotocol.io/?q=ai.atlasverified%2Fatlas-mcp)** `Official` `TypeScript` — Verify suppliers and certifications, review trade documents, and track shipments across global trade and logistics through Atlas Verified’s hosted MCP endpoint.  
  `trade` `logistics` `suppliers` `certifications` `shipments`
- **[CarrierShield MCP](https://carriershield.velagridlabs.com)** `Official` `TypeScript` — Verify U.S. DOT / FMCSA motor carriers, search by name or state, and batch-screen double-brokering risk signals from live FMCSA census, insurance, revocation, and crash data. ([source](https://github.com/velagridlabs/carriershield-mcp))  
  `logistics` `freight` `fmcsa` `usdot` `compliance`
- **[Mothership](https://github.com/mothership/agent-plugins)** `Official` `TypeScript` — Mothership LTL, FTL & Local Freight: get quotes and track shipments.  
  `freight` `logistics` `shipping` `oauth` `remote`
- **[TruckerFetch](https://truckerfetch.com/mcp)** `Official` `JavaScript` — Research U.S. motor carriers, published operating authority, and observed insurance filings with source dates. ([source](https://github.com/truckerfetch/truckerfetch-mcp))  
  `logistics` `fmcsa` `carrier-research` `insurance`
- **[Weeple Logistics Tools](https://www.weeple.in/tools/mcp-server)** `Official` `JavaScript` — Free hosted MCP server with 217 logistics calculators (CFT, CBM, freight, customs duty), India pincode search, and transport quote links. ([source](https://github.com/peeyushx/weeple-mcp))  
  `logistics` `freight` `calculators` `india` `pincode`

## Use the Data

The full catalog is published with every website deploy:

| File | URL |
| --- | --- |
| Servers | [`https://mcphq.org/api/servers.json`](https://mcphq.org/api/servers.json) |
| Categories | [`https://mcphq.org/api/categories.json`](https://mcphq.org/api/categories.json) |
| LLM index | [`https://mcphq.org/llms.txt`](https://mcphq.org/llms.txt) |
| LLM full catalog | [`https://mcphq.org/llms-full.txt`](https://mcphq.org/llms-full.txt) |

```bash
curl -s https://mcphq.org/api/servers.json | jq '.[] | select(.official) | .name'
```

The fields are described in [`data/servers.schema.json`](data/servers.schema.json). Please link back to this repo if you build on the data.

## Listed on mcpHQ Badge

If your server is in this catalog, you can add this badge to your README:

[![Listed on mcpHQ](https://img.shields.io/badge/Listed%20on-mcpHQ-8A2BE2)](https://github.com/mcpHQ/awesome-mcp-servers)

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

Found a great MCP server? Read [CONTRIBUTING.md](CONTRIBUTING.md) and open a PR with an entry in `data/servers.json`.

Then regenerate the README and LLM catalog files:

```bash
npm run generate
npm run validate
```

See [site/README.md](site/README.md) for how the website is built and how to preview it locally.

## License

This list is released under the [MIT License](LICENSE).
