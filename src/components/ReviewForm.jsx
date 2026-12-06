import { useId, useState } from 'react'
import StarRating from './StarRating'
import './ReviewForm.css'

const MIN_COMMENT_LENGTH = 20

function ReviewForm({
  productName = 'Nordic Oak Lounge Chair',
  maxStars = 5,
  onReviewSubmitted,
}) {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [submittedReview, setSubmittedReview] = useState(null)
  const [submissionCount, setSubmissionCount] = useState(0)

  const commentInputId = useId()
  const commentHelpId = useId()

  const safeMaxStars =
    typeof maxStars === 'number' && Number.isFinite(maxStars) && maxStars >= 1
      ? Math.floor(maxStars)
      : 5

  const trimmedComment = comment.trim()
  const characterCount = trimmedComment.length
  const remainingCharacters = Math.max(MIN_COMMENT_LENGTH - characterCount, 0)

  const isRatingSelected = rating >= 1 && rating <= safeMaxStars
  const isCommentValid = characterCount >= MIN_COMMENT_LENGTH
  const isSubmitEnabled = isRatingSelected && isCommentValid

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!isSubmitEnabled) {
      return
    }

    const nextCount = submissionCount + 1
    const completedReview = {
      id: nextCount,
      productName,
      rating,
      maxStars: safeMaxStars,
      comment: trimmedComment,
    }

    setSubmittedReview(completedReview)
    setSubmissionCount((prevCount) => prevCount + 1)

    if (typeof onReviewSubmitted === 'function') {
      onReviewSubmitted(completedReview)
    }

    setRating(0)
    setComment('')
  }

  return (
    <div className="review-section">
      <form className="review-form" onSubmit={handleSubmit} noValidate>
        <div className="review-form__header">
          <span className="review-form__eyebrow">Customer Review</span>
          <h2 className="review-form__title">Review {productName}</h2>
          <p className="review-form__subtitle">
            Select a star rating and share at least {MIN_COMMENT_LENGTH} characters about craftsmanship, comfort, or finish.
          </p>
        </div>

        <div className="review-form__field">
          <span className="review-form__label">Your Rating</span>
          <div className="review-form__rating-row">
            <StarRating
              max={safeMaxStars}
              value={rating}
              onChange={setRating}
            />
            <p
              className={[
                'review-form__rating-text',
                isRatingSelected ? 'review-form__rating-text--active' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              data-testid="selected-rating-text"
              aria-live="polite"
            >
              {isRatingSelected
                ? `${rating} out of ${safeMaxStars}`
                : 'No rating selected'}
            </p>
          </div>
          <p className="review-form__hint">
            Hover to preview stars. Click the selected star again to clear your rating.
          </p>
        </div>

        <div className="review-form__field">
          <label className="review-form__label" htmlFor={commentInputId}>
            Your Written Review
          </label>
          <textarea
            id={commentInputId}
            className="review-form__textarea"
            rows={4}
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Describe the build quality, wood grain finish, comfort, and assembly..."
            aria-describedby={commentHelpId}
          />
          <div id={commentHelpId} className="review-form__meta" aria-live="polite">
            <span
              className={[
                'review-form__char-count',
                isCommentValid ? 'review-form__char-count--valid' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              data-testid="comment-char-count"
            >
              {characterCount} / {MIN_COMMENT_LENGTH} minimum characters
            </span>
            <span className="review-form__validation-msg">
              {isCommentValid
                ? 'Comment length requirement met'
                : `${remainingCharacters} more character${remainingCharacters === 1 ? '' : 's'} needed`}
            </span>
          </div>
        </div>

        <div className="review-form__actions">
          <button
            type="submit"
            className="review-form__submit"
            disabled={!isSubmitEnabled}
          >
            Submit Review
          </button>
        </div>
      </form>

      {submittedReview && (
        <section
          className="submitted-review"
          aria-label="Submitted review confirmation"
          aria-live="polite"
        >
          <div className="submitted-review__header">
            <span className="submitted-review__badge">
              Review #{submissionCount} Submitted
            </span>
            <h3 className="submitted-review__title">
              Thank you for reviewing {submittedReview.productName}
            </h3>
          </div>
          <div className="submitted-review__rating">
            <StarRating
              max={submittedReview.maxStars}
              value={submittedReview.rating}
              readOnly
            />
            <span className="submitted-review__score">
              {submittedReview.rating} out of {submittedReview.maxStars}
            </span>
          </div>
          <blockquote className="submitted-review__comment">
            {submittedReview.comment}
          </blockquote>
        </section>
      )}
    </div>
  )
}

export default ReviewForm
