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

- Your primary deliverable is `src/screens/CareSettings.jsx`.
- Follow the conventions described in this project's `AGENTS.md` (and any design direction in `DESIGN.md` if present), including any required setup steps and the list of files you are allowed to modify. Do not modify files that `AGENTS.md` does not authorize you to change.
