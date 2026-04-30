# Geode — Design Spec

**Date:** 2026-04-30
**Status:** Approved (brainstorm)
**Author:** Shaun Andrews

## Purpose

Geode is a workshop demo project. It produces a side-by-side comparison of how AI generates UI **with** and **without** access to the WordPress Design System (WPDS) MCP server. The output is a set of rendered screens, generated component code, and screenshots used as teaching material in a Design Systems + AI workshop.

This is not a real product. It is a teaching artifact. The "product" — Geode, a pet-rock wellness platform — is a comedic frame that gives us realistic admin-style surfaces to compare without burning audience attention on domain explanation.

## Goals

- Demonstrate, with high credibility, the difference an MCP-backed design system makes to AI-generated UI.
- Produce screenshots and code snippets ready to drop into workshop slides.
- Keep the methodology auditable: prompts, transcripts, and code preserved in the repo so anyone can verify the comparison wasn't staged.

## Non-goals

- Building a real product. No backend, no auth, no persistence. Local-only, static data.
- Iterating on AI output until it looks good. We want first-shot results.
- Ranking AI tools or models. The variable under test is design-system access, not model quality.

## The fake product

**Name:** Geode
**Tagline:** "Uncover your rock's inner wellness."
**Frame:** A wellness/CRM hybrid for pet rocks. Earnest tone. Admin-style UI.

This frame gives us natural surfaces for the three canonical admin-screen archetypes: a list view, a dashboard, and a settings form.

## The three screens

Each screen is built twice — once in `without-wpds/`, once in `with-wpds/` — using the same prompt.

### 1. Rock Roster
A list/table view of all rocks under the user's care. Columns: name, status (Thriving / Needs Attention / Vet Required), last check-in, primary action. Showcases tables, status pills, row actions.

### 2. Wellness Dashboard
Summary view with stat cards (average mood, weekly activity, vet visits this month) and one simple chart. Showcases cards, typography, layout, data visualization patterns.

### 3. Care Settings
Form-heavy screen: feeding schedule (toggles + time pickers), notification preferences (checkboxes), default care plan (selects), and a "danger zone" section. Showcases inputs, sectioned forms, destructive actions.

## Repository layout

```
geode/
├── README.md
├── .gitignore
├── docs/
│   └── superpowers/
│       └── specs/
│           └── 2026-04-30-geode-design.md   # this file
├── prompts/                                  # verbatim prompts per screen
│   ├── 01-rock-roster.md
│   ├── 02-wellness-dashboard.md
│   └── 03-care-settings.md
├── transcripts/                              # saved Claude Code transcripts
│   ├── without-wpds/
│   └── with-wpds/
├── without-wpds/                             # React + Vite, no design system
│   ├── .codex/config.toml                    # empty config (no MCPs)
│   ├── AGENTS.md
│   ├── package.json
│   └── src/screens/
└── with-wpds/                                # React + Vite + WPDS MCP
    ├── .codex/config.toml                    # wires up @wordpress/design-system-mcp
    ├── AGENTS.md
    ├── package.json
    └── src/screens/
```

## The single variable

The two folders are identical except for three things, all in the `with-wpds/` folder:

1. A `.codex/config.toml` file that wires up the `@wordpress/design-system-mcp` server.
2. An `AGENTS.md` instructing the AI to use the WPDS MCP for all UI work.
3. No pre-installed `@wordpress/*` packages — whatever the MCP tells the AI to install is what gets installed during generation.

The `without-wpds/` folder has its own `AGENTS.md` instructing the AI to build with plain HTML elements and its own CSS, no UI libraries.

Both folders start from the same `npm create vite@latest -- --template react` scaffold.

## Agent harness

We use **Codex CLI** (`codex exec`) rather than Claude Code for running the AI generations. Reasons:

- **No inheritance.** Codex doesn't read `~/.claude/`, so none of Shaun's Claude Code MCPs, skills, or settings can confound the comparison. The `--ignore-user-config` and `--ignore-rules` flags add belt-and-suspenders isolation.
- **Per-project MCP config** via `CODEX_HOME=<folder>/.codex codex exec ...` is the sanctioned way to scope tooling, so the WPDS-vs-no-WPDS distinction is configured at the right layer.
- **Vendor-agnostic framing.** The workshop point ("MCP-equipped AI agents produce design-system-consistent UI") lands as a property of agent-with-MCP, not as a Claude-specific quirk.

The orchestration (running Codex, capturing output, taking screenshots) happens from a Claude Code session, but the artifacts under comparison are all produced by Codex.

## Methodology

These rules will appear on a workshop slide so the audience knows the comparison is honest.

1. **Same prompt, verbatim.** Written in `prompts/` ahead of time, copy-pasted unchanged into both folders.
2. **Same model.** Pinned at the Codex CLI default (`gpt-5-codex` or whatever the CLI defaults to at run time — captured in the transcript header for each run).
3. **Fresh `codex exec` invocation per screen.** `--ephemeral` and per-folder `CODEX_HOME` ensure no carryover.
4. **One-shot generation.** First output is the output. No follow-up "make it better" turns.
5. **No human edits before screenshotting.** What AI shipped is what we show. If it's broken, we show it broken.
6. **Transcripts saved.** Both conversations land in `transcripts/` for audit.

### Re-runs

If a run produces an obvious dud (e.g., AI refused to generate, returned an error, or produced totally non-functional output), we may re-run up to 2 additional times. All transcripts are kept, including the duds, and the re-run policy is noted on the workshop slide.

## What we capture per screen

- Screenshot of the rendered screen, both versions.
- The generated component code, both versions.
- A "diff" slide highlighting 2–3 concrete contrasts: token usage, component selection, layout patterns, accessibility affordances.

## Honest caveats

We will design the workshop narrative around these from the start so they don't ambush us:

- Sometimes the no-WPDS version will look perfectly fine — generic but workable. The teachable point in those cases is *consistency with WordPress*, not "ugly vs pretty."
- One-shot AI output is variable run-to-run. The re-run policy above acknowledges this honestly.
- The MCP itself is evolving (`Automattic/wpds-mcp` → `@wordpress/design-system-mcp` as of April 2026). We pin a version and note it.

## Out of scope (for this spec)

- The actual prompts. Drafted as part of implementation, not design.
- A live demo flow for the workshop. Workshop slides are downstream of the artifacts this project produces.
- A backend or persisted data model. Static fixture data is enough.

## Success criteria

The project is successful when:

- All three screens have been generated in both folders.
- Screenshots and code snippets are saved and ready to drop into slides.
- A reviewer can read `prompts/`, `transcripts/`, and the generated code and conclude the comparison was conducted under the methodology above.
