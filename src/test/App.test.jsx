import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../App'
import { REVIEWS_STORAGE_KEY } from '../utils/reviewsStorage'

describe('App integration: ProductCards, ReviewForm, real counts & localStorage', () => {
  it('renders STARRATE header and furniture cards with real review counts and half-star averages', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: /starrate/i })
    ).toBeInTheDocument()

    const chairCard = screen.getByRole('article', {
      name: 'Nordic Oak Lounge Chair',
    })
    const tableCard = screen.getByRole('article', {
      name: 'Walnut Minimalist Coffee Table',
    })

    // Chair has 3 real initial reviews [5, 4, 4] -> 4.33 avg -> 4.5 nearest half-star
    expect(chairCard).toHaveTextContent('4.5 / 5 (4.3 avg • 3 reviews)')
    expect(
      within(chairCard).getByRole('img', { name: 'Rated 4.5 out of 5 stars' })
    ).toBeInTheDocument()
    expect(within(chairCard).getByTestId('readonly-star-4')).toHaveAttribute(
      'data-fill',
      'full'
    )
    expect(within(chairCard).getByTestId('readonly-star-5')).toHaveAttribute(
      'data-fill',
      'half'
    )

    // Table has 3 real initial reviews [4, 4, 3] -> 3.67 avg -> 3.5 nearest half-star
    expect(tableCard).toHaveTextContent('3.5 / 5 (3.7 avg • 3 reviews)')
    expect(
      within(tableCard).getByRole('img', { name: 'Rated 3.5 out of 5 stars' })
    ).toBeInTheDocument()
    expect(within(tableCard).getByTestId('readonly-star-3')).toHaveAttribute(
      'data-fill',
      'full'
    )
    expect(within(tableCard).getByTestId('readonly-star-4')).toHaveAttribute(
      'data-fill',
      'half'
    )
    expect(within(tableCard).getByTestId('readonly-star-5')).toHaveAttribute(
      'data-fill',
      'empty'
    )
  })

  it('prevents read-only product card stars from being clicked or modified', async () => {
    const user = userEvent.setup()
    render(<App />)

    const chairRatingBox = screen.getByTestId('product-rating-nordic-oak-chair')
    const tableRatingBox = screen.getByTestId(
      'product-rating-walnut-coffee-table'
    )

    expect(within(chairRatingBox).queryAllByRole('button')).toHaveLength(0)
    expect(within(tableRatingBox).queryAllByRole('button')).toHaveLength(0)

    const chairRatingImg = within(chairRatingBox).getByRole('img', {
      name: 'Rated 4.5 out of 5 stars',
    })
    await user.hover(chairRatingImg)
    await user.click(chairRatingImg)

    expect(
      within(chairRatingBox).getByRole('img', {
        name: 'Rated 4.5 out of 5 stars',
      })
    ).toBeInTheDocument()
  })

  it('keeps card averages isolated during draft form changes and updates real count + average upon submission', async () => {
    const user = userEvent.setup()
    render(<App />)

    const chairCard = screen.getByRole('article', {
      name: 'Nordic Oak Lounge Chair',
    })
    const tableCard = screen.getByRole('article', {
      name: 'Walnut Minimalist Coffee Table',
    })
    const star1 = screen.getByRole('button', { name: 'Rate 1 out of 5' })
    const star2 = screen.getByRole('button', { name: 'Rate 2 out of 5' })

    // Draft hover & click inside ReviewForm BEFORE submitting does NOT change product cards
    await user.hover(star1)
    await user.click(star2)
    expect(screen.getByTestId('selected-rating-text')).toHaveTextContent(
      '2 out of 5'
    )
    expect(chairCard).toHaveTextContent('4.5 / 5 (4.3 avg • 3 reviews)')
    expect(tableCard).toHaveTextContent('3.5 / 5 (3.7 avg • 3 reviews)')

    // Submit the 2-star review -> Chair real count updates 3 -> 4, real avg (2+5+4+4)/4 = 3.75 -> 4.0 stars
    await user.type(
      screen.getByLabelText(/your written review/i),
      'Comfortable chair overall, though cushion fabric took a week to soften.'
    )
    await user.click(screen.getByRole('button', { name: /submit review/i }))

    expect(chairCard).toHaveTextContent('4.0 / 5 (3.8 avg • 4 reviews)')
    expect(
      within(chairCard).getByRole('img', { name: 'Rated 4 out of 5 stars' })
    ).toBeInTheDocument()
    // Other product cards remain completely unaffected
    expect(tableCard).toHaveTextContent('3.5 / 5 (3.7 avg • 3 reviews)')
  })

  it('allows switching the reviewed furniture item via ProductCard action button', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(
      screen.getByRole('heading', { name: /review nordic oak lounge chair/i })
    ).toBeInTheDocument()

    const tableCard = screen.getByRole('article', {
      name: 'Walnut Minimalist Coffee Table',
    })
    await user.click(
      within(tableCard).getByRole('button', { name: /review this item/i })
    )

    expect(
      screen.getByRole('heading', {
        name: /review walnut minimalist coffee table/i,
      })
    ).toBeInTheDocument()
  })

  it('persists submitted reviews in localStorage across reloads and supports Reset Saved Reviews', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<App />)

    // Submit a 5-star review for Nordic Oak Lounge Chair
    await user.click(screen.getByRole('button', { name: 'Rate 5 out of 5' }))
    await user.type(
      screen.getByLabelText(/your written review/i),
      'Heirloom oak craftsmanship that fits our reading corner wonderfully!'
    )
    await user.click(screen.getByRole('button', { name: /submit review/i }))

    expect(window.localStorage.getItem(REVIEWS_STORAGE_KEY)).toBeTruthy()

    // Unmount and remount App to simulate a full browser reload
    unmount()
    render(<App />)

    const chairCard = screen.getByRole('article', {
      name: 'Nordic Oak Lounge Chair',
    })
    const reviewsSection = screen.getByRole('region', {
      name: /customer reviews for nordic oak lounge chair/i,
    })

    // [5, 5, 4, 4] -> 18 / 4 = 4.5 avg • 4 reviews
    expect(chairCard).toHaveTextContent('4.5 / 5 (4.5 avg • 4 reviews)')
    expect(reviewsSection).toHaveTextContent('You (Verified Reviewer)')
    expect(reviewsSection).toHaveTextContent('Saved Review')
    expect(reviewsSection).toHaveTextContent(
      'Heirloom oak craftsmanship that fits our reading corner wonderfully!'
    )

    // Reset Saved Reviews clears localStorage and restores initial 3 reviews
    await user.click(
      screen.getByRole('button', { name: /reset saved reviews/i })
    )
    expect(window.localStorage.getItem(REVIEWS_STORAGE_KEY)).toBeNull()
    expect(chairCard).toHaveTextContent('4.5 / 5 (4.3 avg • 3 reviews)')
  })

  it('renders all 6 showroom furniture products with exact real review counts and half-star ratings, even if localStorage has corrupted JSON', () => {
    window.localStorage.setItem(REVIEWS_STORAGE_KEY, '{corrupted-json')
    render(<App />)

    const expectedCatalog = [
      {
        name: 'Nordic Oak Lounge Chair',
        aria: 'Rated 4.5 out of 5 stars',
        summary: '4.5 / 5 (4.3 avg • 3 reviews)',
      },
      {
        name: 'Walnut Minimalist Coffee Table',
        aria: 'Rated 3.5 out of 5 stars',
        summary: '3.5 / 5 (3.7 avg • 3 reviews)',
      },
      {
        name: 'Burma Teak Open Bookshelf',
        aria: 'Rated 5 out of 5 stars',
        summary: '5.0 / 5 (5.0 avg • 2 reviews)',
      },
      {
        name: 'Cane & Ashwood Sideboard',
        aria: 'Rated 4 out of 5 stars',
        summary: '4.0 / 5 (4.0 avg • 3 reviews)',
      },
      {
        name: 'Sheesham Platform Bedside Table',
        aria: 'Rated 3 out of 5 stars',
        summary: '3.0 / 5 (3.0 avg • 2 reviews)',
      },
      {
        name: 'Bentwood Brass Floor Lamp',
        aria: 'Rated 2.5 out of 5 stars',
        summary: '2.5 / 5 (2.3 avg • 3 reviews)',
      },
    ]

    expect(screen.getAllByRole('article')).toHaveLength(6)

    expectedCatalog.forEach(({ name, aria, summary }) => {
      const card = screen.getByRole('article', { name })
      expect(within(card).getByRole('img', { name: aria })).toBeInTheDocument()
      expect(card).toHaveTextContent(summary)
    })
  })
})
