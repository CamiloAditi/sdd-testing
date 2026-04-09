# Design System Specification: The Clinical Architect

## 1. Overview & Creative North Star
In the world of clinical trials, clarity is a matter of life and death. This design system moves away from the "generic dashboard" aesthetic, embracing a Creative North Star we call **"The Clinical Architect."** 

The goal is to provide a UI that feels like a high-end medical journal: authoritative, precise, and breathing with intentional space. We achieve this by rejecting the rigid, "boxed-in" layout of standard Material Design. Instead, we use an editorial approach—leveraging large-scale typography, overlapping surfaces, and tonal depth to guide the researcher’s eye through dense data without causing cognitive fatigue. This is not just a tool; it is a precision instrument.

---

## 2. Colors & Surface Philosophy
The palette is rooted in medical trust, utilizing high-chroma blues and teals tempered by a sophisticated range of "cool" neutrals.

### Color Tokens (Abbreviated)
- **Primary:** `#005dac` (The Anchor)
- **Primary Container:** `#1976d2` (Active Accents)
- **Secondary:** `#006b5f` (Validation & Success)
- **Background:** `#f8fafb` (The Canvas)
- **Surface Container (Lowest to Highest):** `#ffffff` to `#e1e3e4`

### The "No-Line" Rule
To achieve a premium, custom feel, **1px solid borders are strictly prohibited for sectioning.** Boundaries must be defined solely through background color shifts. For example, a sidebar should be `surface_container_low` sitting against a `background` canvas. This creates a "soft-edge" interface that feels modern and integrated rather than fragmented.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. 
- Use **Nesting** to define importance: Place a `surface_container_lowest` (Pure White) card on top of a `surface_container` section to create a natural, "lifted" focal point.
- **The Glass & Gradient Rule:** For primary CTAs and high-level headers, use a subtle linear gradient from `primary` to `primary_container`. This adds a "jewel-like" depth that distinguishes the interface from flat, utility-grade software.

---

## 3. Typography: The Editorial Scale
We pair **Manrope** (for headers) with **Inter** (for data). Manrope provides a modern, geometric authority, while Inter ensures maximum legibility in high-density clinical environments.

- **Display & Headline (Manrope):** Use these for high-level summaries and "Editorial" moments. High contrast in size between `display-lg` and `title-sm` is encouraged to create a clear information hierarchy.
- **Body & Label (Inter):** These are the workhorses. Use `body-md` (0.875rem) for most data entries to maintain high density without sacrificing the "breathable" feel.
- **Visual Hierarchy Tip:** Use `on_surface_variant` (#414752) for secondary labels to create a sophisticated tonal contrast against the primary data points in `on_surface`.

---

## 4. Elevation & Depth
In this system, depth is a function of light and tone, not structure.

- **The Layering Principle:** Avoid shadows for static elements. Instead, stack your surface tokens. An "active" state for a card should move from `surface_container_lowest` to a subtle `surface_bright` shift.
- **Ambient Shadows:** Shadows are reserved for floating elements (modals, dropdowns). They must be ultra-diffused: 
    - *Example:* `box-shadow: 0 12px 32px -4px rgba(25, 28, 29, 0.06);` 
    - Shadow color should be a tinted version of the `on_surface` color, never pure black.
- **Glassmorphism:** Use `backdrop-blur: 12px` with a 70% opacity `surface_container_lowest` for floating navigation bars or overlays. This allows the medical data to "ghost" through the background, maintaining context.
- **Ghost Borders:** If a separator is required for accessibility, use `outline_variant` at **15% opacity**. It should be felt, not seen.

---

## 5. Components

### Buttons
- **Primary:** Gradient from `primary` to `primary_container`. Roundedness: `md` (0.75rem). No border.
- **Secondary:** Surface-based with `on_secondary_container` text.
- **Tertiary:** Text-only with an `Inter` semi-bold weight. Use these for low-priority actions to keep the interface clean.

### Input Fields
- **Styling:** Use "Filled" style without the bottom line. Background should be `surface_container_high`.
- **States:** On focus, transition the background to `surface_container_lowest` and add a 2px `primary` ghost-border (20% opacity).

### Cards & Data Tables
- **Strict Rule:** No divider lines between rows or cards.
- **Separation:** Use a subtle "Zebra" shift. Row A: `surface_container_lowest`; Row B: `surface_container_low`. 
- **Padding:** Maintain a minimum of `1.5rem` internal padding for cards to preserve the "Editorial" breathing room.

### Clinical Status Chips
- **Action Chips:** Use `secondary_container` with `on_secondary_container` text.
- **Shape:** Always `full` (pill shape) to contrast against the `md` (0.75rem) roundedness of the containers.

---

## 6. Do's and Don'ts

### Do:
- **Do** use whitespace as a functional tool to separate patient data clusters.
- **Do** lean into the typography scale; a large `headline-md` can often replace the need for a bold container header.
- **Do** use "Glassmorphism" for temporary overlays (e.g., quick-view patient vitals).

### Don't:
- **Don't** use 100% opaque, high-contrast borders. It creates "visual noise" that distracts from clinical data.
- **Don't** use traditional "Drop Shadows" on cards. Use tonal layering (`surface` color shifts) instead.
- **Don't** crowd the interface. If the data density is high, increase the size of the canvas—never decrease the line height of the `Inter` body text.
- **Don't** use pure black (#000000). Always use `on_surface` (#191c1d) for a softer, more professional reading experience.