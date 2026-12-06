import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from '../App'
import ProductCard from '../components/ProductCard'
import ReviewForm from '../components/ReviewForm'
import StarRating from '../components/StarRating'

describe('Stage 7 — Complete 12-Scenario Functional & Edge-Case Verification', () => {
  it('1 & 2. Hovering previews value locally and moving pointer away restores selected value', async () => {
    const user = userEvent.setup()
    render(<ReviewForm productName="Nordic Oak Lounge Chair" />)

    const star2 = screen.getByRole('button', { name: 'Rate 2 out of 5' })
    const star5 = screen.getByRole('button', { name: 'Rate 5 out of 5' })
    const group = screen.getByRole('group', { name: /star rating/i })

    await user.click(star2)
    expect(screen.getByTestId('selected-rating-text')).toHaveTextContent(
      '2 out of 5'
    )

    // Scenario 1: Hover over 5th star previews all 5 stars
    await user.hover(star5)
    expect(star5).toHaveAttribute('data-fill', 'full')
    expect(star5).toHaveAttribute('data-preview', 'true')
    expect(screen.getByTestId('selected-rating-text')).toHaveTextContent(
      '2 out of 5'
    )

    // Scenario 2: Pointer leave restores selected value (2)
    fireEvent.mouseLeave(group)
    expect(star2).toHaveAttribute('data-fill', 'full')
    expect(star5).toHaveAttribute('data-fill', 'empty')
    expect(star5).toHaveAttribute('data-preview', 'false')
  })

  it('3, 4 & 5. Clicking selects rating, clicking again clears it, and parent-owned state stays synchronized', async () => {
    const user = userEvent.setup()
    render(<ReviewForm productName="Nordic Oak Lounge Chair" />)

    const star4 = screen.getByRole('button', { name: 'Rate 4 out of 5' })
    const ratingText = screen.getByTestId('selected-rating-text')

    // Scenario 3 & 5: Click selects rating and updates parent-owned state
    await user.click(star4)
    expect(ratingText).toHaveTextContent('4 out of 5')
    expect(star4).toHaveAttribute('aria-pressed', 'true')

    // Scenario 4 & 5: Clicking selected star again clears parent state to unselected
    await user.click(star4)
    expect(ratingText).toHaveTextContent('No rating selected')
    expect(star4).toHaveAttribute('aria-pressed', 'false')
  })

  it('6 & 7. Comment below 20 characters blocks submission (including forced form submit), while valid rating + >=20 chars enables submission', async () => {
    const user = userEvent.setup()
    const onSubmitted = vi.fn()
    const { container } = render(<ReviewForm onReviewSubmitted={onSubmitted} />)

    const star3 = screen.getByRole('button', { name: 'Rate 3 out of 5' })
    const textarea = screen.getByLabelText(/your written review/i)
    const submitBtn = screen.getByRole('button', { name: /submit review/i })
    const form = container.querySelector('form')

    await user.click(star3)
    await user.type(textarea, 'Too short review.') // 17 chars < 20
    expect(submitBtn).toBeDisabled()

    // Even programmatic form submit is blocked when validation fails
    fireEvent.submit(form)
    expect(onSubmitted).not.toHaveBeenCalled()

    // Reach >= 20 trimmed characters -> enables and submits cleanly
    await user.clear(textarea)
    await user.type(textarea, 'Exactly twenty chars') // 20 chars
    expect(submitBtn).toBeEnabled()

    await user.click(submitBtn)
    expect(onSubmitted).toHaveBeenCalledTimes(1)
  })

  it('8 & 9. Read-only mode prevents interaction and renders nearest half-star averages accurately across boundaries', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    const { rerender } = render(
      <StarRating value={1.26} onChange={onChange} readOnly />
    )

    // 1.26 -> rounds to 1.5 (full, half, empty, empty, empty)
    const img = screen.getByRole('img', { name: 'Rated 1.5 out of 5 stars' })
    expect(screen.queryAllByRole('button')).toHaveLength(0)
    expect(screen.getByTestId('readonly-star-1')).toHaveAttribute('data-fill', 'full')
    expect(screen.getByTestId('readonly-star-2')).toHaveAttribute('data-fill', 'half')
    expect(screen.getByTestId('readonly-star-3')).toHaveAttribute('data-fill', 'empty')

    await user.click(img)
    expect(onChange).not.toHaveBeenCalled()

    // 2.74 -> rounds to 2.5
    rerender(<StarRating value={2.74} onChange={onChange} readOnly />)
    expect(
      screen.getByRole('img', { name: 'Rated 2.5 out of 5 stars' })
    ).toBeInTheDocument()

    // 2.75 -> rounds to 3
    rerender(<StarRating value={2.75} onChange={onChange} readOnly />)
    expect(
      screen.getByRole('img', { name: 'Rated 3 out of 5 stars' })
    ).toBeInTheDocument()
  })

  it('10. Keyboard navigation focuses accessible buttons in order and toggles selection via Space and Enter', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Tab past the two product card selection buttons into the ReviewForm star buttons
    const starButtons = [1, 2, 3, 4, 5].map((n) =>
      screen.getByRole('button', { name: `Rate ${n} out of 5` })
    )

    starButtons[0].focus()
    expect(starButtons[0]).toHaveFocus()

    await user.tab()
    expect(starButtons[1]).toHaveFocus()

    await user.keyboard('{Enter}')
    expect(screen.getByTestId('selected-rating-text')).toHaveTextContent(
      '2 out of 5'
    )

    await user.tab()
    await user.tab()
    expect(starButtons[3]).toHaveFocus()

    await user.keyboard(' ')
    expect(screen.getByTestId('selected-rating-text')).toHaveTextContent(
      '4 out of 5'
    )
  })

  it('11. Changing max prop dynamically updates star count, accessible labels, and clamps hover preview safely', async () => {
    const user = userEvent.setup()
    const { rerender } = render(<StarRating max={6} value={4} onChange={() => {}} />)

    const sixButtons = screen.getAllByRole('button')
    expect(sixButtons).toHaveLength(6)
    expect(sixButtons[5]).toHaveAccessibleName('Rate 6 out of 6')

    // Hover star 6, then shrink max to 3 while hovered
    await user.hover(sixButtons[5])
    rerender(<StarRating max={3} value={4} onChange={() => {}} />)

    const threeButtons = screen.getAllByRole('button')
    expect(threeButtons).toHaveLength(3)
    expect(threeButtons[2]).toHaveAccessibleName('Rate 3 out of 3')
    expect(threeButtons[2]).toHaveAttribute('data-fill', 'full')
  })

  it('12a. Safely handles null, undefined, string, Infinity, and negative prop values in StarRating and ProductCard', () => {
    const { rerender } = render(
      <StarRating max={null} value={undefined} onChange={null} />
    )
    expect(screen.getAllByRole('button')).toHaveLength(5)

    rerender(<StarRating max={Number.POSITIVE_INFINITY} value="bad" readOnly />)
    expect(
      screen.getByRole('img', { name: 'Rated 0 out of 5 stars' })
    ).toBeInTheDocument()

    render(
      <ProductCard
        product={{
          id: 'edge-item',
          name: 'Edge Case Stool',
          category: 'Stools',
          material: 'Ash Wood',
          price: '₹4,990',
          averageRating: Number.NaN,
          reviewCount: -10,
          illustration: 'chair',
          description: 'Compact solid ash stool.',
        }}
      />
    )
    const card = screen.getByRole('article', { name: 'Edge Case Stool' })
    expect(
      within(card).getByRole('img', { name: 'Rated 0 out of 5 stars' })
    ).toBeInTheDocument()
    expect(card).toHaveTextContent('0.0 / 5 (0.0 avg • 0 reviews)')
  })

  it('12b. Safely handles invalid maxStars in ReviewForm and escapes HTML/script strings in submitted comments', async () => {
    const user = userEvent.setup()
    render(<ReviewForm productName="Oak Bench" maxStars={invalidMaxValue()} />)

    await user.click(screen.getByRole('button', { name: 'Rate 5 out of 5' }))
    const xssAttempt =
      '<img src=x onerror=alert(1)> Solid joinery and smooth finish!'
    await user.type(
      screen.getByLabelText(/your written review/i),
      xssAttempt
    )
    await user.click(screen.getByRole('button', { name: /submit review/i }))

    const confirmation = screen.getByRole('region', {
      name: /submitted review confirmation/i,
    })
    expect(confirmation).toHaveTextContent(xssAttempt)
    expect(confirmation.querySelector('img[src="x"]')).toBeNull()
  })
})

function invalidMaxValue() {
  return Number.NaN
}
