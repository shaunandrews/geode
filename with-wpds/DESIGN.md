# Geode — Design Direction

> Uncover your rock's inner wellness.

## What Geode is

A wellness platform for pet rocks. The product takes itself seriously even though the subject is absurd — that earnestness is the point. Geode should feel like a real, considered software product its (imaginary) users would trust to look after their (real) rocks.

## Visual tone

- **WordPress-admin-native.** Geode should feel like it belongs alongside Jetpack, Woo, and the WordPress block editor. Calm, professional, restrained. Nothing flashy.
- **Confident hierarchy.** The user should always know what's primary on a screen. One primary action per surface. Section headings carry weight. Body content is dense but breathable.
- **Honest empty space.** WordPress UI uses generous spacing. Don't crowd content to fill the viewport.
- **Earnest, not winking.** Even though the product is silly, the UI is not. No emoji decoration, no playful illustrations, no "fun" capitalization. Treat rocks like clients.

## Color

- Always use **semantic** WPDS color tokens (e.g. `--wpds-color-fg-content-primary`, `--wpds-color-bg-surface-primary`, `--wpds-color-bg-interactive-brand-strong`) rather than primitive tokens (`--wpds-color-blue-500`).
- Status pills (`Thriving`, `Needs Attention`, `Vet Required`) should use the system's semantic status colors — green for healthy/positive, amber/yellow for warnings, red/crimson for danger or attention-required. Use the appropriate `--wpds-color-fg-status-*` and `--wpds-color-bg-status-*` tokens that the MCP exposes.
- Destructive actions (the "Delete all rocks and care history" button in the danger zone) use the danger/destructive semantic tokens.
- Background hierarchy: page background (subtle), card/section background (one step up), input background (cleanest white/equivalent).

## Typography

- Use only the WPDS type-scale tokens. No raw font sizes.
- Page titles: WPDS heading-large. Section titles: heading-medium or -small.
- Body copy: WPDS body-medium for primary text, body-small for hints/subtitles.
- Numerics in stat cards (e.g. `8.4 / 10`) should be visually prominent — use the largest WPDS heading or a dedicated display token if the MCP exposes one.

## Spacing & layout

- Use the WPDS spacing scale tokens (`--wpds-dimension-padding-*`, `--wpds-dimension-spacing-*`) for all paddings, margins, and gaps. No raw `px` values.
- Generous whitespace between sections. WordPress admin breathes — Geode should too.
- Forms: labels above inputs (not inline), clear section dividers, save action pinned in a consistent position.
- Stat cards: equal width in a row, identical internal padding, consistent metric → trend layout.
- Tables: comfortable row height, subtle row dividers (use border tokens), zebra striping only if the MCP provides a token-supported pattern for it.

## Components

When the MCP exposes a WPDS component, use it. Hand-rolling these is forbidden:

- Buttons (`Button` from `@wordpress/ui`) — for both `Add Rock` and per-row `Check In` and `Save Changes` and the destructive `Delete all rocks…`.
- Form inputs — text, number, time, select, checkbox, radio, toggle/switch.
- Cards / surfaces.
- Tables / data tables (use `@wordpress/admin-ui` if the MCP recommends it for tabular data).
- Headings, badges/pills if WPDS provides them.

If you need something WPDS doesn't have (e.g. a tiny SVG sparkline chart), build it inline and tokenize the styling — never inline raw hex colors.

## What success looks like

When Shaun screenshots a Geode screen and drops it next to the Jetpack admin or the block editor settings panel, the visual language should feel related — same family, same constraints, same restraint. Not pixel-identical, but visibly the same design system.

When he drops it next to a raw HTML form, the difference should be unmistakable.
