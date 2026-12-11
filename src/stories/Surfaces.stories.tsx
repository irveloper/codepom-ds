import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import {
  Frame,
  Placeholder,
  Step,
  Steps,
  StepTrack,
  Terminal,
  TerminalCursor,
  TerminalLine,
  Input,
} from '../../packages/react/src'

const meta: Meta = { title: 'Components/Surfaces', parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj

export const TerminalWindow: Story = {
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <Terminal title="codepom · build v0.4.1" status="● live" footer={['codepom deploy', 'pid 4821']} minHeight={300}>
        <TerminalLine prompt="$">codepom init --stage discovery</TerminalLine>
        <TerminalLine tone="muted">→ reading brief…</TerminalLine>
        <TerminalLine tone="success">✓ scope locked · 5 stages</TerminalLine>
        <TerminalLine tone="key">stage 03 · build</TerminalLine>
        <TerminalLine>
          <TerminalCursor />
        </TerminalLine>
      </Terminal>
    </div>
  ),
}

const shot = (
  <Placeholder aspectRatio="16 / 10" glyph="E" />
)

export const Frames: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, alignItems: 'start' }}>
      <Frame variant="browser" url="ecocaribe.com.mx" raised caption="Browser frame">{shot}</Frame>
      <Frame caption="Plain frame">{shot}</Frame>
      <Frame variant="phone" caption="Phone frame">
        <Placeholder aspectRatio="9 / 19" glyph="E" size="sm" />
      </Frame>
    </div>
  ),
}

export const Placeholders: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
      <Placeholder glyph="E" size="sm" aspectRatio="16 / 10" />
      <Placeholder glyph="{}" size="md" aspectRatio="16 / 10" />
      <Placeholder glyph="P" size="lg" aspectRatio="16 / 10" />
    </div>
  ),
}

/** Numbered rows for multi-part forms. */
export const NumberedSteps: Story = {
  render: () => (
    <div style={{ maxWidth: 640 }}>
      <Steps bordered>
        <Step index={1} label="Contact · full name" labelFor="s-name">
          <Input id="s-name" placeholder="Jane Castillo" />
        </Step>
        <Step index={2} label="Company" labelFor="s-co">
          <Input id="s-co" placeholder="Northpoint Inc." />
        </Step>
        <Step label="Index defaults to position">…</Step>
      </Steps>
    </div>
  ),
}

export const Track: Story = {
  render: () => <StepTrack label="Process" steps={['01', '02', '03', '04', '05']} />,
}
