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

- Your primary deliverable is `src/screens/WellnessDashboard.jsx`.
- Follow the conventions described in this project's `AGENTS.md` (and any design direction in `DESIGN.md` if present), including any required setup steps and the list of files you are allowed to modify. Do not modify files that `AGENTS.md` does not authorize you to change.
