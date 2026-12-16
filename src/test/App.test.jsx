import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../App'

describe('App integration: ProductCards and ReviewForm', () => {
  it('renders STARRATE header and two furniture product cards with different half-star averages', () => {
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

    // 4.4 raw average -> 4.5 nearest half-star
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

    // 3.6 raw average -> 3.5 nearest half-star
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

    // Product card rating boxes contain zero interactive buttons
    expect(within(chairRatingBox).queryAllByRole('button')).toHaveLength(0)
    expect(within(tableRatingBox).queryAllByRole('button')).toHaveLength(0)

    const chairRatingImg = within(chairRatingBox).getByRole('img', {
      name: 'Rated 4.5 out of 5 stars',
    })
    await user.hover(chairRatingImg)
    await user.click(chairRatingImg)

    // Rating remains 4.5 out of 5
    expect(
      within(chairRatingBox).getByRole('img', {
        name: 'Rated 4.5 out of 5 stars',
      })
    ).toBeInTheDocument()
  })

  it('keeps product card averages unchanged when hovering, selecting, clearing, or submitting in ReviewForm', async () => {
    const user = userEvent.setup()
    render(<App />)

    const star1 = screen.getByRole('button', { name: 'Rate 1 out of 5' })
    const star2 = screen.getByRole('button', { name: 'Rate 2 out of 5' })

    // Hover and click interactive form stars
    await user.hover(star1)
    await user.click(star2)
    expect(screen.getByTestId('selected-rating-text')).toHaveTextContent(
      '2 out of 5'
    )

    // Both product cards keep their exact original read-only averages
    expect(
      screen.getByRole('img', { name: 'Rated 4.5 out of 5 stars' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'Rated 3.5 out of 5 stars' })
    ).toBeInTheDocument()

    // Submit a 2-star review and verify product card averages still do not mutate
    await user.type(
      screen.getByLabelText(/your written review/i),
      'Comfortable chair overall, though cushion fabric took a week to soften.'
    )
    await user.click(screen.getByRole('button', { name: /submit review/i }))

    expect(
      screen.getByRole('img', { name: 'Rated 4.5 out of 5 stars' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'Rated 3.5 out of 5 stars' })
    ).toBeInTheDocument()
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

  it('displays per-card customer reviews, prepends newly submitted reviews, and preserves them across card switches', async () => {
    const user = userEvent.setup()
    render(<App />)

    const reviewsSection = screen.getByRole('region', {
      name: /customer reviews for nordic oak lounge chair/i,
    })
    expect(reviewsSection).toHaveTextContent('Ananya Sharma')
    expect(reviewsSection).toHaveTextContent('Rohan Mehta')

    // Submit a new 5-star review for Nordic Oak Lounge Chair
    await user.click(screen.getByRole('button', { name: 'Rate 5 out of 5' }))
    await user.type(
      screen.getByLabelText(/your written review/i),
      'Heirloom oak craftsmanship that fits our reading corner wonderfully!'
    )
    await user.click(screen.getByRole('button', { name: /submit review/i }))

    expect(reviewsSection).toHaveTextContent('You (Verified Reviewer)')
    expect(reviewsSection).toHaveTextContent('New Review')
    expect(reviewsSection).toHaveTextContent(
      'Heirloom oak craftsmanship that fits our reading corner wonderfully!'
    )

    // Switch to Walnut Minimalist Coffee Table via review filter tabs
    const filterGroup = screen.getByRole('group', {
      name: /filter reviews by furniture product/i,
    })
    await user.click(
      within(filterGroup).getByRole('button', {
        name: /walnut minimalist coffee table/i,
      })
    )

    const tableReviewsSection = screen.getByRole('region', {
      name: /customer reviews for walnut minimalist coffee table/i,
    })
    expect(tableReviewsSection).toHaveTextContent('Priya Nair')
    expect(tableReviewsSection).toHaveTextContent('Vikram Desai')
    expect(tableReviewsSection).not.toHaveTextContent(
      'Heirloom oak craftsmanship that fits our reading corner wonderfully!'
    )

    // Switch back to Nordic Oak Lounge Chair -> submitted review is still preserved!
    await user.click(
      within(filterGroup).getByRole('button', {
        name: /nordic oak lounge chair/i,
      })
    )
    expect(
      screen.getByRole('region', {
        name: /customer reviews for nordic oak lounge chair/i,
      })
    ).toHaveTextContent(
      'Heirloom oak craftsmanship that fits our reading corner wonderfully!'
    )
  })

  it('renders all 6 showroom furniture products with accurate nearest-half-star read-only ratings', () => {
    render(<App />)

    const expectedCatalog = [
      { name: 'Nordic Oak Lounge Chair', aria: 'Rated 4.5 out of 5 stars' },
      { name: 'Walnut Minimalist Coffee Table', aria: 'Rated 3.5 out of 5 stars' },
      { name: 'Burma Teak Open Bookshelf', aria: 'Rated 5 out of 5 stars' },
      { name: 'Cane & Ashwood Sideboard', aria: 'Rated 4 out of 5 stars' },
      { name: 'Sheesham Platform Bedside Table', aria: 'Rated 3 out of 5 stars' },
      { name: 'Bentwood Brass Floor Lamp', aria: 'Rated 2.5 out of 5 stars' },
    ]

    expect(screen.getAllByRole('article')).toHaveLength(6)

    expectedCatalog.forEach(({ name, aria }) => {
      const card = screen.getByRole('article', { name })
      expect(within(card).getByRole('img', { name: aria })).toBeInTheDocument()
    })
  })
})
