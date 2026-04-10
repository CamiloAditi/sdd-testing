# Design System Specification: The Clinical Editorial

## 1. Overview & Creative North Star
**Creative North Star: The Precision Lab**
The medical and clinical space is often cluttered, cold, or overly utilitarian. This design system breaks the "template" mold by adopting a **High-End Editorial** approach to clinical data. We are not just building a database; we are building a tool of discovery. 

The aesthetic is driven by "The Precision Lab"—a concept that blends the clinical rigor of scientific research with the premium clarity of a high-end publication. We achieve this through:
- **Intentional Asymmetry:** Breaking the 12-column grid with staggered headlines to lead the eye.
- **Tonal Depth:** Replacing harsh lines with sophisticated layering.
- **Micro-interactions:** Subtle, high-inertia transitions that feel deliberate and reliable.

---

## 2. Colors & Surface Philosophy
The palette utilizes Material-style tokens but applies them with an editorial eye. We move away from flat layouts toward a world of "stacked paper" and "frosted glass."

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to section off content. Boundaries must be defined through:
1. **Background Shifts:** Placing a `surface_container_low` section on a `background` page.
2. **Tonal Transitions:** Using different surface tiers to define scope.
3. **White Space:** Utilizing 24px–48px gaps to denote separation.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. 
- **Base Layer:** `surface` (#f8f9fa) – The infinite laboratory floor.
- **Section Layer:** `surface_container_low` (#f3f4f5) – Defines large functional areas.
- **Interactive Layer:** `surface_container_lowest` (#ffffff) – Used for primary cards and data entry modules to provide maximum contrast.
- **Overlay Layer:** `surface_bright` with Glassmorphism – Floating filters or search bars.

### The "Glass & Gradient" Rule
To add "soul" to scientific data:
- **Hero Transitions:** Use a soft linear gradient from `primary` (#00478d) to `primary_container` (#005eb8) for top-level search headers.
- **Glassmorphism:** For floating navigation or "Sticky" headers, use `surface_container_lowest` at 80% opacity with a `20px` backdrop-blur. This keeps the user grounded in the data below.

---

## 3. Typography: The Editorial Voice
We use two distinct sans-serifs to balance technicality with approachable authority.

- **Display & Headlines (Manrope):** A modern, geometric sans chosen for its distinctive character and wide apertures. It feels "Scientific yet Human."
- **Body & Labels (Inter):** The gold standard for data readability. Its tall x-height ensures clinical trial IDs and dosages are legible even at small sizes.

| Level | Token | Font | Size | Intent |
| :--- | :--- | :--- | :--- | :--- |
| **Display** | `display-lg` | Manrope | 3.5rem | High-impact landing stats |
| **Headline** | `headline-md` | Manrope | 1.75rem | Trial titles and section headers |
| **Title** | `title-md` | Inter | 1.125rem | Card headers and modal titles |
| **Body** | `body-md` | Inter | 0.875rem | Descriptions and trial summaries |
| **Label** | `label-sm` | Inter | 0.6875rem | Meta-data (Phase, Status, Date) |

---

## 4. Elevation & Depth: Tonal Layering
Traditional shadows are too "software-generic." We use **Ambient Depth**.

- **The Layering Principle:** Instead of a drop shadow, place a `surface_container_lowest` (#ffffff) card on a `surface_container` (#edeeef) background. The delta in lightness creates a natural lift.
- **Ambient Shadows:** For floating elements (like a "Filter" popover), use:
  - `Box-shadow: 0 12px 40px rgba(25, 28, 29, 0.06);` 
  - Note: The shadow color is a 6% opacity of `on_surface`, creating a "tinted" shadow that feels integrated.
- **The Ghost Border Fallback:** If a border is required for high-contrast accessibility, use `outline_variant` (#c2c6d4) at **15% opacity**. It should be felt, not seen.

---

## 5. Components

### Cards & Lists (Data Representation)
- **Rule:** Forbid divider lines. Use `surface_container_low` for the list background and `surface_container_lowest` for the individual list items (cards).
- **Spacing:** Apply `xl` (0.75rem) roundedness to all trial cards.
- **Editorial Touch:** Trial "Status" should not just be a dot; use a subtle `tertiary_container` pill with `on_tertiary_fixed_variant` text.

### Buttons (Actionable Logic)
- **Primary:** `primary` background with `on_primary` text. No border. Use `md` (0.375rem) corner radius for a "precision tool" feel.
- **Secondary (The Teal Accent):** Use `tertiary` (#005151) for specialized actions like "Save Search" or "Export Data." This distinguishes scientific actions from navigational ones.
- **Tertiary:** Ghost style. No background, `primary` text. Use only for low-priority actions.

### Input Fields (The Search Interface)
- **State:** Use `surface_container_highest` for the input background to make the "entry" area feel tactile.
- **Focus:** Transition the background to `surface_container_lowest` and apply a 2px "Ghost Border" of `primary`. Avoid glowing outer shadows.

### Chips (Filter Logic)
- **Filter Chips:** Use `secondary_container` (#cfe6f2). When active, shift to `primary` (#00478d) with `on_primary` (#ffffff) text. This provides a clear "activated" state for complex search queries.

---

## 6. Do’s and Don’ts

### Do
- **Do** use `primary_fixed_dim` for subtle background highlights behind important data points.
- **Do** use large amounts of `surface` space (40px+) between major clinical categories to reduce cognitive load.
- **Do** leverage Manrope’s bold weight for Trial IDs to make them look like authoritative serial numbers.

### Don't
- **Don’t** use pure black (#000000) for text. Use `on_surface` (#191c1d) to maintain a soft, high-end feel.
- **Don’t** use a border on cards. If a card isn't popping, move the background color one tier lower (e.g., from `low` to `lowest`).
- **Don’t** use "Alert Red" for warnings unless it's a critical error. Use `tertiary` (teal) for "Note" or "Information" to maintain the calming, trustworthy blue/green palette.

---

## 7. Signature Elements
- **The Medical Progress Bar:** Use a `secondary_container` track with a `primary` indicator. Avoid rounded ends on the bar; use flat ends to imply precision and data accuracy.
- **The Clinical Breadcrumb:** Instead of `Home > Search`, use a subtle `label-md` uppercase style with `outline` color to create a breadcrumb that feels like a document header.