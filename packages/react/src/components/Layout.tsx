import React from 'react'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

type AnyElementProps = Omit<React.AllHTMLAttributes<HTMLElement>, 'size' | 'as'>

// --- Container ----------------------------------------------------------------

export type ContainerSize = 'default' | 'narrow' | 'full'

export interface ContainerProps extends AnyElementProps {
  /** default: --pom-container-max · narrow: --pom-container-narrow (prose) · full: no max width. */
  size?: ContainerSize
  as?: React.ElementType
}

/** Centers content at the page width with the side gutter. */
export const Container = React.forwardRef<HTMLElement, ContainerProps>(
  ({ size = 'default', as: Component = 'div', className = '', children, ...rest }, ref) => (
    <Component
      ref={ref}
      className={cx('pom-container', size !== 'default' && `pom-container--${size}`, className)}
      {...rest}
    >
      {children}
    </Component>
  )
)
Container.displayName = 'Container'

// --- Crosshair -------------------------------------------------------------------

export type CrosshairCorner = 'tl' | 'tr' | 'bl' | 'br'

export interface CrosshairProps {
  corner: CrosshairCorner
  className?: string
}

/** Drafting-table registration mark. Place inside a positioned parent; it sits on the corner. */
export const Crosshair = ({ corner, className }: CrosshairProps) => (
  <span aria-hidden="true" className={cx('pom-crosshair', `pom-crosshair--${corner}`, className)} />
)

// --- Section ---------------------------------------------------------------------

export type SectionDivider = 'top' | 'bottom' | 'both' | 'none'
export type SectionTone = 'default' | 'raised'

export interface SectionProps extends AnyElementProps {
  /** Which edges get the themed rule (dashed under blueprint). */
  divider?: SectionDivider
  /** raised: sits on the card surface (metric bands, callouts). */
  tone?: SectionTone
  /** Registration marks on the four corners. */
  crosshairs?: boolean
  as?: React.ElementType
}

/** A page band. Compose with SectionHeader and SectionBody, or any Container. */
export const Section = React.forwardRef<HTMLElement, SectionProps>(
  (
    { divider = 'top', tone = 'default', crosshairs = false, as: Component = 'section', className = '', children, ...rest },
    ref
  ) => (
    <Component
      ref={ref}
      className={cx(
        'pom-section',
        divider !== 'none' && `pom-section--divider-${divider}`,
        tone === 'raised' && 'pom-section--raised',
        className
      )}
      {...rest}
    >
      {crosshairs && (
        <>
          <Crosshair corner="tl" />
          <Crosshair corner="tr" />
          <Crosshair corner="bl" />
          <Crosshair corner="br" />
        </>
      )}
      {children}
    </Component>
  )
)
Section.displayName = 'Section'

export interface SectionHeaderProps {
  /** Section number, shown in the accent color before the title ("01 · process"). */
  index?: React.ReactNode
  title: React.ReactNode
  /** Right-aligned note (e.g. "five stages · idea → live"). */
  aside?: React.ReactNode
  /** Heading level of the title. */
  level?: 2 | 3 | 4
  id?: string
  className?: string
}

/** The kicker row that opens a section: `01 · title ............ aside`, ruled underneath. */
export const SectionHeader = ({ index, title, aside, level = 2, id, className }: SectionHeaderProps) => {
  const Heading = `h${level}` as React.ElementType
  return (
    <div className={cx('pom-container', 'pom-section-header', className)}>
      <Heading id={id} className="pom-text pom-text--label pom-text--tone-tertiary pom-section-header__title">
        {index !== undefined && (
          <>
            <span className="pom-section-header__index">{index}</span>
            {' · '}
          </>
        )}
        {title}
      </Heading>
      {aside && <span className="pom-text pom-text--label pom-text--tone-default">{aside}</span>}
    </div>
  )
}

export interface SectionBodyProps extends AnyElementProps {
  size?: ContainerSize
}

/** The padded content area of a section, at page width. */
export const SectionBody = React.forwardRef<HTMLElement, SectionBodyProps>(
  ({ size = 'default', className = '', children, ...rest }, ref) => (
    <Container ref={ref} size={size} className={cx('pom-section-body', className)} {...rest}>
      {children}
    </Container>
  )
)
SectionBody.displayName = 'SectionBody'
