# Cross-agent installation notes

The same skill source is portable Markdown. Copy `skills/content-hook-engine/` into each host's supported skills folder, then reload/restart or invoke the skill according to that host's discovery rules. Exact folder discovery can vary by version.

## Hermes
- Copy the `content-hook-engine` skill folder into the configured Hermes skills directory (commonly the workspace/user skills folder used by your Hermes installation).
- Ensure `SKILL.md` is at `content-hook-engine/SKILL.md`.
- Restart or refresh skill discovery.
- To use MCP tools, install Node dependencies in this package and register a stdio MCP server with command `node`, args `[absolute-path-to-package/server/index.js]`, and cwd set to the package root.

## Claude Code
- Copy the skill folder into `.claude/skills/content-hook-engine/` in a project, or the supported user-level skills directory.
- Use `/content-hook-engine` if the installed Claude Code version exposes it as a slash skill; otherwise ask Claude to use the skill.
- Register the local MCP server in Claude Code's MCP configuration using the stdio command and absolute script path. Restart/reload MCP connections.

## OpenClaw
- Install the folder in the workspace's configured skills directory.
- Keep the directory name `content-hook-engine` and the `SKILL.md` at its root.
- Add the local MCP server to the OpenClaw MCP configuration if that installation supports stdio MCP servers. Confirm the exact config schema for the installed OpenClaw version.

## Codex
- Copy the skill folder into `.agents/skills/content-hook-engine/` in the project or the supported user-level skills location.
- Restart/reload Codex so it discovers the skill.
- Configure the local MCP server in Codex's MCP settings with command `node`, args pointing to `server/index.js`, and cwd set to the package root.

## Antigravity
- Add the skill instructions to the agent's supported global/workspace rules or skill location. If native skill discovery is unavailable, reference `SKILL.md` from the agent's project instructions.
- Register the MCP stdio process only if the installed Antigravity version supports MCP stdio servers; use the package's Node entrypoint.

## ChatGPT
- The private plugin created from this package provides the skill to the ChatGPT plugin runtime.
- The local stdio MCP server in this ZIP does not automatically run on ChatGPT web/mobile. A hosted HTTPS MCP endpoint would be required for a separately hosted remote connection; none is claimed or fabricated here.

## Google AI Studio
- Paste/import the skill instructions from `SKILL.md` into the system instructions or project context.
- Google AI Studio does not automatically install this package as a native plugin. The local MCP server can be used only if the surrounding app/runtime explicitly supports MCP; otherwise call the workflow through the model prompt.

## Other agents
- Import `SKILL.md` as an agent skill/system instruction.
- If MCP stdio is supported, install Node dependencies and register the server using `node <absolute-path>/server/index.js`.
- If only remote MCP is supported, deploy the server behind a secure HTTPS MCP transport first; do not point a remote client at a local filesystem path.

## Local MCP configuration example

```json
{
  "mcpServers": {
    "content-hook-engine": {
      "command": "node",
      "args": ["/absolute/path/content-hook-universal/server/index.js"],
      "cwd": "/absolute/path/content-hook-universal"
    }
  }
}
```

Install dependencies from the package root before starting: `npm install`.
