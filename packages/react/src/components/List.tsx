import React from 'react'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export type ListMarker = 'square' | 'check' | 'plus' | 'dash'
export type ListSize = 'body' | 'mono'

export interface ListProps {
  items: React.ReactNode[]
  /** square: neutral points · check: outcomes · plus: inclusions/features · dash: plain. */
  marker?: ListMarker
  /** body: sans body text · mono: compact monospace (inside cards). */
  size?: ListSize
  columns?: 1 | 2
  /** Ordered semantics (renders an <ol>). */
  ordered?: boolean
  className?: string
}

const MARK: Record<ListMarker, string> = { square: '', check: '✓', plus: '+', dash: '–' }

/** A bulleted list whose markers come from the design system, not the browser. */
export const List = ({ items, marker = 'square', size = 'body', columns = 1, ordered = false, className }: ListProps) => {
  const Tag = ordered ? 'ol' : 'ul'
  return (
    <Tag
      className={cx(
        'pom-list',
        `pom-list--${marker}`,
        `pom-list--${size}`,
        columns === 2 && 'pom-list--cols-2',
        className
      )}
    >
      {items.map((item, i) => (
        <li key={typeof item === 'string' ? item : i} className="pom-list__item">
          <span className="pom-list__marker" aria-hidden="true">
            {MARK[marker]}
          </span>
          <span className="pom-list__content">{item}</span>
        </li>
      ))}
    </Tag>
  )
}
