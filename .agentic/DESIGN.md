# DESIGN — UI/UX Rules

> **For agents:** This file defines interface and user experience rules.
> Any visual change must respect these definitions.

---

## Design System

- **System:** High-End Editorial ("The Precision Lab")
- **Creative North Star:** Blends clinical rigor of scientific research with premium clarity of a high-end publication.
- **Rules:** Intentional asymmetry, tonal depth, and micro-interactions.

## Color Palette

| Name      | Hex     | Usage |
|-----------|---------|-------|
| Primary   | #00478d | Top-level headers, active state chips, buttons |
| Primary Container | #005eb8 | Hero transitions (with Primary) |
| Tertiary  | #005151 | Specialized actions (Save, Export), info/notes |
| Secondary Container | #cfe6f2 | Filter chips (inactive), progress bar track |
| Surface   | #f8f9fa | Base layer ("infinite laboratory floor") |
| Surface Container Low | #f3f4f5 | Section layer, large functional areas |
| Surface Container Lowest | #ffffff | Interactive layer, primary cards, data entry |
| Surface Container | #edeeef | Background for tonal layering |
| On Surface| #191c1d | Standard text color (soft black) |
| Outline Variant | #c2c6d4 | Ghost border fallback (15% opacity) |

## Typography

- **Display & Headlines:** Manrope (Scientific yet Human)
- **Body & Labels:** Inter (Data readability)
- **Scale:**
  - Display-lg: 3.5rem (Manrope)
  - Headline-md: 1.75rem (Manrope)
  - Title-md: 1.125rem (Inter)
  - Body-md: 0.875rem (Inter)
  - Label-sm: 0.6875rem (Inter)

## Spacing and Layout

- **Grid:** Editorial layout with intentional asymmetry.
- **Spacing:** Large gaps (24px–48px) to denote separation instead of lines.
- **Border Radius:** `xl` (0.75rem) for cards, `md` (0.375rem) for buttons.

## Accessibility Rules

- **Contrast:** Minimum WCAG 2.2 Level AA.
- **Navigation:** Full keyboard navigability.
- **ARIA:** Appropriate attributes for semantic HTML.

## Interaction Patterns

- **Loading:** Subtle, high-inertia transitions.
- **Glassmorphism:** 80% opacity + 20px backdrop-blur for floating nav.
- **Elevation:** Ambient depth through tonal layering rather than drop shadows.

## Prohibited Patterns

- **No 1px Borders:** Do not use solid borders to section off content.
- **No Pure Black:** Avoid #000000; use `on_surface`.
- **No Divider Lines:** Use background color shifts for list items.
- **No Alert Red:** Use tertiary (teal) for info/notes.
