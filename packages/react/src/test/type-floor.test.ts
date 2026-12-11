/**
 * Readable type floor (aligned with the Material 3 scale: body small 12, label small 11).
 *
 * - Text tokens for captions, labels and small copy are at least 12px.
 * - No rule in the stylesheets sets text below 11px; 11px is reserved for all-caps mono labels,
 *   whose cap height reads like ~13px mixed case.
 * - The only exceptions are decorative glyphs inside fixed-size marks, listed below.
 */
import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const src = join(__dirname, '..')
const strip = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '')
const tokensCss = strip(readFileSync(join(src, '../../tokens/css/tokens.css'), 'utf8'))

/** Glyphs that are aria-hidden or duplicated by an accessible name, inside marks of a fixed size. */
const DECORATIVE = ['.pom-option__indicator', '.pom-avatar--xs']

const sheets = [
  'styles.css',
  ...readdirSync(join(src, 'themes'))
    .filter((f) => f.endsWith('.css'))
    .map((f) => `themes/${f}`),
]

describe('type floor', () => {
  it.each(['caption', 'label', 'small'])('--pom-type-%s-size is at least 12px', (name) => {
    const m = tokensCss.match(new RegExp(`--pom-type-${name}-size:\\s*([\\d.]+)px`))
    expect(m, `--pom-type-${name}-size not found`).not.toBeNull()
    expect(Number(m?.[1])).toBeGreaterThanOrEqual(12)
  })

  it.each(sheets)('%s sets no text below 11px outside decorative glyphs', (sheet) => {
    const css = strip(readFileSync(join(src, sheet), 'utf8'))
    const tooSmall: string[] = []
    for (const rule of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const selector = rule[1].trim()
      for (const size of rule[2].matchAll(/font-size:\s*([\d.]+)px/g)) {
        if (Number(size[1]) < 11 && !DECORATIVE.some((d) => selector.includes(d))) {
          tooSmall.push(`${selector.replace(/\s+/g, ' ').slice(0, 80)} → ${size[1]}px`)
        }
      }
    }
    expect(tooSmall).toEqual([])
  })
})
