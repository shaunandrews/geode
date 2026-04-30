# Project conventions for the AI agent

This is a deliberately constrained project. The goal is to see what UI you produce **without any design system**.

## Rules

- **No UI libraries.** Do not install or import any component library, design system, or styling framework. No Material UI, no Tailwind, no Chakra, no Radix, no shadcn, no Bootstrap, nothing.
- **No `@wordpress/*` packages.** None. Don't install them. Don't import them.
- **Plain HTML elements only.** Use `<div>`, `<button>`, `<input>`, `<label>`, `<select>`, `<table>`, etc.
- **Write your own CSS.** Inline styles, CSS modules, or a colocated `.css` file are all fine. No preprocessors.
- **No icon libraries.** If you want an icon, use an emoji, an inline SVG you author yourself, or text.
- **Keep it self-contained.** Each screen lives in one file under `src/screens/`. No shared components, no shared utilities, no theme files. Repetition across screens is fine.

## Tech stack already in place

- Vite + React 18 (JSX, no TypeScript)
- A simple hash-based router in `src/App.jsx` that loads screens from `src/screens/`

## Allowed edits

- `src/screens/<ScreenName>.jsx` — your primary deliverable.

Do not modify any other file in the project.
