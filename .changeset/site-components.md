---
"@codepom/react": minor
"@codepom/tokens": minor
---

Components and tokens so a site can be built from the design system alone.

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
