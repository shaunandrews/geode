# Findings

What we learned across four iterations of this experiment, in order. Each iteration is preserved in git history; the screenshots and transcripts of the earlier ones are archived under `screenshots/*-v1/`, `screenshots/*-codex-v3/`, etc.

## Finding 1 — A design-system MCP is not enough on its own

In iteration 1 (Codex, vague `AGENTS.md`), the agent consulted the WPDS MCP and learned the *names* of design tokens (`--wpds-color-bg-interactive-brand-strong`, etc.). It then wrote CSS using those tokens. **But it never installed `@wordpress/theme` and never imported the `design-tokens.css` file** that defines those custom properties. Result: every `var(--wpds-…)` resolved to nothing. The dashboard's bar chart rendered as a row of giant solid black rectangles. The settings page had no spacing, no semantic colors, no styling at all.

See [`screenshots/with-wpds-v1/`](../screenshots/with-wpds-v1/) for the unstyled output.

The MCP described what tokens existed but did not enforce the project setup that made them resolve. This is not a bug in the MCP; it is a gap in the *contract* between the MCP and the agent.

## Finding 2 — Operational instructions belong in `AGENTS.md`; design intent belongs in `DESIGN.md`

We split the with-wpds context into two files:

- **`AGENTS.md`** — operational. What's already wired (packages installed, design-tokens.css imported), which files the agent may modify, which legacy packages to avoid (`@wordpress/components` is deprecated; use `@wordpress/ui`).
- **`DESIGN.md`** — intent. Visual tone (WordPress-admin-native), color rules (semantic tokens over primitives), typography (type-scale tokens only), what success looks like.

This split made the agent's behavior dramatically more reliable. With operational guarantees up front, the agent stopped trying to bootstrap the design system mid-task. With design intent, it stopped reaching for `@wordpress/components` (the legacy fallback) and consistently used `@wordpress/ui` (the new system).

## Finding 3 — Pre-install design system dependencies in the project scaffold

In iteration 2, we tried letting the AI install `@wordpress/*` packages mid-run. Codex's sandboxed `npm install` blocked network access and the install silently failed. Even when we ran `npm install` ourselves afterward, `@wordpress/components@33` collided with React 19 (peer-dep mismatch). Both problems disappeared in iteration 3 once the design-system packages were pre-installed in the scaffold (and React was pinned to 18, which is what WPDS targets today).

**The lesson for real teams:** if you're going to feed AI a design system via MCP, install the design system into the project first. The MCP is for guidance and discovery, not for bootstrapping the dependency tree.

## Finding 4 — The design system is incomplete. The AI fills the gaps gracefully when told to.

`@wordpress/ui` at v0.12.0 ships:

> AlertDialog, Autocomplete, Badge, Button, Card, Collapsible, CollapsibleCard, Dialog, Drawer, EmptyState, Field, Fieldset, Icon, IconButton, Input, InputControl, InputLayout, Link, Notice, Popover, Select, Stack, Tabs, Text, Textarea, Tooltip, VisuallyHidden

It does **not** ship `Toggle`, `Switch`, `Checkbox`, `Radio`, or `NumberInput`.

Care Settings needed all five. Claude's response was to:

- Hand-roll a `<button role="switch" aria-checked={…}>` Toggle, styled entirely with `--wpds-color-*`, `--wpds-elevation-*`, and `--wpds-cursor-*` tokens.
- Use native `<input type="checkbox">` with `accentColor: var(--wpds-color-bg-interactive-brand-strong)` — the cleanest modern path to a tokenized native control.
- Use native `<select>` and `<input type="number">` with the same approach.

The screen ended up ~70% WPDS components and ~30% hand-rolled-but-token-styled fillers. Visually, the seams don't show — everything pulls from the same color and spacing palette. **This is the single most important behavior to engineer for in an AI + design system pairing**: when the system has a gap, the AI extends the system in the system's vocabulary instead of breaking it with foreign primitives.

This requires the `AGENTS.md` to actively encourage the fallback pattern. Without it, the AI may invent components from scratch, guess at colors, or skip the feature entirely. With it, the system stays coherent even where the library is incomplete.

## Finding 5 — Without a design system, the AI invents one. It's often good. It's never reusable.

This is the headline finding for the workshop.

The without-wpds versions of all three screens are *not bad*. The Rock Roster has hand-rolled rock avatars, italic flavor copy, a "GEODE · UNCOVER YOUR ROCK'S INNER WELLNESS" eyebrow, and pastel status pills. The Wellness Dashboard's chart uses a sage-green vertical gradient that arguably reads *better* than the WPDS brand-blue bars. The Care Settings has helper copy under every section and a thoughtful Cancel/Save button pair.

Each one looks polished. **None of them look like they belong to the same product.** Each screen invents its own background color, its own pill style, its own button treatment, its own type scale. Across three screens we already have three different aesthetic universes. Across thirty, we'd have thirty.

The with-wpds versions look like the same product. They look like a product that belongs alongside Jetpack and Woo and the block editor. They are visibly more restrained and visibly less imaginative — that's the point of a design system.

## What this means for working with AI on real products

1. **A design system MCP gives the AI vocabulary.** Without it, the AI invents one per screen.
2. **An MCP is not magic.** It needs operational support (`AGENTS.md`) and design intent (`DESIGN.md`) alongside it.
3. **Pre-install the system. Don't make the AI bootstrap it.** Network sandboxes block `npm install`, and peer-dep resolution is fragile.
4. **Real design systems are always incomplete.** Engineer the AI's fallback behavior so missing primitives extend the system instead of breaking it.
5. **The right baseline isn't "ugly vs pretty" — it's "consistent with the platform vs not."** Both versions of every screen in this experiment are visually polished. The without-wpds ones are just polished in three different directions.

## Finding 6 — Different design systems pull the AI toward different products

We added a third condition: shadcn/ui via the `shadcn` MCP, in `with-shadcn/`. Same prompts, same agent (Claude Code Opus 4.7), same isolation. The only variable is which design system the AI was given.

The three results are visibly different products:

| | Aesthetic | Fixture data flavor | What it looks like |
|---|---|---|---|
| Without DS | Warm cream, hand-rolled avatars, italic flavor copy, dark green CTA | Most playful (rock avatars, "Smooth and content" notes) | A bespoke startup pitch site |
| With WPDS | Neutral surface, blue brand button, restrained pill badges | Most reserved | Belongs in wp-admin alongside Jetpack |
| With shadcn | Geist Variable type, near-black foreground, tinted badges, generous whitespace | Earnest, no embellishment | Belongs alongside Linear and Vercel |

**Three different design systems → three different products.** The "design system effect" isn't a single thing — each system has its own gravity. The AI bends toward whichever vocabulary you put in front of it.

A second observation from this comparison: **shadcn ships the form primitives WPDS is missing** (Switch, Checkbox, Select, Input, Label all exist as real components). The Care Settings screen is the cleanest of the three with-shadcn outputs because Claude never has to fall back to hand-rolled-with-tokens — every form control is a real shadcn component. WPDS will get there; right now there's a visible difference in how complete the resulting code is.

A third observation: **shadcn's distribution model (copy components into the project) maps cleanly onto AI agents.** The MCP told Claude what existed; if a screen had needed a component that wasn't pre-added, Claude would have run `npx shadcn@latest add <name>` to fetch it on demand. That is a fundamentally different pattern from "import from package" and it's worth showing on the slide as an alternative model.
