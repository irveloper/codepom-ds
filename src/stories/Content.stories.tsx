import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import {
  Blockquote,
  DataList,
  List,
  ScoreLegend,
  ScoreRing,
  ScoreShape,
  Stat,
  StatusDot,
  TextLink,
} from '../../packages/react/src'

const meta: Meta = { title: 'Components/Content', parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj

const row: React.CSSProperties = { display: 'flex', gap: 40, flexWrap: 'wrap', alignItems: 'flex-end' }

export const Stats: Story = {
  render: () => (
    <div style={row}>
      <Stat size="lg" tone="accent" value="12" unit="wk" label="idea → live" />
      <Stat size="md" value="18" label="data models" />
      <Stat size="sm" value="ES · EN" label="fully bilingual" />
      <Stat size="md" tone="accent" value="$192k – $269k" label="usd · indicative range" />
    </div>
  ),
}

export const DataLists: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 48, maxWidth: 640 }}>
      <DataList
        columns={3}
        items={[
          { label: 'Client', value: 'EcoCaribe' },
          { label: 'Industry', value: 'Environmental conservation' },
          { label: 'Location', value: 'Mexican Caribbean, MX' },
          { label: 'Year', value: '2026' },
          { label: 'Duration', value: '7 mo · ongoing' },
        ]}
      />
      <div style={{ maxWidth: 300 }}>
        <DataList
          layout="rows"
          items={[
            { label: 'stage · full', value: '$140k' },
            { label: 'surfaces · 1', value: '$32k' },
            { label: 'features · 2', value: '$20k' },
          ]}
        />
      </div>
      <DataList
        columns={2}
        items={[
          { label: 'Largest Contentful Paint', value: '1.2 s', tone: 'success', marker: <ScoreShape rating="good" /> },
          { label: 'Total Blocking Time', value: '320 ms', tone: 'warning', marker: <ScoreShape rating="average" /> },
        ]}
      />
    </div>
  ),
}

export const Lists: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 32, maxWidth: 520 }}>
      <List items={['Events and donations modeled as 18 Prisma models', 'Audit log of privileged actions']} />
      <List marker="check" items={['Live since February 2026', '79 merged pull requests']} />
      <List marker="plus" size="mono" columns={2} items={['Discovery', 'Wireframes', 'Design system', 'Prototype']} />
    </div>
  ),
}

export const Quote: Story = {
  render: () => (
    <Blockquote
      quote="They shipped in twelve weeks what our last vendor couldn't in a year."
      author="Jossy Zamora"
      role="Founder · EcoCaribe"
    />
  ),
}

export const Status: Story = {
  render: () => (
    <div style={row}>
      <StatusDot pulse label="accepting · q3 / 2 slots" />
      <StatusDot tone="warning" label="beta" />
      <StatusDot tone="error" label="down" />
      <StatusDot tone="info" />
    </div>
  ),
}

export const Scores: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 32, justifyItems: 'start' }}>
      <div style={row}>
        <ScoreRing value={97} label="Performance" />
        <ScoreRing value={78} label="Accessibility" />
        <ScoreRing value={42} label="SEO" />
      </div>
      <ScoreRing size="lg" value={97} label="Performance" />
      <ScoreLegend />
    </div>
  ),
}

export const Links: Story = {
  render: () => (
    <div style={row}>
      <TextLink href="#">Default</TextLink>
      <TextLink href="#" variant="accent">Accent</TextLink>
      <TextLink href="#" variant="subtle">Subtle</TextLink>
      <TextLink href="#" mono>view all case studies →</TextLink>
      <TextLink href="https://pagespeed.web.dev" external mono>Re-run on PageSpeed</TextLink>
    </div>
  ),
}
