<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:0B1220,45:172554,100:2563EB&height=180&section=header&text=Universal%20Content%20Hook%20Engine&fontSize=34&fontColor=F8FAFC&fontAlignY=38&desc=Portable%20AI%20Skill%20%7C%20Local%20MCP%20Toolkit&descAlignY=60&descSize=15" width="100%" alt="Universal Content Hook Engine — portable AI skill and MCP toolkit" />
  <p><strong>Create clearer video openings. Build curiosity. Deliver value early.</strong></p>
  <p>
    <a href="https://alredowanahmed.github.io/universal-content-hook-engine/">Website</a> ·
    <a href="https://github.com/alredowanahmed/universal-content-hook-engine/issues">Issues</a> ·
    <a href="adapters/INSTALLATION.md">Installation guide</a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/version-1.0.0-2563EB?style=flat-square" alt="Version 1.0.0" />
    <img src="https://img.shields.io/badge/MCP-stdio-16A34A?style=flat-square" alt="Local MCP stdio" />
    <img src="https://img.shields.io/badge/Node.js-18%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js 18 or newer" />
    <img src="https://img.shields.io/badge/license-not%20specified-lightgrey?style=flat-square" alt="License not specified" />
  </p>
</div>

## Overview

**Universal Content Hook Engine** is a portable AI-agent skill and a local Model Context Protocol (MCP) server for developing, analyzing, and adapting video hooks. It is designed for creators and compatible AI-agent environments working on YouTube videos, YouTube Shorts, TikTok, Instagram Reels, and other video formats.

The reusable Markdown skill contains the source-derived method. The MCP server exposes six structured helper tools. An AI agent supplies the language-model reasoning; this project is not a hosted text-generation API, social-media publisher, or analytics service.

## About

Universal Content Hook Engine is a creator-focused writing toolkit that packages a repeatable hook-development method into two reusable pieces:

- **Agent Skill:** portable Markdown instructions that compatible AI agents can load and follow.
- **Local MCP server:** six structured tools that expose hook generation, review, visual ideation, script planning, platform adaptation, and retention-audit helpers.

It is intended for creators, video editors, content strategists, and developers working on YouTube, Shorts, TikTok, Instagram Reels, and other video formats. The skill is designed to support the creative process—not replace editorial judgement, audience research, or real-world testing.

The underlying three-step curiosity-loop method is summarized from an educational transcript supplied for this project. Supplementary implementation heuristics are kept distinct from transcript-derived principles. The project does not claim ownership of the source material or promise a particular performance outcome.

## Features

| Capability | What it does |
|---|---|
| AI hook generation | Creates three different opening directions from a topic and supplied context. |
| Hook analysis | Audits an opening against an eight-dimension, 16-point diagnostic rubric. |
| Visual hook ideas | Suggests an opening shot, movement, and concise on-screen overlay. |
| Script blueprint | Structures a video around early value and a fulfilled hook promise. |
| Platform adaptation | Adjusts pacing and context for a requested video format. |
| Retention audit | Flags possible delays, weak transitions, and unclosed curiosity loops. |

## The three-step curiosity-loop framework

1. **Context Lean-In** — make the topic and viewer relevance clear.
2. **Scroll-Stop Interjection** — interrupt the expected direction with a meaningful contrast.
3. **Contrarian Snapback** — redirect to a less-obvious, truthful angle that the content will explain.

Supporting tactics include relevant visual hooks, benefit- or pain-point-led framing, cultural-reference bridges, faster delivery of useful value, and concise staccato opening sentences.

The core framework is summarized from an educational transcript supplied for this project. Performance claims in that source are not independently verified. Scores are diagnostic heuristics, not view or retention predictions.

## MCP tools

- `generate_hooks`
- `analyze_hook`
- `visual_hook_ideas`
- `script_blueprint`
- `adapt_for_platform`
- `retention_audit`

## Quick start

**Requirements:** Node.js 18 or newer (Node.js 20+ recommended).

```bash
git clone https://github.com/alredowanahmed/universal-content-hook-engine.git
cd universal-content-hook-engine
npm install
npm start
```

Register a local stdio MCP server in your compatible host using:

- Command: `node`
- Arguments: `server/index.js` (absolute path recommended)
- Working directory: repository root

For a skill-only installation, copy `skills/content-hook-engine/` into the host's supported skills directory. See [`adapters/INSTALLATION.md`](adapters/INSTALLATION.md).

## Agent compatibility

The Markdown skill is portable and includes integration notes for Hermes, Claude Code, OpenClaw, Codex, Antigravity, ChatGPT, and Google AI Studio. Host-specific MCP and skill-discovery capabilities differ by product and version. Read [`adapters/INSTALLATION.md`](adapters/INSTALLATION.md) before configuring an agent.

## Repository layout

```text
.
├── adapters/                 # Host-specific setup notes
├── docs/                     # GitHub Pages site, robots.txt, sitemap.xml
├── server/index.js           # Local MCP stdio server
├── skills/content-hook-engine/
│   ├── SKILL.md              # Reusable skill instructions
│   └── references/           # Source notes
├── .github/workflows/        # GitHub Pages deployment
├── mcp.json                  # MCP server declaration
├── package.json              # Node.js dependencies and scripts
└── plugin.json               # Agent plugin manifest
```

## Scope and limitations

- Local stdio MCP server; no hosted remote endpoint is provided.
- No social account connection, auto-posting, view analytics, or algorithm access.
- The MCP helper functions use lightweight templates and heuristics; the connected agent provides deeper reasoning.
- Do not use the framework to invent statistics, testimonials, credentials, or unsupported contrarian claims.
- There is no guarantee of virality, views, engagement, or ranking.

## Search and discovery

The project website includes a descriptive title and meta description, canonical URL, Open Graph and Twitter metadata, SoftwareApplication, Organization, WebSite and FAQ structured data, `robots.txt`, and an XML sitemap. These provide search engines and link previews with clearer context; they do not guarantee indexing, rankings, traffic, or rich-result display.

## Author

Created by **Protex**. See the [GitHub profile](https://github.com/alredowanahmed) for other projects.
