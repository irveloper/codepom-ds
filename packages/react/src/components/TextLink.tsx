import React from 'react'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export type TextLinkVariant = 'default' | 'accent' | 'subtle'

export interface TextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** default: underlined foreground · accent: primary color · subtle: secondary text, no rule until hover. */
  variant?: TextLinkVariant
  /** Monospace (for "view all →" style links). */
  mono?: boolean
  /** Opens in a new tab with a safe rel and a ↗ mark. */
  external?: boolean
}

/** An inline or standalone text link. Use Button for actions and primary navigation. */
export const TextLink = React.forwardRef<HTMLAnchorElement, TextLinkProps>(
  ({ variant = 'default', mono = false, external = false, className = '', children, target, rel, ...rest }, ref) => (
    <a
      ref={ref}
      className={cx('pom-link', `pom-link--${variant}`, mono && 'pom-link--mono', className)}
      target={external ? '_blank' : target}
      rel={external ? 'noopener noreferrer' : rel}
      {...rest}
    >
      {children}
      {external && (
        <span className="pom-link__external" aria-hidden="true">
          {' ↗'}
        </span>
      )}
    </a>
  )
)
TextLink.displayName = 'TextLink'
