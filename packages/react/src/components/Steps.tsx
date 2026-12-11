import React from 'react'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

const pad = (n: number) => String(n).padStart(2, '0')

export interface StepsProps {
  children: React.ReactNode
  /** Draw the themed outline around the whole stack. */
  bordered?: boolean
  className?: string
}

/**
 * A vertical stack of numbered rows (`01 │ label + content`), ruled between rows.
 * Use it for multi-part forms and configurators.
 */
export const Steps = ({ children, bordered = false, className }: StepsProps) => (
  <ol className={cx('pom-steps', bordered && 'pom-steps--bordered', className)}>{children}</ol>
)

export interface StepProps {
  /** Shown in the gutter; numbers are zero-padded. Defaults to the row's position. */
  index?: number | string
  /** Monospace caption above the content. */
  label?: React.ReactNode
  /** Render the label as a <label> for this control id. */
  labelFor?: string
  /** id for the label, to point aria-labelledby at it. */
  labelId?: string
  children?: React.ReactNode
  className?: string
}

export const Step = ({ index, label, labelFor, labelId, children, className }: StepProps) => {
  const LabelTag = labelFor ? 'label' : 'span'
  return (
    <li className={cx('pom-step', className)}>
      <span className="pom-step__index" aria-hidden="true">
        {typeof index === 'number' ? pad(index) : index}
      </span>
      <div className="pom-step__body">
        {label && (
          <LabelTag className="pom-step__label" id={labelId} htmlFor={labelFor}>
            {label}
          </LabelTag>
        )}
        {children}
      </div>
    </li>
  )
}

export interface StepTrackProps {
  /** Node labels, usually "01"…"05". */
  steps: React.ReactNode[]
  /** Accessible name. Omit together with `decorative` when cards below already carry the steps. */
  label?: string
  /** Hide from assistive tech (the track only echoes content shown elsewhere). */
  decorative?: boolean
  className?: string
}

/** A horizontal dashed track with numbered nodes — a timeline header for a row of stage cards. */
export const StepTrack = ({ steps, label, decorative = false, className }: StepTrackProps) => (
  <ol className={cx('pom-step-track', className)} aria-label={label} aria-hidden={decorative || undefined}>
    {steps.map((s, i) => (
      <li key={typeof s === 'string' ? s : i} className="pom-step-track__node">
        {s}
      </li>
    ))}
  </ol>
)
