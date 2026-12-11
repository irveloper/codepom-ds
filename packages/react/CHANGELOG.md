# @codepom/react

## 2.5.0

### Minor Changes

- 6c8d74a: Accessible by default: WCAG 2.2 AA contrast, a readable type floor, visible focus everywhere and a skip link.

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

## 2.4.0

### Minor Changes

- ea8d3bc: Components and tokens so a site can be built from the design system alone.

  **@codepom/tokens**

  - The Tailwind preset's semantic colors now read the live CSS variables (with the old value as fallback), so themes reach `bg-card`, `border-border`, `text-primary` and friends without site overrides.
  - New Tailwind colors: `fg` / `fg-secondary` / `fg-tertiary` / `fg-on-primary` (the `--pom-text-*` scale), `primary-hover`, `primary-tint`, `accent-tint`, `secondary`, `surface` / `surface-hover`, `border-strong`, and the `code-*` group.
  - `@codepom/tokens/js` ships type declarations and exports a `code` group.
  - New tokens: `--pom-code-*` (terminal and code surfaces), `--pom-container-max` / `--pom-container-narrow` / `--pom-container-padding`, `--pom-z-overlay`; Tailwind `max-w-container`, `max-w-narrow` and `z-{sticky,overlay,drawer,modal,toast}`.

  **@codepom/react**

  - Layout: `Container`, `Section` (themed dividers, raised tone, crosshair corners), `SectionHeader`, `SectionBody`, `Crosshair`.
  - Forms: `OptionCard` / `OptionCardGroup` (selectable radio/checkbox cards on native inputs, including rich content such as pricing plans), `Steps` / `Step` (numbered form rows), `StepTrack`; `Field` gains an `aside` slot (e.g. a character counter) and accepts a node as `label`.
  - Content: `Stat`, `DataList` (grid or ruled rows), `List` (square/check/plus/dash markers), `Blockquote`, `StatusDot`, `TextLink` (also `as="button"` for in-page actions), `Placeholder` (brand watermark with a glyph).
  - Display: `Terminal` / `TerminalLine` / `TerminalCursor`, `Frame` (browser, phone or plain), `ScoreRing` / `ScoreShape` / `ScoreLegend` / `scoreRating`.
  - `Text` and `Heading` accept `success`, `warning` and `error` tones.
  - `Card` forwards its ref and accepts element-specific attributes (e.g. `href` with `as="a"`).

## 2.3.0

### Minor Changes

- e632187: Add one type scale for every page, modelled on codepom.io's MVP Build page.

  - **@codepom/tokens:** `--pom-type-{page,title,item,stat,lead,body,small,label,caption,mono}-*` tokens (size, leading, tracking, weight), and matching Tailwind `text-{role}` font sizes in the preset (`text-page`, `text-caption`, …).
  - **@codepom/react:** `Heading` (`level` 1–6; role defaults by level: page / title / item; `size` and `tone` override), `Text` (`lead`, `body`, `small`, `caption`, `mono`, `stat`) and `Eyebrow` (monospace uppercase kicker, `md` / `sm`). Tones: default, secondary, tertiary, accent, inherit. Also available as `.pom-text--{role}` classes.

## 2.2.0

### Minor Changes

- 2b033e4: Add `Accordion`, `Chip` / `ChipGroup` and `Carousel`; `Card` passes through HTML attributes.

  - **`Accordion`** — accessible disclosure list (`button` + `region`, heading level configurable), one-at-a-time or `multiple`, controlled or uncontrolled, `numbered` titles, `chevron` or rotating `plus` icon, Arrow/Home/End focus movement, `onToggle(id, open, index)` for analytics. Height animates in CSS (no measuring) and closed panels are hidden from assistive tech.
  - **`Chip`** — compact toggle button (`aria-pressed`). **`ChipGroup`** — single-select is a radio group (one tab stop, arrow keys move the choice, disabled options skipped); `multiple` is a group of toggle buttons; `invalid` marks a missing required choice.
  - **`Carousel`** — scroll-snap track with prev/next, dots, arrow-key navigation and labelled slides. With `controls="auto"` (default) the controls only render while slides overflow. Size slides and spacing with `--pom-carousel-slide-size`, `--pom-carousel-gap`, `--pom-carousel-controls-inset` and `--pom-carousel-control-offset`.
  - **`Card`** now forwards standard HTML attributes (`style`, `id`, `data-*`, …); `style` was previously dropped silently.
  - Blueprint theme covers all three (larger accordion titles, square mono chips).

## 2.1.0

### Minor Changes

- 0516552: Fix component styling and add what codepom.io needs to drop its local overrides.

  **@codepom/react**

  - **Fix:** `styles.css` now styles every class the components emit. Components had moved to BEM names (`pom-btn--primary`, `pom-card__header`, …) but the stylesheet still used the old single-dash names, so most components rendered unstyled. A contract test now fails the build if a component emits a class the stylesheet doesn't define.
  - **Fix:** `Checkbox`, `Radio` and `Toggle` no longer depend on Tailwind utility classes being generated by the consumer; they use `pom-` classes. `Toggle` now exposes `role="switch"`.
  - **New:** `themes/blueprint.css` — opt-in sharp/dashed/monospace theme, enabled with `data-pom-theme="blueprint"` on any ancestor.
  - **New:** `Button` renders an `<a>` when given `href` (disabled links are `aria-disabled` and unfocusable), adds an `outline` variant, and marks icon side with `pom-btn__icon--left|right`.
  - **New:** `Navbar` supports `menus` (desktop mega panels with an optional feature card), a mobile drawer with drill-down screens, focus management, Escape/outside-click handling, i18n `labels`, `mobileLogo`/`mobileFooter`, `getLinkProps` for analytics attributes, and `onMenuOpen(menu, source, via)`/`onMobileOpenChange` callbacks (`via` is `hover` or `click`, so analytics can ignore hover-opens). A panel opened by hover is no longer closed by the click that follows.
  - Storybook now loads the real stylesheets and has a theme switcher.

  **@codepom/tokens**

  - **Fix:** the Tailwind preset is now a real ES module (`export default`); importing it from an ESM config failed before.
  - Preset `borderRadius` and `boxShadow` read the CSS variables, so themes reach Tailwind utilities.
  - New tokens: `--pom-border-strong`, `--pom-surface-hover`, `--pom-primary-hover`, `--pom-primary-tint`, `--pom-accent-tint`, z-index layers, and theme knobs `--pom-border-style`, `--pom-font-label`, `--pom-label-transform`, `--pom-label-tracking`.

## 2.0.0

### Major Changes

- 39e16ac:

## 1.0.0

### Major Changes

- b226056:

## 0.2.0

### Minor Changes

- f9f60ac: Initial public release of the CodePom design system.

  `@codepom/react` — 25 React components (Button, Badge, Alert, Card, Avatar, Input, Textarea, Select, Modal, Toast, Tabs, Tooltip, Breadcrumb, Pagination, Table, Skeleton, Navbar, Sidebar, Popover, Checkbox, Radio, Toggle, Icon, Pattern, BrandPrinciples) with full TypeScript types, ESM + CJS builds.

  `@codepom/tokens` — Design tokens as CSS custom properties, JS constants, and a Tailwind v4 preset covering color, typography, spacing, elevation, motion, and border radius.
