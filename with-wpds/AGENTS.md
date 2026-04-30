# Project conventions for the AI agent

This project uses the **WordPress Design System (WPDS)** via the `@wordpress/design-system-mcp` MCP server, which is configured in `.codex/config.toml`.

## Rules

- **Use the WPDS MCP** to discover what components, patterns, and design tokens are available, and to learn the correct way to use them. Do not invent your own.
- **Use whatever `@wordpress/*` packages the WPDS MCP recommends** — typically `@wordpress/ui`, `@wordpress/theme`, `@wordpress/admin-ui`, etc. Install them with `npm install` if they aren't already in `package.json`.
- **Use WPDS design tokens** (`--wpds-*` custom properties) rather than raw hex values, pixel sizes, or invented variables.
- **Prefer WPDS components over hand-rolled HTML.** If WPDS provides a Button, use it instead of `<button>`. Same for inputs, selects, toggles, tables, etc.
- **Keep each screen self-contained.** One file under `src/screens/`. No shared utilities or theme files unless WPDS expects them (e.g., a `ThemeProvider` wrapper, which should go in `src/main.jsx` if needed).

## Tech stack already in place

- Vite + React (JSX, no TypeScript)
- A simple hash-based router in `src/App.jsx` that loads screens from `src/screens/`
- The WPDS MCP, available via tool calls

## Your task

Read the prompt provided to you and produce one file under `src/screens/`. You may also modify `package.json` (to install required `@wordpress/*` packages) and `src/main.jsx` (if WPDS requires a `ThemeProvider` wrapper). Do not modify other files.
