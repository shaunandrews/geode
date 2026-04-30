# Geode

> Uncover your rock's inner wellness.

A workshop demo project comparing how AI generates UI **with** and **without** access to the WordPress Design System (WPDS) MCP server. Output is a set of screens, code snippets, and screenshots used as teaching material in a Design Systems + AI workshop.

The product itself is fake: Geode is a pet-rock wellness platform — a wellness/CRM hybrid for inanimate objects. The earnest framing lets us showcase realistic admin-style screens (a roster, a dashboard, a settings page) without spending audience attention on domain explanation.

## How it works

Two sibling folders, identical scaffolding, single variable:

- `with-wpds/` — React + Vite, with `.mcp.json` wiring up the WPDS MCP server.
- `without-wpds/` — React + Vite, no MCP, no design system, plain HTML + CSS only.

Same prompt, same model, fresh conversation, one shot. Whatever the AI ships is what we screenshot.

See [`docs/superpowers/specs/2026-04-30-geode-design.md`](docs/superpowers/specs/2026-04-30-geode-design.md) for the full design and methodology.

## Layout

```
geode/
├── prompts/          # verbatim prompts used for each screen
├── transcripts/      # saved Claude Code transcripts per run
├── with-wpds/        # React + Vite + WPDS MCP
└── without-wpds/     # React + Vite, no design system
```
