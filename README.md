# Geode

> Uncover your rock's inner wellness.

A presentation demo comparing how AI generates UI **with** and **without** access to a design system MCP. Three conditions: no design system, the WordPress Design System (WPDS), and shadcn/ui. Output is a set of screens, code, and screenshots used as supporting material for a Design Systems + AI talk.

The product itself is fake: Geode is a pet-rock wellness platform — a wellness/CRM hybrid for inanimate objects. The earnest framing lets the screens read as realistic admin-style surfaces (a roster, a dashboard, a settings page) without spending the audience's attention on domain explanation.

## Results

| Screen | Comparison (3-way) |
|---|---|
| Rock Roster | [`docs/comparisons/01-rock-roster.md`](docs/comparisons/01-rock-roster.md) |
| Wellness Dashboard | [`docs/comparisons/02-wellness-dashboard.md`](docs/comparisons/02-wellness-dashboard.md) |
| Care Settings | [`docs/comparisons/03-care-settings.md`](docs/comparisons/03-care-settings.md) |

The takeaway findings — what we learned across the iterations of this experiment — are in [`docs/findings.md`](docs/findings.md). The methodology, with reproduction steps, is in [`docs/methodology.md`](docs/methodology.md). The original design spec is at [`docs/superpowers/specs/2026-04-30-geode-design.md`](docs/superpowers/specs/2026-04-30-geode-design.md).

## How it works

Three sibling folders, identical scaffolding, single variable:

- `without-wpds/` — React + Vite. No MCP, no design system, no UI library. `AGENTS.md` instructs the agent to write its own CSS.
- `with-wpds/` — React + Vite, with `@wordpress/theme` and `@wordpress/ui` pre-installed, the WPDS MCP wired in via `.mcp.json`, and an `AGENTS.md` + `DESIGN.md` describing the system and the visual direction.
- `with-shadcn/` — React + Vite + Tailwind v4, shadcn initialized with 10 common components pre-added, the shadcn MCP wired in, parallel `AGENTS.md` + `DESIGN.md` rewritten in shadcn's idiom.

Same prompt, same model (Claude Code Opus 4.7), same isolation flags (`--bare`, `--strict-mcp-config`). One shot per screen. Whatever the AI ships is what we screenshot.

## Layout

```
geode/
├── docs/
│   ├── comparisons/                 # per-screen 3-way side-by-sides (slide source)
│   ├── methodology.md               # what we did and how to reproduce it
│   ├── findings.md                  # what we learned (the talk content)
│   └── superpowers/                 # design spec and implementation plan
├── prompts/                         # verbatim prompts used for each screen
├── transcripts/                     # saved transcripts per run, including archived iterations
├── screenshots/                     # captured screens, including archived iterations
├── scripts/
│   ├── run-claude.sh                # generate one screen with Claude Code
│   └── run-codex.sh                 # generate one screen with Codex (parallel runner)
├── without-wpds/                    # Vite + React, no design system
├── with-wpds/                       # Vite + React + WPDS MCP
└── with-shadcn/                     # Vite + React + Tailwind + shadcn/ui MCP
```

## Reproduce

See [`docs/methodology.md`](docs/methodology.md) for full reproduction steps.
