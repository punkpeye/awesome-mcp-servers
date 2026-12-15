import type { CatalogEntry, Confidence } from "../../catalog-builder/src/types.js";
import { hasFreshRemoteVerification } from "../../catalog-builder/src/remoteProbe.js";

export type ClientName = "claude" | "cursor" | "codex" | "vscode";

export interface GeneratedConfig {
  serverId: string;
  client: ClientName;
  confidence: Confidence;
  config: {
    mcpServers: Record<string, ServerConfig>;
  };
  nativeConfig?: {
    filename?: string;
    format: "toml" | "json" | "url";
    content: string;
  };
  notes: string[];
}

type ServerConfig =
  | {
      command: string;
      args: string[];
      env?: Record<string, string>;
    }
  | {
      url: string;
    };

const PLACEHOLDER_CONFIG: ServerConfig = {
  command: "<command>",
  args: ["<args>"],
};

export const generateClientConfig = (
  entry: CatalogEntry,
  client: ClientName
): GeneratedConfig => {
  const launch = findLaunchCommand(entry);
  const serverConfig = buildServerConfig(entry, launch);
  const notes = buildNotes(entry, launch);
  const template = isInstallTemplate(launch, entry.links.endpoint);
  if (template) {
    notes.push("Template only: replace the example path or endpoint parameters before connecting.");
  } else if ("url" in serverConfig) {
    const { lastCheckedAt, handshake } = entry.health;
    if (handshake === "unreachable") {
      notes.push(handshakeFailureNote(entry.health.httpStatus));
    } else if (handshake === "verified" && lastCheckedAt === entry.verifiedAt && hasFreshRemoteVerification(entry)) {
      notes.push(`Remote MCP handshake and tools/list passed at ${lastCheckedAt}.`);
    } else if (handshake === "auth_required") {
      notes.push("The endpoint requested authentication. Its MCP handshake is not verified.");
    }
  }
  const nativeConfig = renderNativeConfig(entry, client, serverConfig, notes);

  return {
    serverId: entry.id,
    client,
    confidence: entry.install.confidence,
    config: {
      mcpServers: {
        [entry.id]: serverConfig,
      },
    },
    ...(nativeConfig ? { nativeConfig } : {}),
    notes,
  };
};

function handshakeFailureNote(status?: number): string {
  if (status === 402) return "The endpoint requested payment (HTTP 402). Its MCP handshake is not verified.";
  if (status === 429) return "The endpoint rate-limited the last MCP check. Try again later.";
  if (status === 404 || status === 410) return `The previous MCP URL returned HTTP ${status}. Check the project's current setup instructions.`;
  if (status && status >= 300 && status < 400) return "The MCP URL redirected. Confirm the new address with the project before connecting.";
  if (status && status >= 500) return `The server returned HTTP ${status} during the last MCP check. This may be temporary.`;
  if (status) return `The endpoint responded (HTTP ${status}) but did not complete the MCP handshake.`;
  return "The last remote MCP handshake failed. Check the endpoint before use.";
}

const renderNativeConfig = (
  entry: CatalogEntry, client: ClientName, server: ServerConfig, notes: string[]
): GeneratedConfig["nativeConfig"] => {
  if (server === PLACEHOLDER_CONFIG) return;
  const remote = "url" in server;
  const legacySse = remote && entry.transport.includes("sse") && !entry.transport.includes("streamable-http");
  if (client === "codex") {
    if (legacySse) {
      notes.push("Codex requires stdio or Streamable HTTP, not a legacy SSE endpoint.");
      return;
    }
    notes.push("Merge this MCP section into config.toml; do not replace the whole file.");
    return { filename: "config.toml", format: "toml", content: renderCodexConfig(entry.id, server) };
  }
  if (client === "claude" && remote) {
    if (!server.url.startsWith("https://")) {
      notes.push("Claude Connectors require a publicly reachable HTTPS endpoint.");
      return;
    }
    notes.push("Add this URL as a custom connector in Claude Settings, not in the desktop JSON file.");
    return { format: "url", content: server.url };
  }
  const filename = {
    claude: "claude_desktop_config.json",
    cursor: ".cursor/mcp.json",
    vscode: "~/.copilot/mcp-config.json",
  }[client];
  const type = !remote ? "stdio" : legacySse ? "sse" : "http";
  const target = client === "vscode" ? { type, ...server } : server;
  return { filename, format: "json", content: JSON.stringify({ mcpServers: { [entry.id]: target } }, null, 2) };
};

const tomlString = (value: string): string => {
  if (/[\uD800-\uDFFF]/u.test(value)) {
    throw new Error("TOML strings must contain valid Unicode scalar values");
  }
  return JSON.stringify(value).replace(/\u007f/g, "\\u007f");
};

const renderCodexConfig = (serverId: string, config: ServerConfig): string => {
  const table = `mcp_servers.${tomlString(serverId)}`;
  const lines = [`[${table}]`];

  if ("url" in config) {
    lines.push(`url = ${tomlString(config.url)}`);
  } else {
    lines.push(`command = ${tomlString(config.command)}`);
    lines.push(`args = [${config.args.map(tomlString).join(", ")}]`);
    if (config.env && Object.keys(config.env).length > 0) {
      lines.push("", `[${table}.env]`);
      for (const [key, value] of Object.entries(config.env)) {
        lines.push(`${tomlString(key)} = ${tomlString(value)}`);
      }
    }
  }

  return `${lines.join("\n")}\n`;
};

const buildServerConfig = (entry: CatalogEntry, commandParts: string[] | null): ServerConfig => {
  if (commandParts) {
    const [command, ...args] = commandParts;
    const config: ServerConfig = {
      command,
      args,
    };

    if (entry.install.env.length > 0) {
      config.env = Object.fromEntries(
        entry.install.env.map((name) => [name, `<${name}>`])
      );
    }

    return config;
  }

  if (entry.links.endpoint) {
    return {
      url: entry.links.endpoint,
    };
  }

  return PLACEHOLDER_CONFIG;
};

const buildNotes = (entry: CatalogEntry, launch: string[] | null): string[] => {
  const notes: string[] = [];

  if (entry.install.confidence === "low") {
    notes.push("Install confidence is low; verify this config before use.");
  }

  if (entry.auth.type === "unknown") {
    notes.push("Authentication requirements are unknown.");
  } else if (entry.auth.type !== "none") {
    notes.push(`Authentication type: ${entry.auth.type}.`);
  }

  if (launch?.[0].toLowerCase() === "npx") {
    const setup = entry.install.commands.find(command => {
      const parts = splitCommand(command);
      return isNpxSetup(parts) && parts.length === launch.length + 1 &&
        launch.every((part, index) => part === parts[index]);
    });
    if (setup) notes.push(`Run separately in a terminal before first use: ${setup}`);
  }

  if (entry.install.commands.length > 0 && !launch && !entry.links.endpoint) {
    notes.push("Install commands look like setup steps; provide the server launch command before use.");
  }

  return notes;
};

export const isInstallTemplate = (launch: string[] | null, endpoint?: string | null): boolean =>
  launch ? launch.some(part => /\/(absolute\/path|path\/to)\//.test(part) || part === "forcepack-demo/knowledge")
    : /[<>{}]|%(?:3C|3E|7B|7D)/i.test(endpoint ?? "");

export const findLaunchCommand = (entry: CatalogEntry): string[] | null => {
  for (const command of entry.install.commands) {
    const parts = splitCommand(command);

    // For HTTP-only profiles prefer the endpoint over local utility scripts.
    if (entry.links.endpoint && !entry.transport.includes("stdio") &&
        entry.transport.some(t => t === "streamable-http" || t === "sse") &&
        /^(node|python3?)$/i.test(parts[0])) continue;

    if (isLaunchCommand(command, parts)) {
      return parts;
    }
  }

  return null;
};

// Skip runner options, including the package spec in `uvx --from pkg cmd` and `npx -p pkg cmd`.
const runnerTarget = (parts: string[]): number => {
  let index = 1;
  while (parts[index]?.startsWith("-")) {
    index += ["--from", "--python", "--with", "--registry", "--package", "-p"].includes(parts[index]) ? 2 : 1;
  }
  return index;
};

const isNpxSetup = (parts: string[]): boolean =>
  parts[0]?.toLowerCase() === "npx" && parts[runnerTarget(parts) + 1] === "setup";

const isOneOff = (parts: string[], index: number): boolean => {
  const action = parts[index] ?? "";
  return /^(setup|init|install|login|signup|pair|deploy|help|add|register)$/.test(action) ||
    (action === "agent" && parts[index + 1] === "register") ||
    (action === "mcp" && parts[index + 1] === "add");
};

const isLaunchCommand = (command: string, parts: string[]): boolean => {
  if (parts.length === 0 || /(?:&&|[;|<>]|\s#|\s\((?:Python|PyPI)\b)/.test(command) ||
      parts.includes("--help") || parts.includes("--print")) {
    return false;
  }

  const [binary, firstArg = ""] = parts;
  const normalizedBinary = binary.toLowerCase();

  const binaryName = normalizedBinary.split("/").pop();
  if (binaryName === "999k") {
    return firstArg === "stdio-mcp";
  }

  if (binaryName === "localcloud" || binaryName === "lc") {
    return firstArg === "mcp" && parts[2] !== "install";
  }

  if (binaryName === "uv") {
    return firstArg === "run" && parts.length > 2;
  }

  if (normalizedBinary === "npx" || normalizedBinary === "uvx") {
    const target = runnerTarget(parts);
    if (normalizedBinary === "npx" && (/^(connect|scan|demo|search|check)$/.test(parts[target + 1]) ||
        /^meok-setup(?:@|$)/.test(parts[target]))) return false;
    return target < parts.length && !/^add-mcp(?:@|$)/.test(parts[target]) && !isOneOff(parts, target + 1);
  }

  if (normalizedBinary === "docker") {
    return firstArg === "run" && parts.slice(2).some(part => !part.startsWith("-")) &&
      parts.some(part => part === "--interactive" || /^-[^-]*i/.test(part));
  }

  if (normalizedBinary === "python" || normalizedBinary === "python3") {
    if (firstArg === "-m") return Boolean(parts[2]) && !["pip", "venv"].includes(parts[2]) && !isOneOff(parts, 3);
    return Boolean(firstArg) && !isOneOff(parts, 2);
  }

  if (normalizedBinary === "node") {
    return Boolean(firstArg) && !isOneOff(parts, 2);
  }

  if (normalizedBinary === "npm") {
    return (firstArg === "exec" && !parts.includes("prove")) || firstArg === "start";
  }

  if (["posh", "etude", "guardlink", "sightline-cli", "semgrep"].includes(binaryName ?? "")) return firstArg === "mcp";

  return binary !== "MCP" && !/^mcp\.json:?$/i.test(binary) && !/^https?:/i.test(binary) &&
    normalizedBinary.includes("mcp") && !isOneOff(parts, 1);
};

const splitCommand = (command: string): string[] => {
  const parts: string[] = [];
  let current = "";
  let quote: "'" | "\"" | null = null;
  let escaping = false;

  for (const char of command.trim()) {
    if (escaping) {
      current += char;
      escaping = false;
      continue;
    }

    if (char === "\\") {
      escaping = true;
      continue;
    }

    if (quote) {
      if (char === quote) {
        quote = null;
      } else {
        current += char;
      }
      continue;
    }

    if (char === "'" || char === "\"") {
      quote = char;
      continue;
    }

    if (/\s/.test(char)) {
      if (current.length > 0) {
        parts.push(current);
        current = "";
      }
      continue;
    }

    current += char;
  }

  if (escaping) {
    current += "\\";
  }

  if (current.length > 0) {
    parts.push(current);
  }

  return parts;
};
