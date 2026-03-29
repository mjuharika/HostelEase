# Design System: The Institutional Concierge

## 1. Overview & Creative North Star
This design system moves away from the "utility-first" look of typical management software and instead adopts the **"The Institutional Concierge"** as its Creative North Star. For a Hostel Complaint Management System, the interface must feel like an authoritative yet empathetic mediator. 

We break the "template" look by utilizing **Sophisticated Softness**. Instead of rigid grids and harsh borders, we use intentional asymmetry, generous white space, and tonal layering. The goal is to transform a stressful "complaint" process into a calm, resolved "dialogue." The experience should feel like high-end editorial stationery—crisp, premium, and structured through depth rather than lines.

---

## 2. Colors & Surface Architecture
The palette is a curated selection of "Atmospheric Neutrals" and "Organic Accents."

*   **Primary (`#30609d`)**: Used for authoritative actions and navigational anchors.
*   **Secondary (`#136d41`)**: Represents resolution and "Live" status updates.
*   **Surface Hierarchy (The "No-Line" Rule)**: 
    *   **Prohibition:** 1px solid borders for sectioning are strictly forbidden. 
    *   **The Tonal Shift:** Define boundaries through background shifts. A `surface-container-low` (`#f0f4f7`) side panel should sit directly against a `surface` (`#f7f9fb`) main content area.
    *   **Nesting:** Treat the UI as stacked sheets of fine paper. A card (`surface-container-lowest` / `#ffffff`) should be nested within a section (`surface-container` / `#eaeff2`) to create a soft, natural lift.
*   **The Glass & Gradient Rule**: 
    *   Floating navigation or modal overlays must use **Glassmorphism**. Apply `surface` with 80% opacity and a `20px` backdrop-blur.
    *   **Signature CTAs:** Main action buttons (e.g., "Submit Complaint") should use a subtle linear gradient from `primary` (`#30609d`) to `primary_dim` (`#215490`) at a 145-degree angle to provide a "tactile" weight that flat colors lack.

---

## 3. Typography: Editorial Authority
We utilize a pairing of **Manrope** (Display/Headline) for a modern, architectural feel and **Inter** (Body/Label) for unparalleled legibility.

*   **Display & Headlines (Manrope)**: These are the "Wayfinders." Use `display-md` (2.75rem) for dashboard greetings and `headline-sm` (1.5rem) for card titles. The tight kerning of Manrope suggests precision and trust.
*   **Body & Labels (Inter)**: Use `body-lg` (1rem) for complaint descriptions to ensure readability for all users. `label-md` (0.75rem) should be used for metadata (timestamps, room numbers) in `on_surface_variant` (`#596064`).
*   **Hierarchy Note**: High-contrast scale is key. A `display-lg` headline should often be paired with a much smaller `label-md` sub-header to create an editorial, "premium-magazine" layout.

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows often feel "dirty." In this system, we use **Ambient Light** and **Material Stacking**.

*   **The Layering Principle**: Instead of shadows, use the color tokens.
    *   Level 0: `background` (`#f7f9fb`)
    *   Level 1: `surface-container-low` (`#f0f4f7`)
    *   Level 2: `surface-container-highest` (`#dce4e8`)
*   **Ambient Shadows**: Use only for high-level floating elements (Modals, Dropdowns).
    *   `Shadow: 0px 12px 32px rgba(44, 52, 55, 0.06);` (Using a tinted version of `on_surface`).
*   **The Ghost Border**: For accessibility in input fields, use `outline_variant` at **15% opacity**. This provides a hint of structure without breaking the soft aesthetic.

---

## 5. Components

### Buttons
*   **Primary**: Gradient fill (`primary` to `primary_dim`), `md` (0.75rem) rounded corners, white text.
*   **Tertiary**: No background. Use `primary` text. Upon hover, transition to a `surface-container-high` background.

### Cards (The "Complaint Tile")
*   **Constraint**: No dividers. Use `spacing-6` (1.5rem) to separate the title from the body.
*   **Status Indicators**: Use "Organic Chips"—`secondary_container` with `on_secondary_container` text for "Resolved," and `error_container` with `on_error_container` for "Urgent."

### Input Fields
*   **Styling**: Use `surface-container-lowest` as the fill.
*   **State**: On focus, the "Ghost Border" increases to 40% opacity of `primary`.
*   **Corner**: `sm` (0.25rem) for a more technical, precise feel compared to the softer buttons.

### The "Resolution Timeline"
*   A custom component for tracking complaint history. Do not use a vertical line. Use a sequence of `surface-container-high` blocks with staggered `spacing-2` gaps to indicate the passage of time and progress.

---

## 6. Do’s and Don’ts

### Do
*   **DO** use whitespace as a structural element. If an interface feels cluttered, increase the spacing from `spacing-4` to `spacing-8` before adding a line.
*   **DO** use `tertiary` (`#576342`) for informational "Notes" or "Staff Comments" to distinguish them from user content.
*   **DO** align text-heavy content to a strict baseline grid to maintain the editorial feel.

### Don’t
*   **DON'T** use 100% black (`#000000`) for text. Always use `on_surface` (`#2c3437`) to maintain the "soft" institutional aesthetic.
*   **DON'T** use the `DEFAULT` shadow on every card. Reserve shadows for elements that physically move or float over the interface.
*   **DON'T** use "Warning Yellow." Use the sophisticated `tertiary` or `error_container` tones to signal priority without inducing panic.