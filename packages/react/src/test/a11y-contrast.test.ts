/**
 * WCAG 2.2 AA contrast, computed from the token files themselves, for the base theme and every theme.
 *
 * - 1.4.3  text (any size the DS ships): 4.5:1 on every surface it can sit on
 * - 1.4.11 control outlines and focus indicators: 3:1 against the page
 *
 * If this fails after a palette change, adjust the token — don't loosen the test.
 */
import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const src = join(__dirname, '..')
const tokensCss = readFileSync(join(src, '../../tokens/css/tokens.css'), 'utf8')

type Vars = Record<string, string>

/** Custom properties declared in a stylesheet (comments stripped; last declaration wins). */
const declared = (css: string): Vars =>
  Object.fromEntries(
    [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(--pom-[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]),
  )

const resolve = (vars: Vars, name: string, depth = 0): string => {
  const raw = vars[name]
  if (!raw) throw new Error(`${name} is not defined`)
  const ref = raw.match(/^var\((--pom-[\w-]+)(?:,[^)]*)?\)$/)
  if (ref && depth < 10) return resolve(vars, ref[1], depth + 1)
  if (!/^#[0-9a-f]{6}$/i.test(raw)) throw new Error(`${name} = ${raw} is not a resolvable hex color`)
  return raw
}

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const luminance = (hex: string) => {
  const [r, g, b] = rgb(hex).map((v) => {
    const c = v / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
/** color-mix(in srgb, a p%, b) */
const mix = (a: string, b: string, p: number) =>
  `#${rgb(a)
    .map((v, i) => Math.round(v * p + rgb(b)[i] * (1 - p)).toString(16).padStart(2, '0'))
    .join('')}`

const themeDir = join(src, 'themes')
const themes: [string, Vars][] = [
  ['base', declared(tokensCss)],
  ...readdirSync(themeDir)
    .filter((f) => f.endsWith('.css'))
    .map((f): [string, Vars] => [f.replace('.css', ''), { ...declared(tokensCss), ...declared(readFileSync(join(themeDir, f), 'utf8')) }]),
]

describe.each(themes)('%s theme contrast', (_name, vars) => {
  const c = (name: string) => resolve(vars, name)
  // Every surface text can land on, including the tinted selected-option fill (styles.css .pom-option--selected).
  const surfaces: Record<string, string> = {
    background: c('--pom-background'),
    card: c('--pom-card'),
    secondary: c('--pom-secondary'),
    'surface-hover': c('--pom-surface-hover'),
    'option-selected': mix(c('--pom-primary'), c('--pom-background'), 0.06),
  }
  const text = ['--pom-text-primary', '--pom-text-secondary', '--pom-text-tertiary', '--pom-foreground']
  const tones = ['--pom-primary', '--pom-accent', '--pom-success', '--pom-warning', '--pom-error']

  it.each(text.flatMap((fg) => Object.keys(surfaces).map((s) => [fg, s])))('%s on %s ≥ 4.5:1', (fg, s) => {
    expect(contrast(c(fg), surfaces[s])).toBeGreaterThanOrEqual(4.5)
  })

  it.each(tones.flatMap((fg) => ['background', 'card'].map((s) => [fg, s])))('tone %s on %s ≥ 4.5:1', (fg, s) => {
    expect(contrast(c(fg), surfaces[s])).toBeGreaterThanOrEqual(4.5)
  })

  it('text on primary buttons ≥ 4.5:1', () => {
    expect(contrast(c('--pom-text-on-primary'), c('--pom-primary'))).toBeGreaterThanOrEqual(4.5)
  })

  it.each(['background', 'card'])('control outlines (border-strong) on %s ≥ 3:1', (s) => {
    expect(contrast(c('--pom-border-strong'), surfaces[s])).toBeGreaterThanOrEqual(3)
  })

  it.each(['background', 'card'])('focus ring (amber-400) on %s ≥ 3:1', (s) => {
    expect(contrast(c('--pom-amber-400'), surfaces[s])).toBeGreaterThanOrEqual(3)
  })
})
