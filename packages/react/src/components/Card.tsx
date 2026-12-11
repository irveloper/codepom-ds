import React from 'react'

export type CardElevation = 0 | 1 | 2 | 3 | 4 | 5

/** Element-specific attributes (href, type, …) are accepted for use with `as`. */
export interface CardProps extends Omit<React.AllHTMLAttributes<HTMLElement>, 'as'> {
  elevation?: CardElevation
  padding?: 'none' | 'sm' | 'md' | 'lg'
  interactive?: boolean
  children: React.ReactNode
  className?: string
  as?: React.ElementType
}

export interface CardHeaderProps {
  children: React.ReactNode
  className?: string
}

export interface CardBodyProps {
  children: React.ReactNode
  className?: string
}

export interface CardFooterProps {
  children: React.ReactNode
  className?: string
}

export const Card = React.forwardRef<HTMLElement, CardProps>(
  ({ elevation = 1, padding = 'md', interactive = false, children, className = '', as: Component = 'div', ...rest }, ref) => {
    const classes = [
      'pom-card',
      `pom-card--elevation-${elevation}`,
      padding !== 'none' ? `pom-card--pad-${padding}` : '',
      interactive ? 'pom-card--interactive' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <Component ref={ref} {...rest} className={classes}>
        {children}
      </Component>
    )
  }
)
Card.displayName = 'Card'

export const CardHeader: React.FC<CardHeaderProps> = ({ children, className = '' }) => (
  <div className={`pom-card__header ${className}`.trim()}>{children}</div>
)

export const CardBody: React.FC<CardBodyProps> = ({ children, className = '' }) => (
  <div className={`pom-card__body ${className}`.trim()}>{children}</div>
)

export const CardFooter: React.FC<CardFooterProps> = ({ children, className = '' }) => (
  <div className={`pom-card__footer ${className}`.trim()}>{children}</div>
)
