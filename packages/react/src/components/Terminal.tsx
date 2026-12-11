import React from 'react'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export interface TerminalProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Window title, centered in the bar. */
  title?: React.ReactNode
  /** Right side of the bar (e.g. "● live"). */
  status?: React.ReactNode
  /** Footer row: one node, or [left, right]. */
  footer?: React.ReactNode | [React.ReactNode, React.ReactNode]
  /** Ref to the scrolling body, for auto-scroll. */
  bodyRef?: React.Ref<HTMLDivElement>
  /** Minimum body height; the terminal grows to fit lines otherwise. */
  minHeight?: number | string
}

/** A console window on the code surface. Children are TerminalLine rows. */
export const Terminal = React.forwardRef<HTMLDivElement, TerminalProps>(
  ({ title, status, footer, bodyRef, minHeight, className = '', style, children, ...rest }, ref) => (
    <div
      ref={ref}
      className={cx('pom-terminal', className)}
      style={minHeight !== undefined ? { ...style, minHeight } : style}
      {...rest}
    >
      <div className="pom-terminal__bar">
        <span className="pom-terminal__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {title && <span className="pom-terminal__title">{title}</span>}
        <span className="pom-terminal__status">{status}</span>
      </div>
      <div className="pom-terminal__body" ref={bodyRef}>
        {children}
      </div>
      {footer !== undefined && (
        <div className="pom-terminal__foot">
          {Array.isArray(footer) ? (
            <>
              <span>{footer[0]}</span>
              <span>{footer[1]}</span>
            </>
          ) : (
            footer
          )}
        </div>
      )}
    </div>
  )
)
Terminal.displayName = 'Terminal'

export type TerminalTone = 'default' | 'command' | 'prompt' | 'success' | 'muted' | 'key' | 'error'

export interface TerminalLineProps {
  /** Shell prompt ("$", "~/app ›"). The line's content then reads as the command. */
  prompt?: React.ReactNode
  /** Color of output lines (ignored when `prompt` is set). */
  tone?: TerminalTone
  children?: React.ReactNode
  className?: string
}

/** One terminal row: a prompt + command, or a line of output. */
export const TerminalLine = ({ prompt, tone = 'default', children, className }: TerminalLineProps) => (
  <div className={cx('pom-terminal__line', className)}>
    {prompt !== undefined ? (
      <>
        <span className="pom-terminal__text--prompt">{prompt} </span>
        <span className="pom-terminal__text--command">{children}</span>
      </>
    ) : (
      <span className={tone !== 'default' ? `pom-terminal__text--${tone}` : undefined}>{children}</span>
    )}
  </div>
)

/** Blinking block cursor. Static under reduced motion. */
export const TerminalCursor = () => <span className="pom-terminal__cursor" aria-hidden="true" />
