import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ScoreRing, ScoreShape, ScoreLegend, scoreRating } from '../ScoreRing'
import { Terminal, TerminalLine, TerminalCursor } from '../Terminal'
import { Steps, Step, StepTrack } from '../Steps'
import { Field } from '../Input'
import { Text } from '../Typography'

describe('scoreRating', () => {
  it('follows the Lighthouse bands', () => {
    expect(scoreRating(100)).toBe('good')
    expect(scoreRating(90)).toBe('good')
    expect(scoreRating(89)).toBe('average')
    expect(scoreRating(50)).toBe('average')
    expect(scoreRating(49)).toBe('poor')
  })
})

describe('ScoreRing', () => {
  it('is an image named by label and value, colored by rating', () => {
    const { container } = render(<ScoreRing value={97} label="Performance" size="lg" />)
    expect(screen.getByRole('img', { name: 'Performance: 97' })).toBeInTheDocument()
    expect(container.firstChild).toHaveClass('pom-score--lg', 'pom-score--good')
  })

  it('draws the arc in proportion to the value', () => {
    const { container } = render(<ScoreRing value={50} />)
    const arc = container.querySelector('.pom-score__arc') as SVGCircleElement
    const [dash, total] = arc.getAttribute('stroke-dasharray')!.split(' ').map(Number)
    expect(dash / total).toBeCloseTo(0.5, 2)
    expect(container.firstChild).toHaveClass('pom-score--average')
  })

  it('ScoreShape and ScoreLegend mark the bands', () => {
    const { container } = render(<ScoreShape rating="poor" />)
    expect(container.firstChild).toHaveClass('pom-score-shape--poor')
    render(<ScoreLegend />)
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['0–49', '50–89', '90–100'])
  })
})

describe('Terminal', () => {
  it('renders bar, lines and footer', () => {
    render(
      <Terminal title="build" status="● live" footer={['deploy', 'pid 1']}>
        <TerminalLine prompt="$">npm run build</TerminalLine>
        <TerminalLine tone="success">✓ done</TerminalLine>
        <TerminalLine>
          <TerminalCursor />
        </TerminalLine>
      </Terminal>
    )
    expect(screen.getByText('build')).toHaveClass('pom-terminal__title')
    expect(screen.getByText('npm run build')).toHaveClass('pom-terminal__text--command')
    expect(screen.getByText('✓ done')).toHaveClass('pom-terminal__text--success')
    expect(screen.getByText('pid 1')).toBeInTheDocument()
  })

  it('exposes the body ref for auto-scroll', () => {
    const bodyRef = React.createRef<HTMLDivElement>()
    render(<Terminal bodyRef={bodyRef} minHeight={460} />)
    expect(bodyRef.current).toHaveClass('pom-terminal__body')
  })
})

describe('Steps', () => {
  it('renders numbered rows with zero-padded indexes and labels', () => {
    render(
      <Steps bordered>
        <Step index={1} label="Engagement stage" labelId="s1">
          a
        </Step>
        <Step index={2} label="Name" labelFor="name">
          <input id="name" />
        </Step>
      </Steps>
    )
    const items = screen.getAllByRole('listitem')
    expect(items[0].querySelector('.pom-step__index')).toHaveTextContent('01')
    expect(document.getElementById('s1')).toHaveTextContent('Engagement stage')
    expect(screen.getByLabelText('Name')).toHaveAttribute('id', 'name')
  })

  it('StepTrack can be decorative', () => {
    const { container } = render(<StepTrack steps={['01', '02']} decorative />)
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true')
  })
})

describe('Field aside / Text tones', () => {
  it('renders the aside in the label row', () => {
    render(
      <Field label="Brief" htmlFor="b" required aside="12/600">
        <textarea id="b" />
      </Field>
    )
    expect(screen.getByText('12/600')).toHaveClass('pom-field__aside')
    expect(screen.getByLabelText(/Brief/)).toHaveAttribute('id', 'b')
  })

  it('Text supports feedback tones', () => {
    render(<Text tone="error">Too long</Text>)
    expect(screen.getByText('Too long')).toHaveClass('pom-text--tone-error')
  })
})
