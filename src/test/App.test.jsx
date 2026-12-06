import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App'

describe('App setup smoke test', () => {
  it('renders the STARRATE project heading', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /starrate/i })).toBeInTheDocument()
  })
})
