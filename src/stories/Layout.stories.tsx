import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Section, SectionHeader, SectionBody, Text, Heading, Container } from '../../packages/react/src'

const meta: Meta<typeof Section> = {
  title: 'Layout/Section',
  component: Section,
  parameters: { layout: 'fullscreen' },
}
export default meta
type Story = StoryObj<typeof Section>

/** A page band: ruled top, kicker header, padded body. Dashed under the blueprint theme. */
export const Default: Story = {
  render: () => (
    <div style={{ paddingBlock: 40 }}>
      <Section>
        <SectionHeader index="01" title="process" aside="five stages · idea → live" />
        <SectionBody>
          <Text>Section content sits on the page width with the standard gutter.</Text>
        </SectionBody>
      </Section>
      <Section>
        <SectionHeader index="02" title="faq" />
        <SectionBody size="narrow">
          <Text>Narrow bodies keep prose at a readable measure.</Text>
        </SectionBody>
      </Section>
    </div>
  ),
}

/** Registration marks on the corners — the hero treatment. */
export const WithCrosshairs: Story = {
  render: () => (
    <div style={{ padding: 40 }}>
      <Section crosshairs divider="both">
        <Container style={{ paddingBlock: 64 }}>
          <Heading level={1}>Engineered & precise</Heading>
        </Container>
      </Section>
    </div>
  ),
}

/** Raised bands sit on the card surface — metric strips, callouts. */
export const Raised: Story = {
  render: () => (
    <Section tone="raised" divider="both">
      <Container style={{ paddingBlock: 28 }}>
        <Text variant="mono">tone="raised"</Text>
      </Container>
    </Section>
  ),
}
