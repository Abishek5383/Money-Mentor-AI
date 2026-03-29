# Design System Specification: The Luminous Ledger

## 1. Overview & Creative North Star
**Creative North Star: "The Neon Observatory"**

This design system is built to transform the complexity of Indian retail investing into a high-fidelity, cinematic experience. We are moving away from the "standard dashboard" aesthetic toward an editorial, immersive environment. The "Neon Observatory" represents a vantage point of absolute clarity—where deep, nocturnal surfaces meet precision-engineered light.

To break the "template" look, we utilize **intentional asymmetry**. Large-scale typography (Display-LG) should overlap glass containers, and data visualizations should bleed to the edges of their parents. We treat the UI not as a flat screen, but as a series of optical lenses layered over a digital void.

---

## 2. Colors
Our palette is anchored in the "Deep Space" of the Indian financial market, punctuated by "Electric Prosperity" accents.

### Core Palette
*   **Surface-Lowest (Background):** `#080B12` — The void. Use for the base canvas.
*   **Surface-Container:** `#0F1520` — The primary "glass" base.
*   **Primary Accent:** `#00FF88` (Electric Green) — Use for growth, action, and success.
*   **Tertiary/Warning:** `#FFB800` — Use for market alerts and neutral-to-cautious trends.
*   **Error/Danger:** `#FF4D6D` — High-visibility warning for portfolio drops or critical errors.

### The "No-Line" Rule
**Explicit Instruction:** Prohibition of 1px solid `#FFFFFF` or high-contrast borders for sectioning. 
Boundaries must be defined solely through background shifts. For example, a `surface-container-low` list item sitting on a `surface` background creates a natural boundary through value difference. 

### The "Glass & Gradient" Rule
To achieve a premium, custom feel, use **Glassmorphism** for all floating cards. 
*   **Base:** `rgba(15, 21, 32, 0.7)`
*   **Blur:** `backdrop-filter: blur(12px);`
*   **The Signature Glow:** Apply a subtle linear gradient to main CTAs (Primary to Primary-Fixed) to provide "visual soul." A flat hex code is a utility; a gradient is an emotion.

---

## 3. Typography
We use a dual-font strategy to balance human-centric trust with machine-precision data.

*   **Plus Jakarta Sans (The Voice):** Used for all UI copy, headers, and labels. It is modern, geometric, and highly legible, conveying a "Tech-First" Indian identity.
*   **DM Mono (The Value):** Used exclusively for numbers, stock tickers, and percentage changes. The monospaced nature evokes a Bloomberg-terminal precision, signaling to the investor that "The numbers are absolute."

### Typographic Hierarchy
*   **Display LG (3.5rem):** Reserved for hero portfolio totals or high-impact marketing statements.
*   **Headline MD (1.75rem):** Used for section titles (e.g., "Market Insights").
*   **Title SM (1rem):** Used for card titles.
*   **Label MD (0.75rem):** Used for metadata, uppercase with 0.05em tracking for a "pro" look.

---

## 4. Elevation & Depth
In this system, depth is a product of light and layering, not shadows.

### The Layering Principle (Tonal Nesting)
Instead of drop shadows, we stack surfaces. 
*   **Level 0:** `surface-container-lowest` (#0B0E15) - The bottom-most tray.
*   **Level 1:** `surface-container-low` (#181B23) - The primary content area.
*   **Level 2:** `surface-container-highest` (#32353D) - High-priority pop-overs.

### Ambient Shadows & "Ghost Borders"
When an element must float (e.g., a Modal), use a **Tinted Ambient Shadow**: 
*   `box-shadow: 0 20px 40px rgba(0, 255, 136, 0.04);`
*   **Ghost Border:** If a container needs more definition, use a `0.5px` border with `rgba(0, 255, 136, 0.08)`. Never use 100% opaque borders.

---

## 5. Components

### Primary Buttons
*   **Specs:** `background: #00FF88; color: #080B12; font-weight: 700; border-radius: 999px;`
*   **The Hover:** On hover, the button should emit an `8px` outer glow (spread) of its own color.

### Glass Cards
*   **Specs:** `border-radius: 16px; backdrop-filter: blur(12px); border: 1px solid rgba(0, 255, 136, 0.08);`
*   **Interaction:** On hover, increase the border opacity to `0.2` and add a subtle inner `00FF88` shadow.

### Input Fields
*   **Specs:** Transparent background with a `surface-container-highest` bottom-border only. 
*   **Focus State:** The bottom border transitions to `Primary Electric Green` with a subtle glow bleed.

### Lists & Tables
*   **Constraint:** Forbid the use of divider lines. 
*   **Execution:** Separate rows using `8px` of vertical whitespace (Spacing 2) or by alternating subtle background shifts (`surface-container-low` vs `surface-container-lowest`).

### Financial Sparklines
*   Custom component for this app. Use a `1.5px` stroke width. The "Area" under the sparkline should be a gradient from `rgba(0, 255, 136, 0.15)` to `transparent`.

---

## 6. Do’s and Don’ts

### Do:
*   **Do** use `DM Mono` for every single numerical value. Consistency creates the "Expert" feel.
*   **Do** use asymmetrical layouts (e.g., a 60/40 grid split) to create an editorial, high-end look.
*   **Do** leverage "Negative Space" as a luxury feature. Let the data breathe.

### Don’t:
*   **Don’t** use pure white (`#FFFFFF`) for text. Always use `Text-Primary (#F0F4FF)` to reduce eye strain in dark mode.
*   **Don’t** use standard Material Design elevations. We are building an "Observatory," not a flat paper app.
*   **Don’t** use "Success Green" from other libraries. Use only the `Electric Green (#00FF88)` provided. Any other green will break the "high-tech" immersion.
