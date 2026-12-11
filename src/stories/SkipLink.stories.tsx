import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { SkipLink, Text } from '../../packages/react/src'

const meta: Meta<typeof SkipLink> = {
  title: 'Components/SkipLink',
  component: SkipLink,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'First focusable element on the page (WCAG 2.4.1). Hidden until it receives focus — press Tab inside the canvas to reveal it.',
      },
    },
  },
}
export default meta
type Story = StoryObj<typeof SkipLink>

export const Default: Story = {
  render: (args) => (
    <div style={{ minHeight: 240, padding: 32 }}>
      <SkipLink {...args} />
      <nav aria-label="Main" style={{ marginBottom: 24 }}>
        <a href="#nav-1">Services</a> · <a href="#nav-2">Company</a>
      </nav>
      <main id="main" tabIndex={-1}>
        <Text>Press Tab: the skip link appears top-left and jumps here.</Text>
      </main>
    </div>
  ),
}

export const Spanish: Story = {
  ...Default,
  args: { children: 'Saltar al contenido' },
}
