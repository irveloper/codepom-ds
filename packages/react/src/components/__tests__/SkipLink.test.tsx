import React from 'react'
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SkipLink } from '../SkipLink'

describe('SkipLink', () => {
  it('links to #main with a default label', () => {
    render(<SkipLink />)
    const link = screen.getByRole('link', { name: 'Skip to main content' })
    expect(link).toHaveAttribute('href', '#main')
    expect(link).toHaveClass('pom-skip-link')
  })

  it('accepts a target with or without # and a custom label', () => {
    render(<SkipLink target="#contenido">Saltar al contenido</SkipLink>)
    expect(screen.getByRole('link', { name: 'Saltar al contenido' })).toHaveAttribute('href', '#contenido')
  })
})
