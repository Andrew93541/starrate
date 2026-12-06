import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import StarRating from '../components/StarRating'

function ControlledStarHarness({ initialValue = 0, max = 5 }) {
  const [rating, setRating] = useState(initialValue)
  return (
    <div>
      <StarRating max={max} value={rating} onChange={setRating} />
      <output data-testid="parent-rating">{rating}</output>
    </div>
  )
}

describe('StarRating component', () => {
  it('renders 5 accessible interactive star buttons by default', () => {
    render(<StarRating value={0} onChange={() => {}} />)

    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(5)

    buttons.forEach((button, index) => {
      expect(button).toHaveAttribute('type', 'button')
      expect(button).toHaveAccessibleName(`Rate ${index + 1} out of 5`)
      expect(button).toHaveAttribute('aria-pressed', 'false')
      expect(button).toHaveAttribute('data-fill', 'empty')
    })
  })

  it('reflects controlled value from props without owning selected state internally', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    render(<StarRating value={2} onChange={handleChange} />)

    const buttons = screen.getAllByRole('button')
    expect(buttons[0]).toHaveAttribute('data-fill', 'full')
    expect(buttons[1]).toHaveAttribute('data-fill', 'full')
    expect(buttons[1]).toHaveAttribute('aria-pressed', 'true')
    expect(buttons[2]).toHaveAttribute('data-fill', 'empty')

    // Click star 4 without parent updating `value` prop, then move mouse away
    await user.click(buttons[3])
    expect(handleChange).toHaveBeenCalledTimes(1)
    expect(handleChange).toHaveBeenCalledWith(4)

    fireEvent.mouseLeave(screen.getByRole('group', { name: /star rating/i }))
    // Since parent kept value={2}, only 2 stars remain filled
    expect(buttons[1]).toHaveAttribute('data-fill', 'full')
    expect(buttons[2]).toHaveAttribute('data-fill', 'empty')
    expect(buttons[3]).toHaveAttribute('data-fill', 'empty')
  })

  it('previews hovered rating using local state and restores selected value on mouse leave', async () => {
    const user = userEvent.setup()
    render(<StarRating value={2} onChange={() => {}} />)

    const group = screen.getByRole('group', { name: /star rating/i })
    const buttons = screen.getAllByRole('button')

    // Hover over 4th star -> stars 1..4 preview as full
    await user.hover(buttons[3])
    expect(buttons[0]).toHaveAttribute('data-fill', 'full')
    expect(buttons[3]).toHaveAttribute('data-fill', 'full')
    expect(buttons[3]).toHaveAttribute('data-preview', 'true')
    expect(buttons[4]).toHaveAttribute('data-fill', 'empty')

    // Hover over 1st star while selected value is 2 -> only star 1 previews as full
    await user.hover(buttons[0])
    expect(buttons[0]).toHaveAttribute('data-fill', 'full')
    expect(buttons[1]).toHaveAttribute('data-fill', 'empty')

    // Leave the rating group -> restores selected value (2)
    fireEvent.mouseLeave(group)
    expect(buttons[0]).toHaveAttribute('data-fill', 'full')
    expect(buttons[1]).toHaveAttribute('data-fill', 'full')
    expect(buttons[2]).toHaveAttribute('data-fill', 'empty')
    expect(buttons[1]).toHaveAttribute('data-preview', 'false')
  })

  it('selects a rating on click and clears the rating when clicking the selected star again', async () => {
    const user = userEvent.setup()
    render(<ControlledStarHarness initialValue={0} />)

    const star3 = screen.getByRole('button', { name: 'Rate 3 out of 5' })

    await user.click(star3)
    expect(screen.getByTestId('parent-rating')).toHaveTextContent('3')
    expect(star3).toHaveAttribute('aria-pressed', 'true')
    expect(star3).toHaveAttribute('data-fill', 'full')

    // Second click on currently selected star clears rating to 0
    await user.click(star3)
    expect(screen.getByTestId('parent-rating')).toHaveTextContent('0')
    expect(star3).toHaveAttribute('aria-pressed', 'false')
    expect(star3).toHaveAttribute('data-fill', 'empty')
  })

  it('supports keyboard Tab focus and Enter/Space activation', async () => {
    const user = userEvent.setup()
    render(<ControlledStarHarness initialValue={0} />)

    await user.tab()
    expect(screen.getByRole('button', { name: 'Rate 1 out of 5' })).toHaveFocus()

    await user.tab()
    await user.tab()
    const star3 = screen.getByRole('button', { name: 'Rate 3 out of 5' })
    expect(star3).toHaveFocus()

    await user.keyboard('{Enter}')
    expect(screen.getByTestId('parent-rating')).toHaveTextContent('3')

    await user.keyboard(' ')
    expect(screen.getByTestId('parent-rating')).toHaveTextContent('0')
  })

  it('renders non-interactive stars in readOnly mode and ignores clicks and hovers', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    render(<StarRating value={4.4} onChange={handleChange} readOnly />)

    expect(screen.queryAllByRole('button')).toHaveLength(0)

    const ratingImg = screen.getByRole('img', { name: 'Rated 4.5 out of 5 stars' })
    expect(ratingImg).toBeInTheDocument()

    await user.click(ratingImg)
    expect(handleChange).not.toHaveBeenCalled()
  })

  it.each([
    { raw: 4.4, rounded: 4.5, expected: ['full', 'full', 'full', 'full', 'half'] },
    { raw: 3.6, rounded: 3.5, expected: ['full', 'full', 'full', 'half', 'empty'] },
    { raw: 3.8, rounded: 4, expected: ['full', 'full', 'full', 'full', 'empty'] },
    { raw: 4.24, rounded: 4, expected: ['full', 'full', 'full', 'full', 'empty'] },
    { raw: 4.76, rounded: 5, expected: ['full', 'full', 'full', 'full', 'full'] },
  ])(
    'rounds readOnly value $raw to nearest half-star ($rounded)',
    ({ raw, rounded, expected }) => {
      render(<StarRating value={raw} readOnly />)

      expect(
        screen.getByRole('img', { name: `Rated ${rounded} out of 5 stars` })
      ).toBeInTheDocument()

      expected.forEach((fill, idx) => {
        expect(screen.getByTestId(`readonly-star-${idx + 1}`)).toHaveAttribute(
          'data-fill',
          fill
        )
      })
    }
  )

  it('respects a custom max prop in both interactive and readOnly modes', () => {
    const { rerender } = render(<StarRating max={7} value={5} onChange={() => {}} />)

    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(7)
    expect(buttons[6]).toHaveAccessibleName('Rate 7 out of 7')

    rerender(<StarRating max={3} value={2.4} readOnly />)
    expect(
      screen.getByRole('img', { name: 'Rated 2.5 out of 3 stars' })
    ).toBeInTheDocument()
  })

  it('safely handles empty, out-of-range, and invalid prop values without crashing', async () => {
    const user = userEvent.setup()
    const { rerender } = render(
      <StarRating max={-2} value={Number.NaN} onChange={undefined} />
    )

    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(5)
    buttons.forEach((btn) => expect(btn).toHaveAttribute('data-fill', 'empty'))

    // Clicking when onChange is omitted does not throw
    await user.click(buttons[2])

    // Clamps values above max in readOnly mode
    rerender(<StarRating max={5} value={99} readOnly />)
    expect(
      screen.getByRole('img', { name: 'Rated 5 out of 5 stars' })
    ).toBeInTheDocument()

    // Clamps negative values to 0
    rerender(<StarRating max={5} value={-4} readOnly />)
    expect(
      screen.getByRole('img', { name: 'Rated 0 out of 5 stars' })
    ).toBeInTheDocument()
  })
})
