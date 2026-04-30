# Project conventions for the AI agent

This project uses the **WordPress Design System (WPDS)** via the `@wordpress/design-system-mcp` MCP server (configured in `.codex/config.toml`).

Read **[`DESIGN.md`](./DESIGN.md)** for the design direction (aesthetic, tone, component preferences). Read this file for the operational setup.

## Required setup before writing any screen

If `package.json` does not already contain `@wordpress/theme` and `@wordpress/ui`, install them first:

```sh
npm install @wordpress/theme @wordpress/ui
```

Then ensure the design tokens stylesheet is imported once at the app root. In `src/main.jsx`, import `@wordpress/theme/design-tokens.css` *before* `./index.css`:

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@wordpress/theme/design-tokens.css';   // ← MUST come before index.css
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

This is what defines the `--wpds-*` CSS custom properties at runtime. **Without this import every `var(--wpds-…)` reference will resolve to nothing and your UI will render unstyled.** The MCP can confirm the exact set of tokens shipped by the package; never invent token names.

If WPDS or the MCP recommends a `<ThemeProvider>` wrapper, add it in `src/main.jsx` around `<App />`.

You may also install additional `@wordpress/*` packages the MCP recommends (e.g. `@wordpress/admin-ui`) if a screen needs them.

## Rules for every screen

- **Use the WPDS MCP** as your source of truth for what components, patterns, and design tokens exist. Do not invent components, do not invent token names, do not guess at component prop names — query the MCP and use what it returns.
- **Prefer WPDS components over hand-rolled HTML.** If `@wordpress/ui` exports a `Button`, `TextInput`, `Select`, `Checkbox`, `Switch`, `Card`, etc., use those. Reach for `<button>`, `<input>`, `<select>` only as a last resort if the MCP confirms no suitable component exists.
- **Use WPDS design tokens** (`--wpds-*` custom properties) for every color, spacing value, radius, and font size. No raw hex values. No raw `px` spacing — use the spacing scale tokens.
- **One screen per file under `src/screens/`.** Self-contained. Inline fixture data is fine. No shared utilities or theme files (other than the global token import in `main.jsx`).

## What's already wired

- Vite + React 19 (JSX, no TypeScript).
- A hash-based router in `src/App.jsx` mounting screens from `src/screens/`.
- The WPDS MCP, queryable via tool calls.

## Allowed edits

You may modify, in order of priority:

1. **`src/screens/<ScreenName>.jsx`** — your primary deliverable.
2. **`package.json`** — to install `@wordpress/theme`, `@wordpress/ui`, and any other `@wordpress/*` packages you need.
3. **`src/main.jsx`** — to add the design-tokens.css import and (if needed) a `ThemeProvider`.

Do not modify `src/App.jsx`, `src/index.css`, `index.html`, or any other file.

## Verifying the setup worked

If you have shell access, after running `npm install`, you can sanity-check:

```sh
node -e "console.log(require.resolve('@wordpress/theme/design-tokens.css'))"
```

If that prints a path, the package is installed and the import will resolve.
