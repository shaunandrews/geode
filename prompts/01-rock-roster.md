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

- Your primary deliverable is `src/screens/RockRoster.jsx`.
- Follow the conventions described in this project's `AGENTS.md` (and any design direction in `DESIGN.md` if present), including any required setup steps and the list of files you are allowed to modify. Do not modify files that `AGENTS.md` does not authorize you to change.
