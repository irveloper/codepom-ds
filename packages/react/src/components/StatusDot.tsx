import React from 'react'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export type StatusTone = 'success' | 'warning' | 'error' | 'info' | 'primary' | 'neutral'

export interface StatusDotProps {
  tone?: StatusTone
  /** Slow breathing animation for "live" states. Off under reduced motion. */
  pulse?: boolean
  /** Monospace caption next to the dot. Without it the dot is decorative. */
  label?: React.ReactNode
  className?: string
}

/** A haloed status light, optionally with a caption ("● accepting · q3"). */
export const StatusDot = ({ tone = 'success', pulse = false, label, className }: StatusDotProps) => {
  const dot = (
    <span
      aria-hidden="true"
      className={cx('pom-status__dot', `pom-status__dot--${tone}`, pulse && 'pom-status__dot--pulse', !label && className)}
    />
  )
  if (!label) return dot
  return (
    <span className={cx('pom-status', className)}>
      {dot}
      {label}
    </span>
  )
}
