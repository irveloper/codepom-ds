import React from 'react'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export type TextLinkVariant = 'default' | 'accent' | 'subtle'

interface TextLinkBaseProps {
  /** default: underlined foreground · accent: primary color · subtle: secondary text, no rule until hover. */
  variant?: TextLinkVariant
  /** Monospace (for "view all →" style links). */
  mono?: boolean
}

export interface TextLinkAnchorProps extends TextLinkBaseProps, React.AnchorHTMLAttributes<HTMLAnchorElement> {
  as?: 'a'
  /** Opens in a new tab with a safe rel and a ↗ mark. */
  external?: boolean
}

/** A link-styled button, for in-page actions that sit among links (e.g. "Cookie preferences"). */
export interface TextLinkButtonProps extends TextLinkBaseProps, React.ButtonHTMLAttributes<HTMLButtonElement> {
  as: 'button'
}

export type TextLinkProps = TextLinkAnchorProps | TextLinkButtonProps

/** An inline or standalone text link. Use Button for primary actions and calls to action. */
export const TextLink = React.forwardRef<HTMLAnchorElement | HTMLButtonElement, TextLinkProps>((props, ref) => {
  if (props.as === 'button') {
    const { as: _as, variant = 'default', mono = false, className = '', type = 'button', children, ...rest } = props
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        className={cx('pom-link', `pom-link--${variant}`, mono && 'pom-link--mono', className)}
        {...rest}
      >
        {children}
      </button>
    )
  }
  const { as: _as, variant = 'default', mono = false, external = false, className = '', children, target, rel, ...rest } = props
  return (
    <a
      ref={ref as React.Ref<HTMLAnchorElement>}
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
})
TextLink.displayName = 'TextLink'
