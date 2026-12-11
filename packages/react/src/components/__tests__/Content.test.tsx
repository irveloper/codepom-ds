import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Stat } from '../Stat'
import { DataList } from '../DataList'
import { List } from '../List'
import { Blockquote } from '../Blockquote'
import { StatusDot } from '../StatusDot'
import { TextLink } from '../TextLink'
import { Placeholder } from '../Placeholder'
import { Frame } from '../Frame'

describe('Stat', () => {
  it('renders value, unit and label with size and tone', () => {
    const { container } = render(<Stat value="12" unit="wk" label="to launch" size="lg" tone="accent" />)
    expect(container.firstChild).toHaveClass('pom-stat', 'pom-stat--lg', 'pom-stat--accent')
    expect(screen.getByText('wk')).toHaveClass('pom-stat__unit')
    expect(screen.getByText('to launch')).toHaveClass('pom-stat__label')
  })
})

describe('DataList', () => {
  it('is a description list of label/value pairs', () => {
    render(
      <DataList
        columns={3}
        items={[
          { label: 'Client', value: 'EcoCaribe' },
          { label: 'LCP', value: '1.2 s', tone: 'success' },
        ]}
      />
    )
    const terms = screen.getAllByRole('term')
    expect(terms.map((t) => t.textContent)).toEqual(['Client', 'LCP'])
    expect(screen.getByText('1.2 s')).toHaveClass('pom-datalist__value--success')
    expect(terms[0].closest('dl')).toHaveClass('pom-datalist--grid', 'pom-datalist--cols-3')
  })

  it('rows layout ignores columns', () => {
    const { container } = render(<DataList layout="rows" columns={2} items={[{ label: 'a', value: 'b' }]} />)
    expect(container.firstChild).toHaveClass('pom-datalist--rows')
    expect(container.firstChild).not.toHaveClass('pom-datalist--cols-2')
  })
})

describe('List', () => {
  it('renders items with decorative markers', () => {
    render(<List marker="check" items={['Live', 'Fast']} />)
    const items = screen.getAllByRole('listitem')
    expect(items).toHaveLength(2)
    expect(items[0].querySelector('.pom-list__marker')).toHaveAttribute('aria-hidden', 'true')
    expect(items[0].querySelector('.pom-list__marker')).toHaveTextContent('✓')
  })

  it('can be ordered, mono and two-column', () => {
    const { container } = render(<List ordered size="mono" columns={2} marker="plus" items={['a']} />)
    expect(container.firstChild?.nodeName).toBe('OL')
    expect(container.firstChild).toHaveClass('pom-list--mono', 'pom-list--cols-2', 'pom-list--plus')
  })
})

describe('Blockquote', () => {
  it('wraps the quote and attribution in a figure', () => {
    render(<Blockquote quote="It shipped." author="Ana" role="CTO" />)
    expect(screen.getByRole('figure')).toHaveClass('pom-quote')
    expect(screen.getByText(/It shipped\./)).toHaveTextContent('“It shipped.”')
    expect(screen.getByText('Ana')).toHaveClass('pom-quote__author')
  })
})

describe('StatusDot', () => {
  it('without label is a decorative dot', () => {
    const { container } = render(<StatusDot tone="warning" pulse />)
    expect(container.firstChild).toHaveClass('pom-status__dot', 'pom-status__dot--warning', 'pom-status__dot--pulse')
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true')
  })

  it('with label renders a caption', () => {
    render(<StatusDot label="live" />)
    expect(screen.getByText('live')).toHaveClass('pom-status')
  })
})

describe('TextLink', () => {
  it('external links open safely in a new tab', () => {
    render(
      <TextLink href="https://example.com" external mono>
        Re-run
      </TextLink>
    )
    const link = screen.getByRole('link', { name: /Re-run/ })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    expect(link).toHaveClass('pom-link', 'pom-link--default', 'pom-link--mono')
  })
})

describe('Placeholder / Frame', () => {
  it('Placeholder shows a decorative glyph and aspect ratio', () => {
    const { container } = render(<Placeholder glyph="E" size="lg" aspectRatio="16 / 10" />)
    expect(container.firstChild).toHaveStyle({ aspectRatio: '16 / 10' })
    expect(screen.getByText('E')).toHaveAttribute('aria-hidden', 'true')
  })

  it('Frame (browser) shows the url and a caption', () => {
    render(
      <Frame variant="browser" url="ecocaribe.com.mx" caption="Home">
        <img src="/a.png" alt="Home page" />
      </Frame>
    )
    expect(screen.getByRole('figure')).toHaveClass('pom-frame', 'pom-frame--browser')
    expect(screen.getByText('ecocaribe.com.mx')).toHaveClass('pom-frame__url')
    expect(screen.getByText('Home').tagName).toBe('FIGCAPTION')
    expect(screen.getByRole('img', { name: 'Home page' })).toBeInTheDocument()
  })

  it('Frame (phone) has no browser bar', () => {
    const { container } = render(<Frame variant="phone">x</Frame>)
    expect(container.querySelector('.pom-frame__bar')).toBeNull()
  })
})

describe('TextLink as button', () => {
  it('renders a link-styled button for in-page actions', () => {
    render(
      <TextLink as="button" variant="subtle">
        Cookie preferences
      </TextLink>
    )
    const btn = screen.getByRole('button', { name: 'Cookie preferences' })
    expect(btn).toHaveAttribute('type', 'button')
    expect(btn).toHaveClass('pom-link', 'pom-link--subtle')
  })
})
