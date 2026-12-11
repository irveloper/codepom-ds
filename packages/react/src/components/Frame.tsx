import React from 'react'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export type FrameVariant = 'plain' | 'browser' | 'phone'

export interface FrameProps {
  /** plain: ruled border · browser: window chrome with an address bar · phone: rounded device bezel. */
  variant?: FrameVariant
  /** Address shown in the browser bar. */
  url?: React.ReactNode
  caption?: React.ReactNode
  /** Raised drop shadow (hero shots). */
  raised?: boolean
  children: React.ReactNode
  className?: string
}

/** Presents a screenshot or embed in a device or browser frame, with an optional caption. */
export const Frame = ({ variant = 'plain', url, caption, raised = false, children, className }: FrameProps) => (
  <figure className={cx('pom-frame', `pom-frame--${variant}`, raised && 'pom-frame--raised', className)}>
    <div className="pom-frame__screen">
      {variant === 'browser' && (
        <div className="pom-frame__bar" aria-hidden="true">
          <span className="pom-frame__dots">
            <i />
            <i />
            <i />
          </span>
          {url && <span className="pom-frame__url">{url}</span>}
        </div>
      )}
      <div className="pom-frame__content">{children}</div>
    </div>
    {caption && <figcaption className="pom-frame__caption">{caption}</figcaption>}
  </figure>
)
