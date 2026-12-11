import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Container, Section, SectionHeader, SectionBody, Crosshair } from '../Layout'

describe('Container', () => {
  it('renders a div at page width by default', () => {
    const { container } = render(<Container>x</Container>)
    expect(container.firstChild).toHaveClass('pom-container')
    expect(container.firstChild).not.toHaveClass('pom-container--narrow')
  })

  it('supports narrow and custom elements', () => {
    render(
      <Container as="main" size="narrow">
        x
      </Container>
    )
    expect(screen.getByRole('main')).toHaveClass('pom-container', 'pom-container--narrow')
  })
})

describe('Section', () => {
  it('is a <section> ruled on top, forwarding ref and id', () => {
    const ref = React.createRef<HTMLElement>()
    const { container } = render(
      <Section ref={ref} id="faq">
        x
      </Section>
    )
    expect(ref.current?.tagName).toBe('SECTION')
    expect(container.firstChild).toHaveClass('pom-section', 'pom-section--divider-top')
    expect(container.firstChild).toHaveAttribute('id', 'faq')
  })

  it('renders four decorative crosshairs on request', () => {
    const { container } = render(
      <Section crosshairs divider="none" tone="raised">
        x
      </Section>
    )
    expect(container.querySelectorAll('.pom-crosshair[aria-hidden="true"]')).toHaveLength(4)
    expect(container.firstChild).toHaveClass('pom-section--raised')
    expect(container.firstChild).not.toHaveClass('pom-section--divider-top')
  })
})

describe('SectionHeader', () => {
  it('renders index · title as a heading and an aside', () => {
    render(<SectionHeader index="01" title="process" aside="five stages" />)
    const heading = screen.getByRole('heading', { level: 2 })
    expect(heading).toHaveTextContent('01 · process')
    expect(screen.getByText('five stages')).toBeInTheDocument()
  })

  it('honors level', () => {
    render(<SectionHeader title="faq" level={3} />)
    expect(screen.getByRole('heading', { level: 3, name: 'faq' })).toBeInTheDocument()
  })
})

describe('SectionBody / Crosshair', () => {
  it('SectionBody is a padded container', () => {
    const { container } = render(<SectionBody>x</SectionBody>)
    expect(container.firstChild).toHaveClass('pom-container', 'pom-section-body')
  })

  it('Crosshair marks a corner', () => {
    const { container } = render(<Crosshair corner="br" />)
    expect(container.firstChild).toHaveClass('pom-crosshair', 'pom-crosshair--br')
  })
})
