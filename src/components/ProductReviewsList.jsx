import { calculateReviewStats } from '../utils/reviewsStorage'
import StarRating from './StarRating'
import './ProductReviewsList.css'

function ProductReviewsList({
  products,
  selectedProduct,
  reviewsByProduct,
  hasCustomReviews = false,
  onSelectProduct,
  onResetReviews,
}) {
  const activeReviews = reviewsByProduct[selectedProduct.id] || []
  const { reviewCount, averageRating } = calculateReviewStats(activeReviews)

  return (
    <section
      className="customer-reviews"
      aria-labelledby="customer-reviews-heading"
    >
      <div className="customer-reviews__header">
        <div className="customer-reviews__title-row">
          <div>
            <span className="customer-reviews__eyebrow">
              Stored Card Review Feed
            </span>
            <h2
              id="customer-reviews-heading"
              className="customer-reviews__title"
            >
              Customer Reviews for {selectedProduct.name}
            </h2>
            <p className="customer-reviews__summary" data-testid="active-review-summary">
              Showing <strong>{reviewCount}</strong>{' '}
              {reviewCount === 1 ? 'review' : 'reviews'} •{' '}
              <strong>{averageRating.toFixed(1)}</strong> real average rating
              (saved automatically in browser storage)
            </p>
          </div>

          {hasCustomReviews && typeof onResetReviews === 'function' && (
            <button
              type="button"
              className="customer-reviews__reset-btn"
              onClick={onResetReviews}
            >
              Reset Saved Reviews
            </button>
          )}
        </div>

        <div
          className="customer-reviews__tabs"
          role="group"
          aria-label="Filter reviews by furniture product"
        >
          {products.map((product) => {
            const count = (reviewsByProduct[product.id] || []).length
            const isActive = product.id === selectedProduct.id

            return (
              <button
                key={product.id}
                type="button"
                className={[
                  'customer-reviews__tab',
                  isActive ? 'customer-reviews__tab--active' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-pressed={isActive}
                onClick={() => onSelectProduct(product.id)}
              >
                <span>{product.name}</span>
                <span className="customer-reviews__tab-count">{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      {activeReviews.length === 0 ? (
        <p className="customer-reviews__empty">
          No customer reviews recorded for this item yet.
        </p>
      ) : (
        <ul className="customer-reviews__list">
          {activeReviews.map((review) => {
            const maxStars = review.maxStars || 5
            return (
              <li
                key={review.id}
                className={[
                  'review-item',
                  review.isNew ? 'review-item--new' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <div className="review-item__top">
                  <div className="review-item__author-group">
                    <span className="review-item__author">{review.author}</span>
                    {review.isNew && (
                      <span className="review-item__new-badge">Saved Review</span>
                    )}
                  </div>
                  <span className="review-item__date">{review.dateLabel}</span>
                </div>

                <div className="review-item__rating-row">
                  <StarRating max={maxStars} value={review.rating} readOnly />
                  <span className="review-item__score">
                    {review.rating} out of {maxStars}
                  </span>
                </div>

                <p className="review-item__comment">{review.comment}</p>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default ProductReviewsList
