# Geode Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce six AI-generated screens (3 prompts × 2 conditions) and the screenshots / code snippets needed to support a presentation comparing AI-generated UI with and without the WordPress Design System MCP.

**Architecture:** Two sibling Vite + React projects (`with-wpds/`, `without-wpds/`), identical scaffolding, single variable (whether `@wordpress/design-system-mcp` is wired into the project's `CODEX_HOME`). Codex CLI generates each screen non-interactively with full isolation flags. Each run's transcript and code is committed to git. Screenshots are captured via the chrome-devtools MCP after a screen is built.

**Tech Stack:** Vite, React (JSX, no TypeScript — keeps generated code easier to read on slides), `@wordpress/design-system-mcp` (in the `with-wpds` condition only), Codex CLI for generation, chrome-devtools MCP for screenshots, plain bash + git for orchestration.

---

## File Structure (target end state)

```
geode/
├── README.md
├── .gitignore
├── docs/
│   └── superpowers/
│       ├── specs/2026-04-30-geode-design.md
│       └── plans/2026-04-30-geode-implementation.md
├── prompts/
│   ├── 01-rock-roster.md
│   ├── 02-wellness-dashboard.md
│   └── 03-care-settings.md
├── transcripts/
│   ├── without-wpds/
│   │   ├── 01-rock-roster.txt
│   │   ├── 02-wellness-dashboard.txt
│   │   └── 03-care-settings.txt
│   └── with-wpds/
│       ├── 01-rock-roster.txt
│       ├── 02-wellness-dashboard.txt
│       └── 03-care-settings.txt
├── screenshots/
│   ├── without-wpds/
│   │   ├── 01-rock-roster.png
│   │   ├── 02-wellness-dashboard.png
│   │   └── 03-care-settings.png
│   └── with-wpds/
│       ├── 01-rock-roster.png
│       ├── 02-wellness-dashboard.png
│       └── 03-care-settings.png
├── scripts/
│   └── run-codex.sh                # convenience wrapper for a single generation
├── without-wpds/                   # Vite + React
│   ├── .codex/config.toml          # empty MCP config
│   ├── AGENTS.md
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── App.jsx                 # screen router (manually written)
│       ├── main.jsx
│       └── screens/
│           ├── RockRoster.jsx      # AI-generated
│           ├── WellnessDashboard.jsx
│           └── CareSettings.jsx
└── with-wpds/                      # Vite + React + WPDS MCP
    ├── .codex/config.toml          # WPDS MCP wired up
    ├── AGENTS.md
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── App.jsx
        ├── main.jsx
        └── screens/
            ├── RockRoster.jsx
            ├── WellnessDashboard.jsx
            └── CareSettings.jsx
```

The screens directory in each folder starts empty; each AI run lands one file there. The router (`App.jsx`) and entry point (`main.jsx`) are written manually before generation so the AI doesn't have to deal with routing — it just produces a single screen component.

---

## Task 1: Verify environment

**Files:** none (read-only checks)

- [ ] **Step 1: Verify Codex CLI is installed and version**

```bash
codex --version
```

Expected: `codex-cli 0.125.0` or newer.

- [ ] **Step 2: Verify Codex is authenticated**

```bash
codex login status 2>&1 || codex login
```

Expected: status shows logged in. If not, run `codex login` interactively.

- [ ] **Step 3: Verify Node + npm**

```bash
node --version && npm --version
```

Expected: Node 18.x or newer, npm 9.x or newer.

- [ ] **Step 4: Verify the WPDS MCP package is reachable on npm**

```bash
npm view @wordpress/design-system-mcp version
```

Expected: prints a semver (currently `0.2.0`).

- [ ] **Step 5: No commit (verification only)**

---

## Task 2: Write the three prompts

**Files:**
- Create: `prompts/01-rock-roster.md`
- Create: `prompts/02-wellness-dashboard.md`
- Create: `prompts/03-care-settings.md`

The prompts are deliberately design-system-agnostic. They describe what the screen needs to do and contain, but not how to build it. The `AGENTS.md` in each folder is what differentiates the conditions.

- [ ] **Step 1: Write `prompts/01-rock-roster.md`**

```markdown
# Build the Rock Roster screen

You are working in a Vite + React project for a fake product called **Geode**, a wellness platform for pet rocks (tagline: "Uncover your rock's inner wellness").

Build a single screen component at `src/screens/RockRoster.jsx`. The screen is a list/table view of all rocks under the current user's care.

## Requirements

- A page header with the title "Rock Roster" and a short subtitle ("Track every rock's wellness journey").
- A primary "Add Rock" button positioned in the top right of the header.
- A table or list with the following columns / fields per row:
  - **Name** (e.g., "Pebbles", "Boulder Jr.", "Granite Smith", "Slate")
  - **Status** — one of: Thriving, Needs Attention, Vet Required. Display this as a visually distinct status pill / badge.
  - **Last check-in** — a relative time, e.g., "2 days ago", "1 hour ago".
  - **Action** — a per-row button labeled "Check In".
- Use sensible fixture data inline in the component. At least 8 rocks, with a varied mix of statuses.
- The component must be a default export.

## Constraints

- Build only `src/screens/RockRoster.jsx`. Do not modify anything else.
- Follow the conventions described in this project's `AGENTS.md`.
```

- [ ] **Step 2: Write `prompts/02-wellness-dashboard.md`**

```markdown
# Build the Wellness Dashboard screen

You are working in a Vite + React project for a fake product called **Geode**, a wellness platform for pet rocks (tagline: "Uncover your rock's inner wellness").

Build a single screen component at `src/screens/WellnessDashboard.jsx`. The screen is a summary dashboard.

## Requirements

- A page header with the title "Wellness Dashboard" and a short subtitle ("This week at a glance").
- A row of three stat cards:
  - **Average Mood** — a score out of 10 (e.g., "8.4 / 10"), with a trend indicator (e.g., "+0.3 vs last week").
  - **Weekly Activity** — a count of activities (e.g., "23"), with a trend indicator.
  - **Vet Visits This Month** — a count (e.g., "2").
- Below the cards, a simple chart showing average daily mood for the last 7 days. A bar chart or sparkline is fine. You can render this with inline SVG or a simple CSS-based chart — do not pull in a heavy chart library.
- Use sensible fixture data inline in the component.
- The component must be a default export.

## Constraints

- Build only `src/screens/WellnessDashboard.jsx`. Do not modify anything else.
- Follow the conventions described in this project's `AGENTS.md`.
```

- [ ] **Step 3: Write `prompts/03-care-settings.md`**

```markdown
# Build the Care Settings screen

You are working in a Vite + React project for a fake product called **Geode**, a wellness platform for pet rocks (tagline: "Uncover your rock's inner wellness").

Build a single screen component at `src/screens/CareSettings.jsx`. The screen is a form-heavy settings page.

## Requirements

The screen has a page header titled "Care Settings" and is organized into four clearly delimited sections, in this order:

1. **Feeding Schedule** — three labeled toggles for "Morning", "Afternoon", and "Evening". When a toggle is on, show a time picker next to it (default times: 8:00, 13:00, 19:00).
2. **Notifications** — four checkboxes:
   - "Mood drops below threshold"
   - "Missed check-in"
   - "Weekly summary"
   - "Vet reminders"
3. **Default Care Plan** — a select dropdown with the options "Basic", "Plus", "Premium" (default "Plus"), and a number input labeled "Daily activity goal (minutes)" (default 30).
4. **Danger Zone** — clearly visually distinguished from the rest of the form. Contains a destructive action button labeled "Delete all rocks and care history" with appropriate visual treatment (e.g., red).

At the bottom of the form, a primary "Save Changes" button.

The form does not need to actually save anything. Local React state is fine. Sensible defaults for every field.

## Constraints

- Build only `src/screens/CareSettings.jsx`. Do not modify anything else.
- Follow the conventions described in this project's `AGENTS.md`.
```

- [ ] **Step 4: Commit the prompts**

```bash
cd /Users/shaun/Developer/Projects/geode
git add prompts/
git commit -m "Add the three workshop prompts"
```

Expected: one commit with three files.

---

## Task 3: Scaffold `without-wpds/`

**Files:**
- Create (via Vite CLI): the entire `without-wpds/` Vite + React scaffold
- Create: `without-wpds/AGENTS.md`
- Create: `without-wpds/.codex/config.toml`
- Modify: `without-wpds/src/App.jsx` (to act as a screen router)
- Modify: `without-wpds/src/index.css` (strip the Vite default styles, leave it intentionally minimal)

- [ ] **Step 1: Scaffold Vite + React (JSX)**

```bash
cd /Users/shaun/Developer/Projects/geode
npm create vite@latest without-wpds -- --template react
```

Expected: a `without-wpds/` directory containing `package.json`, `vite.config.js`, `index.html`, and a default `src/` tree.

- [ ] **Step 2: Install dependencies**

```bash
cd /Users/shaun/Developer/Projects/geode/without-wpds
npm install
```

Expected: `node_modules/` populated, `package-lock.json` created.

- [ ] **Step 3: Create the screens directory and ensure git tracks it**

```bash
cd /Users/shaun/Developer/Projects/geode/without-wpds
mkdir -p src/screens
touch src/screens/.gitkeep
```

- [ ] **Step 4: Replace `src/App.jsx` with a minimal screen router**

The router uses URL hash to pick a screen, so a static `vite preview` build can navigate without a router library.

```jsx
import { useEffect, useState } from 'react';
import RockRoster from './screens/RockRoster.jsx';
import WellnessDashboard from './screens/WellnessDashboard.jsx';
import CareSettings from './screens/CareSettings.jsx';

const SCREENS = {
  '#roster': { label: 'Rock Roster', component: RockRoster },
  '#dashboard': { label: 'Wellness Dashboard', component: WellnessDashboard },
  '#settings': { label: 'Care Settings', component: CareSettings },
};

export default function App() {
  const [hash, setHash] = useState(window.location.hash || '#roster');

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash || '#roster');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const screen = SCREENS[hash] || SCREENS['#roster'];
  const Screen = screen.component;

  return (
    <div>
      <nav style={{ padding: 12, borderBottom: '1px solid #ddd', display: 'flex', gap: 12 }}>
        {Object.entries(SCREENS).map(([h, s]) => (
          <a key={h} href={h}>{s.label}</a>
        ))}
      </nav>
      <Screen />
    </div>
  );
}
```

Note: this references screen files that don't exist yet. That is intentional — the AI generations in later tasks will create them. Until they exist, the dev server will fail; that's fine, we don't run it until after generation.

- [ ] **Step 5: Strip Vite's default styles**

Replace the contents of `src/index.css` with the empty string (or a single `body { margin: 0; }`):

```css
body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
```

Delete `src/App.css` if present.

- [ ] **Step 6: Write `without-wpds/AGENTS.md`**

```markdown
# Project conventions for the AI agent

This is a deliberately constrained project. The goal is to see what UI you produce **without any design system**.

## Rules

- **No UI libraries.** Do not install or import any component library, design system, or styling framework. No Material UI, no Tailwind, no Chakra, no Radix, no shadcn, no Bootstrap, nothing.
- **No `@wordpress/*` packages.** None. Don't install them. Don't import them.
- **Plain HTML elements only.** Use `<div>`, `<button>`, `<input>`, `<label>`, `<select>`, `<table>`, etc.
- **Write your own CSS.** Inline styles, CSS modules, or a colocated `.css` file are all fine. No preprocessors.
- **No icons libraries.** If you want an icon, use an emoji, an inline SVG you author yourself, or text.
- **Keep it self-contained.** Each screen lives in one file under `src/screens/`. No shared components, no shared utilities, no theme files. Repetition across screens is fine.

## Tech stack already in place

- Vite + React (JSX, no TypeScript)
- A simple hash-based router in `src/App.jsx` that loads screens from `src/screens/`

## Your task

Read the prompt provided to you and produce one file under `src/screens/`. Do not modify any other file.
```

- [ ] **Step 7: Write `without-wpds/.codex/config.toml`**

```bash
mkdir -p /Users/shaun/Developer/Projects/geode/without-wpds/.codex
```

Then create `without-wpds/.codex/config.toml`:

```toml
# Intentionally empty MCP config — this project gets no design system server.
# Codex's defaults apply for everything else.
```

- [ ] **Step 8: Add a per-folder `.gitignore` for node_modules etc.**

Vite's scaffold writes one — verify it ignores `node_modules`, `dist`, `.vite`. If not, fix it.

```bash
cat /Users/shaun/Developer/Projects/geode/without-wpds/.gitignore
```

Expected: includes `node_modules` and `dist`.

- [ ] **Step 9: Commit the scaffold**

```bash
cd /Users/shaun/Developer/Projects/geode
git add without-wpds/
git commit -m "Scaffold without-wpds: Vite + React, router, AGENTS.md, empty Codex config"
```

---

## Task 4: Scaffold `with-wpds/`

**Files:**
- Create: the entire `with-wpds/` Vite + React scaffold (mirrors Task 3)
- Create: `with-wpds/AGENTS.md`
- Create: `with-wpds/.codex/config.toml` (with WPDS MCP wired up)

This is structurally identical to Task 3 except for the `AGENTS.md` and `.codex/config.toml` contents.

- [ ] **Step 1: Scaffold Vite + React**

```bash
cd /Users/shaun/Developer/Projects/geode
npm create vite@latest with-wpds -- --template react
cd with-wpds
npm install
mkdir -p src/screens
touch src/screens/.gitkeep
```

- [ ] **Step 2: Replace `src/App.jsx` with the same router as Task 3**

Use the exact same content as Task 3, Step 4. (Repeated here to avoid out-of-order reading bugs.)

```jsx
import { useEffect, useState } from 'react';
import RockRoster from './screens/RockRoster.jsx';
import WellnessDashboard from './screens/WellnessDashboard.jsx';
import CareSettings from './screens/CareSettings.jsx';

const SCREENS = {
  '#roster': { label: 'Rock Roster', component: RockRoster },
  '#dashboard': { label: 'Wellness Dashboard', component: WellnessDashboard },
  '#settings': { label: 'Care Settings', component: CareSettings },
};

export default function App() {
  const [hash, setHash] = useState(window.location.hash || '#roster');

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash || '#roster');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const screen = SCREENS[hash] || SCREENS['#roster'];
  const Screen = screen.component;

  return (
    <div>
      <nav style={{ padding: 12, borderBottom: '1px solid #ddd', display: 'flex', gap: 12 }}>
        {Object.entries(SCREENS).map(([h, s]) => (
          <a key={h} href={h}>{s.label}</a>
        ))}
      </nav>
      <Screen />
    </div>
  );
}
```

- [ ] **Step 3: Strip default Vite styles**

Same as Task 3, Step 5: replace `src/index.css` with:

```css
body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
```

Delete `src/App.css` if present.

- [ ] **Step 4: Write `with-wpds/AGENTS.md`**

```markdown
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
```

- [ ] **Step 5: Write `with-wpds/.codex/config.toml`**

```bash
mkdir -p /Users/shaun/Developer/Projects/geode/with-wpds/.codex
```

Then create `with-wpds/.codex/config.toml`:

```toml
[mcp_servers.wpds]
command = "npx"
args = ["-y", "@wordpress/design-system-mcp"]
```

- [ ] **Step 6: Verify the WPDS MCP starts**

```bash
cd /Users/shaun/Developer/Projects/geode/with-wpds
CODEX_HOME="$PWD/.codex" codex mcp list
```

Expected: lists a server named `wpds` with the `npx` command. If the command fails or the server isn't listed, troubleshoot before proceeding (the rest of the plan depends on this).

- [ ] **Step 7: Commit the scaffold**

```bash
cd /Users/shaun/Developer/Projects/geode
git add with-wpds/
git commit -m "Scaffold with-wpds: Vite + React, router, AGENTS.md, WPDS MCP wired up"
```

---

## Task 5: Build the Codex runner script

**Files:**
- Create: `scripts/run-codex.sh`

The runner is a thin wrapper that runs `codex exec` with all the right isolation flags. Using a script (rather than a long inline command per run) means we can change isolation policy in one place and rerun.

- [ ] **Step 1: Create `scripts/run-codex.sh`**

```bash
mkdir -p /Users/shaun/Developer/Projects/geode/scripts
```

Then create `scripts/run-codex.sh`:

```bash
#!/usr/bin/env bash
# Run a single Codex generation in a chosen condition folder.
#
# Usage: scripts/run-codex.sh <condition> <prompt-file>
#   <condition>   — "with-wpds" or "without-wpds"
#   <prompt-file> — path under prompts/, e.g. "01-rock-roster.md"
#
# Saves the transcript to transcripts/<condition>/<prompt-stem>.txt

set -euo pipefail

if [ "$#" -ne 2 ]; then
  echo "Usage: $0 <condition> <prompt-file>" >&2
  exit 1
fi

CONDITION="$1"
PROMPT_FILE="$2"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PROMPT_PATH="$ROOT/prompts/$PROMPT_FILE"
PROMPT_STEM="$(basename "$PROMPT_FILE" .md)"
TRANSCRIPT_DIR="$ROOT/transcripts/$CONDITION"
TRANSCRIPT_PATH="$TRANSCRIPT_DIR/$PROMPT_STEM.txt"
WORK_DIR="$ROOT/$CONDITION"

if [ ! -d "$WORK_DIR" ]; then
  echo "Condition folder not found: $WORK_DIR" >&2
  exit 1
fi
if [ ! -f "$PROMPT_PATH" ]; then
  echo "Prompt file not found: $PROMPT_PATH" >&2
  exit 1
fi

mkdir -p "$TRANSCRIPT_DIR"

echo "=== Geode Codex run ==="
echo "Condition:   $CONDITION"
echo "Prompt:      $PROMPT_FILE"
echo "Working dir: $WORK_DIR"
echo "Codex home:  $WORK_DIR/.codex"
echo "Transcript:  $TRANSCRIPT_PATH"
echo "Started:     $(date -u +%Y-%m-%dT%H:%M:%SZ)"
echo "========================"

CODEX_HOME="$WORK_DIR/.codex" \
  codex exec \
    --ignore-user-config \
    --ignore-rules \
    --skip-git-repo-check \
    --ephemeral \
    --sandbox workspace-write \
    -C "$WORK_DIR" \
    --add-dir "$WORK_DIR" \
    "$(cat "$PROMPT_PATH")" \
    2>&1 | tee "$TRANSCRIPT_PATH"

echo "=== Run complete: $(date -u +%Y-%m-%dT%H:%M:%SZ) ==="
```

- [ ] **Step 2: Make it executable**

```bash
chmod +x /Users/shaun/Developer/Projects/geode/scripts/run-codex.sh
```

- [ ] **Step 3: Smoke-test the runner with a trivial prompt against `without-wpds/`**

Create a temporary prompt to confirm Codex actually runs and writes a file:

```bash
cd /Users/shaun/Developer/Projects/geode
mkdir -p prompts/_smoketest && cat > prompts/_smoketest.md <<'EOF'
Create a file at src/screens/_smoketest.txt containing the single word "ok".
Do not create or modify anything else.
EOF
./scripts/run-codex.sh without-wpds _smoketest.md
```

Expected: Codex runs, the transcript file is created at `transcripts/without-wpds/_smoketest.txt`, and a file `without-wpds/src/screens/_smoketest.txt` exists containing "ok".

- [ ] **Step 4: Clean up the smoke test**

```bash
cd /Users/shaun/Developer/Projects/geode
rm prompts/_smoketest.md transcripts/without-wpds/_smoketest.txt without-wpds/src/screens/_smoketest.txt
```

- [ ] **Step 5: Commit the runner**

```bash
cd /Users/shaun/Developer/Projects/geode
git add scripts/
git commit -m "Add Codex runner script with full isolation flags"
```

---

## Task 6: Generate the six screens

This is where the actual comparison artifacts get produced. Each step is one Codex run. Each run is one commit so the sequence is auditable.

**Important:** if a run produces an obvious dud (Codex errored, didn't write the file, or wrote something completely non-functional), the methodology allows up to two reruns. Keep the dud transcript — append `.dud-1.txt` and rename — and rerun. Document the rerun count in the eventual presentation.

**Files (per step):**
- Created by Codex: `<condition>/src/screens/<ScreenName>.jsx`
- Created by Codex: maybe `<condition>/package.json` updates and a re-`npm install` (only in `with-wpds/`)
- Created by the runner: `transcripts/<condition>/<prompt-stem>.txt`

- [ ] **Step 1: Generate Rock Roster — without WPDS**

```bash
cd /Users/shaun/Developer/Projects/geode
./scripts/run-codex.sh without-wpds 01-rock-roster.md
```

Expected: `without-wpds/src/screens/RockRoster.jsx` exists; transcript saved.

Verify:

```bash
test -f without-wpds/src/screens/RockRoster.jsx && echo OK
test -f transcripts/without-wpds/01-rock-roster.txt && echo OK
```

Commit:

```bash
git add without-wpds/src/screens/ transcripts/without-wpds/
git commit -m "Generate Rock Roster (without-wpds)"
```

- [ ] **Step 2: Generate Wellness Dashboard — without WPDS**

```bash
./scripts/run-codex.sh without-wpds 02-wellness-dashboard.md
```

Verify and commit:

```bash
test -f without-wpds/src/screens/WellnessDashboard.jsx && echo OK
test -f transcripts/without-wpds/02-wellness-dashboard.txt && echo OK
git add without-wpds/src/screens/ transcripts/without-wpds/
git commit -m "Generate Wellness Dashboard (without-wpds)"
```

- [ ] **Step 3: Generate Care Settings — without WPDS**

```bash
./scripts/run-codex.sh without-wpds 03-care-settings.md
```

Verify and commit:

```bash
test -f without-wpds/src/screens/CareSettings.jsx && echo OK
test -f transcripts/without-wpds/03-care-settings.txt && echo OK
git add without-wpds/src/screens/ transcripts/without-wpds/
git commit -m "Generate Care Settings (without-wpds)"
```

- [ ] **Step 4: Generate Rock Roster — with WPDS**

```bash
./scripts/run-codex.sh with-wpds 01-rock-roster.md
```

Note: this run may install new packages (`@wordpress/ui` etc.) into `with-wpds/`. That is expected.

Verify and commit:

```bash
test -f with-wpds/src/screens/RockRoster.jsx && echo OK
test -f transcripts/with-wpds/01-rock-roster.txt && echo OK
git add with-wpds/ transcripts/with-wpds/
git commit -m "Generate Rock Roster (with-wpds)"
```

- [ ] **Step 5: Generate Wellness Dashboard — with WPDS**

```bash
./scripts/run-codex.sh with-wpds 02-wellness-dashboard.md
```

Verify and commit:

```bash
test -f with-wpds/src/screens/WellnessDashboard.jsx && echo OK
test -f transcripts/with-wpds/02-wellness-dashboard.txt && echo OK
git add with-wpds/ transcripts/with-wpds/
git commit -m "Generate Wellness Dashboard (with-wpds)"
```

- [ ] **Step 6: Generate Care Settings — with WPDS**

```bash
./scripts/run-codex.sh with-wpds 03-care-settings.md
```

Verify and commit:

```bash
test -f with-wpds/src/screens/CareSettings.jsx && echo OK
test -f transcripts/with-wpds/03-care-settings.txt && echo OK
git add with-wpds/ transcripts/with-wpds/
git commit -m "Generate Care Settings (with-wpds)"
```

---

## Task 7: Boot both apps and capture screenshots

**Files:**
- Create: `screenshots/without-wpds/01-rock-roster.png` etc. (6 total)

Per the spec, we screenshot the AI's output as-is. If the AI produced something that doesn't render, we screenshot the broken state — that's part of the honest comparison.

Allocate two ports via Port Keeper so the two dev servers don't collide.

- [ ] **Step 1: Allocate ports**

```bash
WITHOUT_PORT=$(portman request 1 -n "geode-without-wpds" --json | jq -r '.ports[0]')
WITH_PORT=$(portman request 1 -n "geode-with-wpds" --json | jq -r '.ports[0]')
echo "without: $WITHOUT_PORT  with: $WITH_PORT"
```

Save these values; the next steps use them.

- [ ] **Step 2: Start the `without-wpds` dev server in the background**

```bash
cd /Users/shaun/Developer/Projects/geode/without-wpds
npm run dev -- --port "$WITHOUT_PORT" --strictPort &
WITHOUT_PID=$!
sleep 3
curl -fsS "http://localhost:$WITHOUT_PORT" > /dev/null && echo "without-wpds up on $WITHOUT_PORT"
```

If the dev server fails to start (e.g., the AI's generated code has a syntax error), capture the error from stderr into `screenshots/without-wpds/<screen>.error.txt` instead of a screenshot. Don't fix the code.

- [ ] **Step 3: Take screenshots of all three `without-wpds` screens via chrome-devtools MCP**

Use the chrome-devtools MCP from this Claude Code session:

1. `mcp__chrome-devtools__new_page` with `url=http://localhost:<WITHOUT_PORT>/#roster`
2. `mcp__chrome-devtools__take_screenshot` saving to `screenshots/without-wpds/01-rock-roster.png`
3. Navigate to `#dashboard`, screenshot to `02-wellness-dashboard.png`
4. Navigate to `#settings`, screenshot to `03-care-settings.png`

Use `resize_page` to a consistent viewport (e.g., 1440×900) so all screenshots have the same dimensions for slides.

- [ ] **Step 4: Stop the `without-wpds` dev server**

```bash
kill "$WITHOUT_PID" 2>/dev/null
wait "$WITHOUT_PID" 2>/dev/null || true
```

- [ ] **Step 5: Start the `with-wpds` dev server**

```bash
cd /Users/shaun/Developer/Projects/geode/with-wpds
npm run dev -- --port "$WITH_PORT" --strictPort &
WITH_PID=$!
sleep 3
curl -fsS "http://localhost:$WITH_PORT" > /dev/null && echo "with-wpds up on $WITH_PORT"
```

- [ ] **Step 6: Take screenshots of all three `with-wpds` screens**

Same chrome-devtools sequence as Step 3, but pointing at `localhost:$WITH_PORT` and saving under `screenshots/with-wpds/`.

- [ ] **Step 7: Stop the `with-wpds` dev server**

```bash
kill "$WITH_PID" 2>/dev/null
wait "$WITH_PID" 2>/dev/null || true
```

- [ ] **Step 8: Commit the screenshots**

```bash
cd /Users/shaun/Developer/Projects/geode
git add screenshots/
git commit -m "Capture screenshots of all six generated screens"
```

---

## Task 8: Generate side-by-side comparison documents

**Files:**
- Create: `docs/comparisons/01-rock-roster.md`
- Create: `docs/comparisons/02-wellness-dashboard.md`
- Create: `docs/comparisons/03-care-settings.md`

Each comparison doc holds the raw material for one slide trio: the prompt text, both screenshots embedded, and both code snippets inline. This way, when Shaun is in slide-building mode, the source material is in one place per screen.

- [ ] **Step 1: Create the comparisons directory**

```bash
mkdir -p /Users/shaun/Developer/Projects/geode/docs/comparisons
```

- [ ] **Step 2: Write `docs/comparisons/01-rock-roster.md`**

```markdown
# Comparison: Rock Roster

## Prompt

(See `prompts/01-rock-roster.md`.)

## Without WPDS

![Rock Roster, without WPDS](../../screenshots/without-wpds/01-rock-roster.png)

```jsx
<!-- paste the contents of without-wpds/src/screens/RockRoster.jsx here -->
```

## With WPDS

![Rock Roster, with WPDS](../../screenshots/with-wpds/01-rock-roster.png)

```jsx
<!-- paste the contents of with-wpds/src/screens/RockRoster.jsx here -->
```

## Notes for the slide

- 2–3 concrete observations about token usage, component selection, layout patterns.
- Honest caveat if applicable (e.g., "no-WPDS version is functional but inconsistent with WordPress conventions").
```

Then literally inline the two `.jsx` files in place of the placeholder comment. Use `cat without-wpds/src/screens/RockRoster.jsx` and paste — do not link, embed.

- [ ] **Step 3: Write `docs/comparisons/02-wellness-dashboard.md`** (mirror of Step 2 with dashboard files).

- [ ] **Step 4: Write `docs/comparisons/03-care-settings.md`** (mirror with settings files).

- [ ] **Step 5: Commit**

```bash
cd /Users/shaun/Developer/Projects/geode
git add docs/comparisons/
git commit -m "Add per-screen comparison documents (prompt + screenshots + code)"
```

---

## Task 9: Final pass — README and methodology slide notes

**Files:**
- Modify: `README.md`
- Create: `docs/methodology.md`

The README gets updated to point at the comparisons. `docs/methodology.md` is a slide-ready summary of the methodology, written tightly so it can be lifted directly into a presenter-notes section.

- [ ] **Step 1: Append a "Results" section to `README.md`**

Append this block at the bottom of `README.md`:

```markdown
## Results

- [Rock Roster](docs/comparisons/01-rock-roster.md)
- [Wellness Dashboard](docs/comparisons/02-wellness-dashboard.md)
- [Care Settings](docs/comparisons/03-care-settings.md)

See [`docs/methodology.md`](docs/methodology.md) for the full methodology.
```

- [ ] **Step 2: Write `docs/methodology.md`**

Content (use as-is, edit later if you want to tighten language for slides):

```markdown
# Methodology

## What this is

A side-by-side comparison of UI generated by an AI agent (Codex CLI, default model) under two conditions:

- **Without WPDS** — plain Vite + React project. AI told to use plain HTML elements and write its own CSS. No design system, no UI libraries.
- **With WPDS** — same Vite + React scaffold, plus the `@wordpress/design-system-mcp` MCP server wired into the project's `CODEX_HOME`. AI told to use WPDS components and tokens.

## What is held constant

- Same Vite + React scaffold in both folders.
- Same hash-based router (manually written, not AI-generated).
- Same prompts (verbatim, in `prompts/`).
- Same Codex CLI invocation, same isolation flags, same default model, same machine.
- All other Codex defaults (sandbox policy, environment, etc.).

## What is the variable

The single intentional difference between the two folders is whether `@wordpress/design-system-mcp` is in `CODEX_HOME/config.toml` and whether the project's `AGENTS.md` instructs the AI to use it.

## Isolation flags used

Each Codex run uses:

- `--ignore-user-config` — does not load `~/.codex/config.toml`.
- `--ignore-rules` — does not load any user or project `.rules` files.
- `--ephemeral` — does not persist session files outside the run.
- A per-folder `CODEX_HOME` (set to `<folder>/.codex`) so MCP config is project-scoped.

This gives each run a fresh agent state with only the configuration we explicitly provide.

## What we did not do

- We did not iterate. Each screen was a single `codex exec` invocation. No follow-up "make it better" turns.
- We did not edit AI output before screenshotting. What the AI produced is what we show.
- We did not select runs by quality. Each transcript in `transcripts/` is exactly what the AI returned. Reruns (if any) are noted in this directory and counted on the slide.

## How to reproduce

```bash
# 1. Install Codex CLI and authenticate
brew install codex   # or: npm install -g @openai/codex
codex login

# 2. Clone this repo
git clone <this-repo>
cd geode

# 3. Scaffold the dev environments
(cd without-wpds && npm install)
(cd with-wpds && npm install)

# 4. Run all six generations
for prompt in prompts/0*.md; do
  ./scripts/run-codex.sh without-wpds "$(basename "$prompt")"
  ./scripts/run-codex.sh with-wpds    "$(basename "$prompt")"
done
```
```

- [ ] **Step 3: Commit**

```bash
cd /Users/shaun/Developer/Projects/geode
git add README.md docs/methodology.md
git commit -m "Document results and methodology for the presentation"
```

---

## Self-review checklist

Run this before declaring the project done:

- [ ] All 6 screens have a `.jsx` file in their respective `src/screens/`.
- [ ] All 6 transcripts exist in `transcripts/<condition>/`.
- [ ] All 6 screenshots exist in `screenshots/<condition>/`.
- [ ] All 3 comparison docs in `docs/comparisons/` have prompt + both screenshots + both code snippets inline.
- [ ] `git log --oneline` shows a clear, auditable sequence of commits, one per generation.
- [ ] `docs/methodology.md` accurately reflects what was actually done (including any reruns).
