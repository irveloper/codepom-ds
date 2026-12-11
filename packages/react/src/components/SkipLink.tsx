import React from 'react'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export interface SkipLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  /** Id of the element to jump to, with or without "#". Defaults to `main`. */
  target?: string
}

/**
 * "Skip to main content" — render it first in `<body>` so keyboard and screen-reader users can
 * jump past the navigation (WCAG 2.4.1). Hidden above the viewport until it receives focus.
 * Give the target `tabIndex={-1}` if it is not focusable, so focus lands on it in every browser.
 */
export const SkipLink = ({ target = 'main', children = 'Skip to main content', className, ...rest }: SkipLinkProps) => (
  <a {...rest} href={`#${target.replace(/^#/, '')}`} className={cx('pom-skip-link', className)}>
    {children}
  </a>
)
