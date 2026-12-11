/**
 * axe-core (WCAG 2.0–2.2 A/AA + best practices) on rendered components.
 *
 * jsdom has no layout, so `color-contrast` is checked from the tokens in a11y-contrast.test.ts
 * instead. Each fixture renders a component the way a page would use it.
 */
import React from 'react'
import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import axe from 'axe-core'
import {
  Accordion,
  Alert,
  Badge,
  Blockquote,
  Breadcrumb,
  Button,
  Card,
  Checkbox,
  ChipGroup,
  Container,
  DataList,
  Field,
  Frame,
  Heading,
  Input,
  List,
  OptionCardGroup,
  Pagination,
  ScoreLegend,
  ScoreRing,
  Section,
  SectionBody,
  SectionHeader,
  SkipLink,
  Stat,
  StatusDot,
  Step,
  Steps,
  StepTrack,
  Tabs,
  Terminal,
  TerminalLine,
  Text,
  Textarea,
  TextLink,
  Toggle,
} from '../index'

const noop = () => {}

const fixtures: Record<string, React.ReactElement> = {
  'skip link + page structure': (
    <>
      <SkipLink />
      <main id="main" tabIndex={-1}>
        <Section>
          <SectionHeader index="01" title="Process" aside="five stages" />
          <SectionBody>
            <Heading level={3}>Idea</Heading>
            <Text>We pressure-test the hypothesis first.</Text>
          </SectionBody>
        </Section>
      </main>
    </>
  ),
  'form fields': (
    <form>
      <Field label="Full name" htmlFor="f-name" required>
        <Input id="f-name" autoComplete="name" />
      </Field>
      <Field label="Brief" htmlFor="f-brief" error="Tell us a bit more" aside="0 / 500">
        <Textarea id="f-brief" aria-invalid />
      </Field>
      <Checkbox label="Send me a copy" />
      <Toggle label="Analytics cookies" />
      <ChipGroup label="Budget" options={[{ value: 'a', label: '$5k–15k' }, { value: 'b', label: '$15k+' }]} value="a" onChange={noop} />
      <Button type="submit">Send</Button>
    </form>
  ),
  'option cards (single and multiple)': (
    <>
      <OptionCardGroup
        label="Stage"
        options={[{ value: 'idea', title: 'Idea', description: '$12k' }, { value: 'build', title: 'Build', description: '$60k' }]}
        value="idea"
        onChange={noop}
      />
      <OptionCardGroup
        multiple
        label="Surfaces"
        options={[{ value: 'web', title: 'Web app' }, { value: 'ios', title: 'iOS' }]}
        value={['web'] as string[]}
        onChange={noop}
      />
    </>
  ),
  'steps and track': (
    <>
      <StepTrack steps={['Idea', 'Build', 'Live']} label="Delivery stages" />
      <Steps bordered>
        <Step index={1} label="Contact" labelFor="s-email">
          <Input id="s-email" type="email" autoComplete="email" />
        </Step>
      </Steps>
    </>
  ),
  navigation: (
    <>
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Case studies' }]} />
      <Pagination total={5} page={2} onChange={noop} />
      <Tabs tabs={[{ id: 'a', label: 'All', content: <p>All</p> }, { id: 'b', label: 'Frontend', content: <p>FE</p> }]} />
      <Accordion items={[{ id: 'q1', title: 'Fixed price?', content: <p>Yes.</p> }]} numbered />
      <p>
        Read the <TextLink href="/case-studies">case studies</TextLink> or <TextLink as="button" onClick={noop}>cookie settings</TextLink>.
      </p>
    </>
  ),
  'content and display': (
    <Container>
      <Card as="a" href="/case" interactive>
        <Heading level={3}>EcoCaribe</Heading>
        <Badge>Web app</Badge>
      </Card>
      <Stat value="12" unit="wk" label="idea → live" />
      <DataList items={[{ label: 'Client', value: 'EcoCaribe' }, { label: 'Year', value: '2026' }]} />
      <List items={['Typed end-to-end', 'CI from day one']} marker="check" />
      <Blockquote quote="They shipped on time." author="Jossy Zamora" role="Founder" />
      <StatusDot pulse label="accepting · q3" />
      <ScoreRing value={98} label="Performance" />
      <ScoreLegend />
      <Alert title="Sent">We reply within 6 business hours.</Alert>
      <Frame variant="browser" url="ecocaribe.com.mx" caption="Home page">
        <img src="/x.png" alt="EcoCaribe home page" />
      </Frame>
      <Terminal title="build">
        <TerminalLine tone="command">pnpm build</TerminalLine>
        <TerminalLine tone="success">done</TerminalLine>
      </Terminal>
    </Container>
  ),
}

describe('axe: no WCAG A/AA violations', () => {
  it.each(Object.keys(fixtures))('%s', async (name) => {
    const { container } = render(fixtures[name])
    const result = await axe.run(container, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
      rules: {
        'color-contrast': { enabled: false },
        // Fixtures are fragments, not whole pages.
        region: { enabled: false },
        'landmark-one-main': { enabled: false },
        'page-has-heading-one': { enabled: false },
      },
    })
    const report = result.violations.map((v) => `${v.id}: ${v.help}\n    ${v.nodes.map((n) => n.target.join(' ')).join('\n    ')}`)
    expect(report).toEqual([])
  })
})
