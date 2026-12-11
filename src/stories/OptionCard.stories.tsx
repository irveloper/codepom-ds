import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Badge, Button, OptionCard, OptionCardGroup } from '../../packages/react/src'

const meta: Meta<typeof OptionCard> = {
  title: 'Components/OptionCard',
  component: OptionCard,
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj<typeof OptionCard>

/** Single choice: native radios — arrow keys move the selection. */
export const SingleSelect: Story = {
  render: () => {
    const [value, setValue] = React.useState<string | null>('full')
    return (
      <OptionCardGroup
        label="Engagement stage"
        columns={4}
        value={value}
        onChange={setValue}
        options={[
          { value: 'discovery', title: 'Discovery only', meta: '$12k' },
          { value: 'design', title: 'Design + prototype', meta: '$24k' },
          { value: 'mvp', title: 'Build MVP', meta: '$80k' },
          { value: 'full', title: 'Full · idea → live', meta: '$140k' },
        ]}
      />
    )
  },
}

export const MultiSelect: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>(['auth', 'billing'])
    return (
      <OptionCardGroup
        multiple
        label="Features"
        columns={3}
        value={value}
        onChange={setValue}
        options={[
          { value: 'auth', title: 'Auth · SSO · roles', meta: '+$8k' },
          { value: 'billing', title: 'Billing · subscriptions', meta: '+$12k' },
          { value: 'realtime', title: 'Realtime · websockets', meta: '+$10k' },
          { value: 'ai', title: 'AI / LLM integration', description: 'RAG, tool use, evals', meta: '+$14k' },
          { value: 'search', title: 'Search · indexing', meta: '+$8k' },
          { value: 'soc2', title: 'Compliance (SOC2)', meta: '+$18k', disabled: true },
        ]}
      />
    )
  },
}

/** Rich cards (pricing plans) use `content`; links inside stay clickable. */
export const RichContent: Story = {
  render: () => {
    const [value, setValue] = React.useState<string | null>('build')
    const plan = (name: string, price: string, popular = false) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingRight: 24 }}>
          <strong>{name}</strong>
          {popular && <Badge variant="primary" size="sm">Popular</Badge>}
        </div>
        <div className="pom-text pom-text--stat">{price}</div>
        <Button href="#" variant="outline" size="sm">Start →</Button>
      </div>
    )
    return (
      <OptionCardGroup
        label="Engagement model"
        columns={3}
        padding="lg"
        value={value}
        onChange={setValue}
        options={[
          { value: 'sprint', content: plan('Sprint', '$24k') },
          { value: 'build', content: plan('Build', '$80k', true) },
          { value: 'retainer', content: plan('Retainer', '$12k/mo') },
        ]}
      />
    )
  },
}
