import React from 'react'
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { OptionCard, OptionCardGroup } from '../OptionCard'

const options = [
  { value: 'web', title: 'Web app', meta: '+$32k' },
  { value: 'ios', title: 'iOS', meta: '+$36k' },
  { value: 'api', title: 'Public API', meta: '+$22k', disabled: true },
]

describe('OptionCard', () => {
  it('is a labelled native radio by default', () => {
    render(<OptionCard name="x" title="Discovery" meta="$12k" />)
    const radio = screen.getByRole('radio', { name: /Discovery/ })
    expect(radio).toHaveClass('pom-sr-only')
    expect(radio.closest('label')).toHaveClass('pom-option', 'pom-option--pad-md')
  })

  it('reports checked state and marks the card selected', async () => {
    const onChange = vi.fn()
    const { rerender } = render(<OptionCard type="checkbox" title="Auth" checked={false} onChange={onChange} />)
    await userEvent.click(screen.getByText('Auth'))
    expect(onChange).toHaveBeenCalledWith(true)
    rerender(<OptionCard type="checkbox" title="Auth" checked onChange={onChange} />)
    expect(screen.getByRole('checkbox')).toBeChecked()
    expect(screen.getByText('Auth').closest('label')).toHaveClass('pom-option--selected')
  })

  it('can hold links in free content', () => {
    render(
      <OptionCard name="plan" title="Retainer">
        <a href="/quote">Start</a>
      </OptionCard>
    )
    expect(screen.getByRole('link', { name: 'Start' })).toHaveAttribute('href', '/quote')
  })
})

describe('OptionCardGroup (single)', () => {
  function Single({ onChange = () => {} }: { onChange?: (v: string) => void }) {
    const [value, setValue] = React.useState<string | null>('web')
    return (
      <OptionCardGroup
        label="Platform"
        options={options}
        value={value}
        onChange={(v) => {
          setValue(v)
          onChange(v)
        }}
      />
    )
  }

  it('is a radiogroup of radios sharing one name', () => {
    render(<Single />)
    expect(screen.getByRole('radiogroup', { name: 'Platform' })).toBeInTheDocument()
    const radios = screen.getAllByRole('radio') as HTMLInputElement[]
    expect(radios).toHaveLength(3)
    expect(new Set(radios.map((r) => r.name)).size).toBe(1)
    expect(radios[0]).toBeChecked()
  })

  it('selects on click and skips disabled options', async () => {
    const onChange = vi.fn()
    render(<Single onChange={onChange} />)
    await userEvent.click(screen.getByText('iOS'))
    expect(onChange).toHaveBeenLastCalledWith('ios')
    expect(screen.getByRole('radio', { name: /iOS/ })).toBeChecked()
    await userEvent.click(screen.getByText('Public API'))
    expect(onChange).toHaveBeenCalledTimes(1)
  })
})

describe('OptionCardGroup (multiple)', () => {
  it('toggles values in and out', async () => {
    const onChange = vi.fn()
    function Multi() {
      const [value, setValue] = React.useState<string[]>(['web'])
      return (
        <OptionCardGroup
          multiple
          label="Surfaces"
          options={options}
          value={value}
          onChange={(v) => {
            setValue(v)
            onChange(v)
          }}
        />
      )
    }
    render(<Multi />)
    expect(screen.getByRole('group', { name: 'Surfaces' })).toBeInTheDocument()
    await userEvent.click(screen.getByText('iOS'))
    expect(onChange).toHaveBeenLastCalledWith(['web', 'ios'])
    await userEvent.click(screen.getByText('Web app'))
    expect(onChange).toHaveBeenLastCalledWith(['ios'])
  })

  it('flags invalid', () => {
    render(<OptionCardGroup multiple invalid label="S" options={options} value={[]} onChange={() => {}} />)
    expect(screen.getByRole('group')).toHaveAttribute('aria-invalid', 'true')
  })
})
