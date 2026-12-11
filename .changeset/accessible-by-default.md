---
"@codepom/react": minor
"@codepom/tokens": minor
---

Accessible by default: WCAG 2.2 AA contrast, a readable type floor, visible focus everywhere and a skip link.

**Tokens**
- `--pom-text-tertiary` is now `#7D8FA6` (5.6:1 on the page, at least 4.5:1 on every DS surface). It was 3.9:1 in the base theme and 4.4:1 on cards in blueprint, which failed AA for the small labels that use it. The blueprint override is gone; both themes share the token.
- `--pom-border-strong` is now `#52698A` (3.2:1) so control outlines (checkbox, radio, option indicators, outline buttons, chips, blueprint field underlines) meet WCAG 1.4.11.
- Type floor: `--pom-type-caption-size` 10.5 → 12px, `--pom-type-label-size` 11 → 12px, `--pom-type-small-size` 11.5 → 13px.

**Components**
- New `SkipLink`: hidden until focused, jumps to `#main` (WCAG 2.4.1).
- Inputs, textareas and selects show a solid 2px focus ring (base) or a 2px underline (blueprint). Before, a rule with `outline: none` overrode the global focus style and left only a faint glow.
- Nothing renders text below 11px; 11px is kept for all-caps mono labels (badges, eyebrows, chips, table headers, step markers). Form labels and field errors use the 12px caption size.
- `Field` links its hint or error to the control with `aria-describedby`, keeping any description the control already has, and sets `aria-required` when `required` is set and the control isn't natively required. A screen reader now reads "Required" or "Valid work email required" when the field takes focus, not only when the alert fires. Works with `Input`, `Textarea`, `Select` and single-select `ChipGroup`.
- `Navbar` mobile drawer: focus now moves into the drawer on open. It used to stay on the hamburger, because the drawer was still `visibility: hidden` at that moment. Tab and Shift+Tab cycle inside the open drawer. Drilling into a menu moves focus to Back, and Back returns it to the group, which now reports `aria-expanded`.
- Forced-colors (Windows High Contrast) support: real outlines replace box-shadow focus rings, and selected option cards stay distinguishable.

**Tests that keep it this way**
- `a11y-contrast`: computes every text, tone, control-outline and focus-ring pairing from the token files for each theme.
- `type-floor`: fails on text tokens under 12px or any stylesheet text under 11px outside decorative glyphs.
- `axe`: runs axe-core (WCAG 2.0–2.2 A/AA + best practices) on rendered forms, option cards, steps, navigation and content components.
