import React from 'react'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export type PlaceholderSize = 'sm' | 'md' | 'lg' | 'xl'

export interface PlaceholderProps {
  /** Large monospace mark in the middle (a project initial, "{}", …). */
  glyph?: React.ReactNode
  size?: PlaceholderSize
  /** CSS aspect-ratio, e.g. "16 / 10". Omit to fill the parent. */
  aspectRatio?: string
  children?: React.ReactNode
  className?: string
}

/** Stand-in for missing media: the brand watermark texture with an optional glyph. */
export const Placeholder = ({ glyph, size = 'md', aspectRatio, children, className }: PlaceholderProps) => (
  <div
    className={cx('pom-placeholder', `pom-placeholder--${size}`, className)}
    style={aspectRatio ? { aspectRatio } : undefined}
  >
    {glyph !== undefined && (
      <span className="pom-placeholder__glyph" aria-hidden="true">
        {glyph}
      </span>
    )}
    {children}
  </div>
)
