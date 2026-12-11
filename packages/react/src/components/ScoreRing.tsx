import React from 'react'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export type ScoreRating = 'good' | 'average' | 'poor'
export type ScoreRingSize = 'sm' | 'lg'

/** Lighthouse bands by default: 0–49 poor, 50–89 average, 90–100 good. */
export const scoreRating = (value: number, thresholds: { good: number; average: number } = { good: 90, average: 50 }): ScoreRating =>
  value >= thresholds.good ? 'good' : value >= thresholds.average ? 'average' : 'poor'

export interface ScoreRingProps {
  value: number
  max?: number
  /** sm: 64px (score rows) · lg: 128px (headline score). */
  size?: ScoreRingSize
  /** Caption under the ring; also the accessible name. */
  label?: React.ReactNode
  /** Override the rating; defaults to scoreRating(value). */
  rating?: ScoreRating
  className?: string
}

const GEOMETRY: Record<ScoreRingSize, { box: number; r: number }> = {
  sm: { box: 56, r: 24 },
  lg: { box: 128, r: 54 },
}

/** A circular score gauge colored by rating (success / warning / error). */
export const ScoreRing = ({ value, max = 100, size = 'sm', label, rating, className }: ScoreRingProps) => {
  const { box, r } = GEOMETRY[size]
  const c = box / 2
  const circumference = 2 * Math.PI * r
  const pct = Math.max(0, Math.min(1, value / max))
  const band = rating ?? scoreRating((value / max) * 100)
  const name = typeof label === 'string' ? `${label}: ${value}` : `${value} / ${max}`

  return (
    <div className={cx('pom-score', `pom-score--${size}`, `pom-score--${band}`, className)}>
      <span className="pom-score__ring" role="img" aria-label={name}>
        <svg viewBox={`0 0 ${box} ${box}`} aria-hidden="true">
          <circle className="pom-score__track" cx={c} cy={c} r={r} />
          <circle
            className="pom-score__arc"
            cx={c}
            cy={c}
            r={r}
            strokeDasharray={`${(circumference * pct).toFixed(2)} ${circumference.toFixed(2)}`}
            transform={`rotate(-90 ${c} ${c})`}
          />
        </svg>
        <span className="pom-score__value" aria-hidden="true">
          {value}
        </span>
      </span>
      {label && <span className="pom-score__label">{label}</span>}
    </div>
  )
}

export interface ScoreShapeProps {
  rating: ScoreRating
  className?: string
}

/** The rating's shape (poor ▲ · average ■ · good ●), so ratings don't rely on color alone. */
export const ScoreShape = ({ rating, className }: ScoreShapeProps) => (
  <span aria-hidden="true" className={cx('pom-score-shape', `pom-score-shape--${rating}`, className)} />
)

export interface ScoreLegendProps {
  labels?: Partial<Record<ScoreRating, React.ReactNode>>
  className?: string
}

/** Key for the rating bands. */
export const ScoreLegend = ({ labels = {}, className }: ScoreLegendProps) => (
  <ul className={cx('pom-score-legend', className)}>
    {(['poor', 'average', 'good'] as const).map((rating) => (
      <li key={rating} className={cx('pom-score-legend__item', `pom-score--${rating}`)}>
        <ScoreShape rating={rating} />
        {labels[rating] ?? { poor: '0–49', average: '50–89', good: '90–100' }[rating]}
      </li>
    ))}
  </ul>
)
