import React from 'react'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export type StatSize = 'sm' | 'md' | 'lg'
export type StatTone = 'default' | 'accent'

export interface StatProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  value: React.ReactNode
  /** Small trailing unit ("wk", "%", "k"). */
  unit?: React.ReactNode
  label: React.ReactNode
  /** sm: item type (cards) · md: stat type (bands, totals) · lg: hero display, fluid. */
  size?: StatSize
  tone?: StatTone
  align?: 'start' | 'center'
}

/** A number with a monospace caption under it. */
export const Stat = React.forwardRef<HTMLDivElement, StatProps>(
  ({ value, unit, label, size = 'md', tone = 'default', align = 'start', className = '', ...rest }, ref) => (
    <div
      ref={ref}
      className={cx(
        'pom-stat',
        `pom-stat--${size}`,
        tone === 'accent' && 'pom-stat--accent',
        align === 'center' && 'pom-stat--center',
        className
      )}
      {...rest}
    >
      <div className="pom-stat__value">
        {value}
        {unit && <span className="pom-stat__unit">{unit}</span>}
      </div>
      <div className="pom-stat__label">{label}</div>
    </div>
  )
)
Stat.displayName = 'Stat'
