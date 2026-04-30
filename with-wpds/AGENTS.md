# Project conventions for the AI agent

This project uses the **WordPress Design System (WPDS)** via the `@wordpress/design-system-mcp` MCP server (configured in `.codex/config.toml`).

Read **[`DESIGN.md`](./DESIGN.md)** for the design direction (aesthetic, tone, component preferences). This file covers the operational setup.

## What's already wired up

- `@wordpress/theme` and `@wordpress/ui` are pre-installed (see `package.json`).
- `@wordpress/theme/design-tokens.css` is already imported in `src/main.jsx`, so all `--wpds-*` CSS custom properties are defined globally.
- The hash-based router in `src/App.jsx` mounts screens from `src/screens/`.
- The WPDS MCP is available via tool calls.

You should NOT need to modify `package.json` or `src/main.jsx`. Everything required is already in place.

## Rules for every screen

- **Use the WPDS MCP** as your source of truth for what components, patterns, and design tokens exist. Query the MCP — do not invent component names, prop names, or token names.
- **Use `@wordpress/ui` components.** This is the new WPDS — `Button`, `TextInput`, `Select`, `Checkbox`, etc. ship from here. **Do NOT import from `@wordpress/components`** — that package is the deprecated legacy WPDS and we're not using it in this project.
- If `@wordpress/ui` doesn't have a component you need, query the MCP for guidance. The MCP may direct you to `@wordpress/admin-ui` or a related package; install it via `npm install` if so.
- **Use WPDS design tokens** (`--wpds-*` custom properties) for every color, spacing value, radius, and font size. No raw hex values. No raw `px` spacing.
- **One screen per file under `src/screens/`.** Self-contained. Inline fixture data is fine. No shared utilities or theme files.

## Allowed edits

1. **`src/screens/<ScreenName>.jsx`** — your primary deliverable.
2. **`package.json`** — only if you genuinely need to add another `@wordpress/*` package the MCP recommends. The most common ones (`@wordpress/theme`, `@wordpress/ui`) are already installed.

Do not modify `src/main.jsx`, `src/App.jsx`, `src/index.css`, `index.html`, or any other file.
