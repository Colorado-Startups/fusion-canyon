export const SERVER_ID = "fusion-canyon";

export interface AppConnector {
  id: string;
  name: string;
  effort: "one-command" | "guided";
  command?: string;
  configLabel?: string;
  configJson?: string;
  steps?: string[];
  note: string;
  docsUrl: string;
}

export function aiSnippets(site: URL | string) {
  const at = (path: string) => new URL(path, site).href;
  const mcp = at("/mcp");
  const json = (v: unknown) => JSON.stringify(v, null, 2);

  const apps: AppConnector[] = [
    {
      id: "claude",
      name: "Claude (web and desktop)",
      effort: "guided",
      steps: [
        "Customize > Connectors > + Add > Add custom connector",
        "Name it Fusion Canyon and paste the /mcp URL, then Continue",
        "Authentication: No sign in, then Add",
      ],
      note: "Custom connectors sync across claude.ai and Claude Desktop.",
      docsUrl: "https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp",
    },
    {
      id: "claude-code",
      name: "Claude Code",
      effort: "one-command",
      command: `claude mcp add --transport http ${SERVER_ID} ${mcp}`,
      note: "Adds the keyless read-only HTTP server to Claude Code.",
      docsUrl: "https://code.claude.com/docs/en/mcp",
    },
    {
      id: "opencode",
      name: "OpenCode",
      effort: "one-command",
      command: `opencode mcp add ${SERVER_ID} --url ${mcp}`,
      configLabel: "opencode.json (OpenCode 2)",
      configJson: json({ mcp: { servers: { [SERVER_ID]: { type: "remote", url: mcp } } } }),
      note: "Works with OpenCode 2 and OpenCode 1.",
      docsUrl: "https://opencode.ai/docs/mcp-servers",
    },
    {
      id: "devin",
      name: "Devin Desktop",
      effort: "one-command",
      command: `devin mcp add -s user ${SERVER_ID} ${mcp}`,
      configLabel: "Devin MCP JSON",
      configJson: json({ mcpServers: { [SERVER_ID]: { url: mcp, transport: "http" } } }),
      note: "Works in Devin Desktop and Devin CLI.",
      docsUrl: "https://docs.devin.ai",
    },
    {
      id: "zed",
      name: "Zed Desktop",
      effort: "guided",
      steps: [
        "Settings > AI > MCP Servers",
        "Click Add Server > Add Remote Server",
        "Name it fusion-canyon and paste the /mcp URL, then save",
      ],
      configLabel: "settings.json (context_servers)",
      configJson: json({ context_servers: { [SERVER_ID]: { url: mcp } } }),
      note: "Zed stores remote servers under context_servers in settings.json.",
      docsUrl: "https://zed.dev/docs/ai/mcp",
    },
    {
      id: "goose",
      name: "Goose Desktop",
      effort: "guided",
      steps: [
        "Open the sidebar and select Extensions",
        "Click Add custom extension and choose Streamable HTTP",
        "Name it fusion-canyon and paste the /mcp URL with no auth headers, then Add",
      ],
      note: "Or run goose configure in a terminal and pick Remote Extension (Streamable HTTP).",
      docsUrl: "https://block.github.io/goose/docs/getting-started/using-extensions",
    },
    {
      id: "copilot",
      name: "Copilot Desktop",
      effort: "guided",
      steps: [
        "Open Chat > Customizations > MCP Servers",
        "Click Add Server and choose HTTP (Streamable HTTP)",
        "Paste the /mcp URL and save to Global or workspace config",
      ],
      configLabel: "~/.copilot/mcp-config.json",
      configJson: json({ mcpServers: { [SERVER_ID]: { type: "http", url: mcp, tools: ["*"] } } }),
      note: "Works in VS Code and GitHub Copilot Desktop.",
      docsUrl: "https://code.visualstudio.com/docs/agents/reference/mcp-configuration",
    },
    {
      id: "antigravity-gemini",
      name: "Antigravity and Gemini",
      effort: "one-command",
      command: `agy mcp add --type http ${SERVER_ID} ${mcp}`,
      configLabel: "~/.gemini/config/mcp_config.json (Antigravity)",
      configJson: json({ mcpServers: { [SERVER_ID]: { serverUrl: mcp } } }),
      note: "Antigravity reads ~/.gemini/config/mcp_config.json with serverUrl. Gemini CLI uses: gemini mcp add -t http fusion-canyon " + mcp,
      docsUrl: "https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md",
    },
  ];

  return {
    site: at("/"),
    llms: at("/llms.txt"),
    llmsFull: at("/llms-full.txt"),
    mcp,
    catalog: at("/data/catalog.json"),
    index: at("/data/index.json"),
    apiCatalog: at("/.well-known/api-catalog"),
    serverCard: at("/.well-known/mcp/server-card.json"),
    aiCatalog: at("/.well-known/ai-catalog.json"),
    geminiCliCmd: `gemini mcp add -t http ${SERVER_ID} ${mcp}`,
    geminiSettingsJson: json({ mcpServers: { [SERVER_ID]: { httpUrl: mcp } } }),
    opencodeV1Json: json({ mcp: { [SERVER_ID]: { type: "remote", url: mcp, enabled: true } } }),
    apps,
  };
}
