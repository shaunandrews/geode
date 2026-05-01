# Geode — Design Direction

> Uncover your rock's inner wellness.

## What Geode is

A wellness platform for pet rocks. The product takes itself seriously even though the subject is absurd — that earnestness is the point. Geode should feel like a real, considered software product its (imaginary) users would trust to look after their (real) rocks.

## Visual tone (shadcn idiom)

- **Modern, neutral, restrained.** shadcn's default aesthetic is clean and quiet — generous whitespace, near-black foreground on near-white background, subtle borders, tight typography. Lean into that. Geode should feel like it belongs alongside Linear, Vercel, Resend.
- **Confident hierarchy.** One primary action per surface, clearly distinguished from secondary actions via the `Button` variants (`default`, `secondary`, `outline`, `ghost`, `destructive`).
- **Honest empty space.** Don't fill the viewport just because it's there. Comfortable padding inside cards; generous gap between sections.
- **Earnest, not winking.** Even though the product is silly, the UI is not. No emoji decoration, no playful illustrations, no "fun" capitalization. Treat rocks like clients.

## Color & theme

- Always use **semantic Tailwind tokens** that shadcn defines (`bg-background`, `bg-card`, `bg-muted`, `text-foreground`, `text-muted-foreground`, `bg-primary`, `text-primary-foreground`, `bg-destructive`, `text-destructive`, `border`, `ring`). Never raw hex values, never raw RGB.
- Surface hierarchy: page = `bg-background`, cards/sections = `bg-card`, subtle backgrounds = `bg-muted`.
- Status pills (`Thriving`, `Needs Attention`, `Vet Required`) should use the `Badge` component with appropriate `variant`s. shadcn's `Badge` ships `default`, `secondary`, `destructive`, and `outline` variants. Map: Thriving → `secondary` (or a custom green-tinted variant if you add one); Needs Attention → `outline` with amber accent; Vet Required → `destructive`. If you want crisp green/amber/red mapping that the default variants don't give you, compose with Tailwind classes (e.g. `bg-green-100 text-green-900 border-green-200`).
- Destructive actions use `<Button variant="destructive">`.

## Typography

- shadcn uses Geist Variable as the default sans (already imported via `@import "@fontsource-variable/geist"` in `src/index.css`). Use Tailwind's typography scale; do not set raw font sizes.
- Page titles: `text-3xl font-semibold tracking-tight`.
- Section titles: `text-xl font-semibold` or `text-lg font-medium`.
- Body: default size with `text-foreground`; secondary text with `text-muted-foreground`.
- Numerics in stat cards (e.g. `8.4 / 10`) should be visually prominent — `text-4xl font-semibold` or larger, against a `text-muted-foreground` label.

## Spacing & layout

- Use Tailwind's spacing scale (`p-4`, `gap-6`, `space-y-8`, `mx-auto`). No arbitrary `[37px]` values. Round to the scale.
- Generous whitespace between sections: `space-y-8` or `space-y-10` between top-level groups.
- Constrain content width on wide screens with `max-w-5xl mx-auto px-6` or similar — don't stretch tables and forms full-bleed.
- Forms: labels above inputs (use `<Label>` + `<Input>` pattern from shadcn), one form section per `<Card>`, save action in a consistent position (typically bottom-right of the form).
- Stat cards: equal width in a row via `grid grid-cols-3 gap-4`, identical internal padding.
- Tables: use the `<Table>` family (`TableHeader`, `TableRow`, `TableHead`, `TableCell`, `TableBody`). Comfortable row height, subtle borders.

## Components

When shadcn provides a component, use it. The components pre-added in this project are: `Button`, `Card` (with `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`), `Input`, `Label`, `Select` (with `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`), `Switch`, `Checkbox`, `Table` family, `Separator`, `Badge`.

If you need something else (`Dialog`, `Tooltip`, `Tabs`, `DropdownMenu`, `Slider`, `Alert`, `Accordion`, `RadioGroup`, `Popover`, etc.), add it with `npx shadcn@latest add <name>`. The shadcn registry has nearly all common UI primitives.

For small custom pieces like a sparkline chart, build it inline with SVG and use Tailwind tokens (e.g. `fill-primary`, `stroke-border`) — never raw hex colors.

## What success looks like

When Shaun screenshots a Geode screen and drops it next to a Linear or Vercel admin panel, the visual language should feel related — same family, same restraint, same modern-quiet aesthetic. Not pixel-identical, but visibly the same design system idiom.

When dropped next to the WPDS or no-DS versions of the same screens, the differences should be unmistakable.
