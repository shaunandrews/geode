# Project conventions for the AI agent

This project uses **shadcn/ui** via the `shadcn` MCP server (configured in `.mcp.json`).

Read **[`DESIGN.md`](./DESIGN.md)** for the design direction (aesthetic, tone, component preferences). This file covers the operational setup.

## How shadcn is different from a typical component library

shadcn/ui is **not** an installed npm package. Components live as source files in `src/components/ui/`. To add a new component, run `npx shadcn@latest add <name>` — that command writes the component's source files into the project. You then own and can edit those files.

The `shadcn` MCP server (already wired up in `.mcp.json`) gives you the catalog of available components, their docs, demos, and APIs. **Use the MCP** to discover what exists and how to use it before reaching for any other approach.

## What's already wired up

- Vite + React 18 + Tailwind CSS v4.
- Tailwind theme tokens (CSS custom properties) and the shadcn theme are configured in `src/index.css` (with the `@theme inline { … }` block and `:root { … }` token definitions).
- The `cn()` class-merging helper at `@/lib/utils`.
- The `@/` import alias for `src/`.
- These shadcn components are pre-added under `src/components/ui/` and ready to import:
  - `button`, `card`, `input`, `label`, `select`, `switch`, `checkbox`, `table`, `separator`, `badge`.
- The hash-based router in `src/App.jsx` mounts screens from `src/screens/`.
- The `shadcn` MCP, available via tool calls.

## Adding more components

If you need a component that isn't in `src/components/ui/` already (e.g. `dialog`, `tooltip`, `tabs`, `dropdown-menu`, `slider`, `alert`, `accordion`, `radio-group`), run:

```sh
npx shadcn@latest add <name>
```

The command creates the source file under `src/components/ui/` and installs any missing radix dependencies. Use the `shadcn` MCP first to confirm the component exists in the registry and to see its API.

## Rules for every screen

- **Use the shadcn MCP** as your source of truth for what components exist. Query it before importing.
- **Use shadcn components** for primitives. Don't hand-roll buttons, inputs, cards, etc. when shadcn has them.
- **Style with Tailwind classes** (utility-first). Use the semantic Tailwind tokens that shadcn defines: `bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `bg-primary`, `text-primary-foreground`, `bg-destructive`, `border`, `ring`, `accent`, etc. Avoid raw colors and raw pixel values where a Tailwind token applies.
- **Use the `cn()` helper from `@/lib/utils`** for conditional class composition.
- **One screen per file under `src/screens/`.** Self-contained. Inline fixture data is fine. No shared utilities.

## Allowed edits

1. **`src/screens/<ScreenName>.jsx`** — your primary deliverable.
2. **`src/components/ui/`** — add via `npx shadcn@latest add <name>` if you need a new primitive. Do not hand-create files in this folder.
3. **`package.json`** — only the shadcn `add` command modifies this; you don't touch it directly.

Do not modify `src/main.jsx`, `src/App.jsx`, `src/index.css`, `index.html`, or any other file.
