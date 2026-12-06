import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ReviewForm from '../components/ReviewForm'

describe('ReviewForm component and state lifting', () => {
  it('starts with unselected rating, 0 characters, and disabled submit button', () => {
    render(<ReviewForm productName="Nordic Oak Lounge Chair" />)

    expect(screen.getByTestId('selected-rating-text')).toHaveTextContent(
      'No rating selected'
    )
    expect(screen.getByTestId('comment-char-count')).toHaveTextContent(
      '0 / 20 minimum characters'
    )
    expect(screen.getByRole('button', { name: /submit review/i })).toBeDisabled()
    expect(
      screen.queryByRole('region', { name: /submitted review confirmation/i })
    ).not.toBeInTheDocument()
  })

  it('owns selected rating in parent state, keeps hover local to StarRating, and clears on second click', async () => {
    const user = userEvent.setup()
    render(<ReviewForm />)

    const star4 = screen.getByRole('button', { name: 'Rate 4 out of 5' })
    const star2 = screen.getByRole('button', { name: 'Rate 2 out of 5' })
    const ratingText = screen.getByTestId('selected-rating-text')

    // Select 4 stars -> parent updates selected rating text
    await user.click(star4)
    expect(ratingText).toHaveTextContent('4 out of 5')

    // Hover over star 2 -> child previews 2 stars, but parent state stays 4 out of 5
    await user.hover(star2)
    expect(ratingText).toHaveTextContent('4 out of 5')
    fireEvent.mouseLeave(screen.getByRole('group', { name: /star rating/i }))

    // Click star 4 again -> clears parent rating back to unselected
    await user.click(star4)
    expect(ratingText).toHaveTextContent('No rating selected')
  })

  it('keeps submit disabled until a rating is selected AND trimmed comment has at least 20 characters', async () => {
    const user = userEvent.setup()
    render(<ReviewForm />)

    const submitButton = screen.getByRole('button', { name: /submit review/i })
    const textarea = screen.getByLabelText(/your written review/i)
    const star5 = screen.getByRole('button', { name: 'Rate 5 out of 5' })

    // Case 1: Valid comment (>= 20 chars) but NO rating -> disabled
    await user.type(
      textarea,
      'Solid oak frame with remarkably comfortable cushions.'
    )
    expect(submitButton).toBeDisabled()

    // Case 2: Select rating -> both valid -> enabled
    await user.click(star5)
    expect(submitButton).toBeEnabled()

    // Case 3: Clear rating via second click -> disabled again
    await user.click(star5)
    expect(submitButton).toBeDisabled()

    // Case 4: Rating selected, but comment has 19 characters -> disabled
    await user.click(star5)
    await user.clear(textarea)
    await user.type(textarea, '1234567890123456789') // 19 chars
    expect(screen.getByTestId('comment-char-count')).toHaveTextContent(
      '19 / 20 minimum characters'
    )
    expect(submitButton).toBeDisabled()

    // Case 5: Padding with trailing spaces does not bypass 20-char trimmed check
    await user.type(textarea, '     ')
    expect(screen.getByTestId('comment-char-count')).toHaveTextContent(
      '19 / 20 minimum characters'
    )
    expect(submitButton).toBeDisabled()

    // Case 6: 20 trimmed characters (even with surrounding whitespace) enables submit
    await user.clear(textarea)
    await user.type(textarea, '  12345678901234567890  ')
    expect(screen.getByTestId('comment-char-count')).toHaveTextContent(
      '20 / 20 minimum characters'
    )
    expect(submitButton).toBeEnabled()
  })

  it('submits valid review, displays confirmation summary with read-only stars, and resets form state', async () => {
    const user = userEvent.setup()
    const onSubmitted = vi.fn()
    render(
      <ReviewForm
        productName="Walnut Minimalist Coffee Table"
        onReviewSubmitted={onSubmitted}
      />
    )

    const star4 = screen.getByRole('button', { name: 'Rate 4 out of 5' })
    const textarea = screen.getByLabelText(/your written review/i)
    const submitButton = screen.getByRole('button', { name: /submit review/i })

    await user.click(star4)
    await user.type(
      textarea,
      'Beautiful walnut grain and sturdy joinery that assembled in ten minutes.'
    )
    expect(onSubmitted).not.toHaveBeenCalled()

    await user.click(submitButton)

    expect(onSubmitted).toHaveBeenCalledTimes(1)
    expect(onSubmitted).toHaveBeenCalledWith({
      id: 1,
      productName: 'Walnut Minimalist Coffee Table',
      rating: 4,
      maxStars: 5,
      comment:
        'Beautiful walnut grain and sturdy joinery that assembled in ten minutes.',
    })

    const confirmation = screen.getByRole('region', {
      name: /submitted review confirmation/i,
    })
    expect(confirmation).toHaveTextContent('Review #1 Submitted')
    expect(confirmation).toHaveTextContent(
      'Thank you for reviewing Walnut Minimalist Coffee Table'
    )
    expect(confirmation).toHaveTextContent('4 out of 5')
    expect(confirmation).toHaveTextContent(
      'Beautiful walnut grain and sturdy joinery that assembled in ten minutes.'
    )
    expect(
      screen.getByRole('img', { name: 'Rated 4 out of 5 stars' })
    ).toBeInTheDocument()

    // Form resets after submission
    expect(screen.getByTestId('selected-rating-text')).toHaveTextContent(
      'No rating selected'
    )
    expect(textarea).toHaveValue('')
    expect(submitButton).toBeDisabled()
  })
})
