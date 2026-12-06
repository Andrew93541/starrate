import { useState } from 'react'
import './StarRating.css'

const FULL_STAR_POINTS =
  '12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26'
const HALF_STAR_POINTS =
  '12,2 8.91,8.26 2,9.27 7,14.14 5.82,21.02 12,17.77'

function normalizeMax(max) {
  if (typeof max === 'number' && Number.isFinite(max) && max >= 1) {
    return Math.floor(max)
  }
  return 5
}

function normalizeValue(value, safeMax) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return 0
  }
  return Math.min(Math.max(value, 0), safeMax)
}

function roundToNearestHalf(value) {
  return Math.round(value * 2) / 2
}

function getStarFillState(starNumber, displayValue) {
  if (displayValue >= starNumber) {
    return 'full'
  }
  if (displayValue >= starNumber - 0.5) {
    return 'half'
  }
  return 'empty'
}

function StarIcon({ fillState, isPreview }) {
  const iconClassName = [
    'star-rating__svg',
    `star-rating__svg--${fillState}`,
    isPreview ? 'star-rating__svg--preview' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <svg
      className={iconClassName}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <polygon className="star-rating__track" points={FULL_STAR_POINTS} />
      {fillState === 'full' && (
        <polygon className="star-rating__fill" points={FULL_STAR_POINTS} />
      )}
      {fillState === 'half' && (
        <polygon className="star-rating__fill" points={HALF_STAR_POINTS} />
      )}
      <polygon className="star-rating__outline" points={FULL_STAR_POINTS} />
    </svg>
  )
}

function StarRating({ max = 5, value = 0, onChange, readOnly = false }) {
  const [hoverValue, setHoverValue] = useState(0)

  const safeMax = normalizeMax(max)
  const safeValue = normalizeValue(value, safeMax)
  const stars = Array.from({ length: safeMax }, (_, index) => index + 1)

  if (readOnly) {
    const roundedAverage = roundToNearestHalf(safeValue)

    return (
      <div
        className="star-rating star-rating--readonly"
        role="img"
        aria-label={`Rated ${roundedAverage} out of ${safeMax} stars`}
      >
        {stars.map((starNumber) => {
          const fillState = getStarFillState(starNumber, roundedAverage)
          return (
            <span
              key={starNumber}
              className="star-rating__readonly-star"
              data-testid={`readonly-star-${starNumber}`}
              data-fill={fillState}
            >
              <StarIcon fillState={fillState} isPreview={false} />
            </span>
          )
        })}
      </div>
    )
  }

  const selectedWholeRating = Math.round(safeValue)
  const clampedHoverValue = Math.min(hoverValue, safeMax)
  const isHovering = clampedHoverValue > 0
  const activeDisplayValue = isHovering ? clampedHoverValue : selectedWholeRating

  const handleStarClick = (starNumber) => {
    const nextRating = selectedWholeRating === starNumber ? 0 : starNumber
    if (nextRating === 0) {
      setHoverValue(0)
    }
    if (typeof onChange === 'function') {
      onChange(nextRating)
    }
  }

  return (
    <div
      className="star-rating star-rating--interactive"
      role="group"
      aria-label="Star rating"
      onMouseLeave={() => setHoverValue(0)}
    >
      {stars.map((starNumber) => {
        const fillState = getStarFillState(starNumber, activeDisplayValue)
        const isSelected = selectedWholeRating === starNumber

        return (
          <button
            key={starNumber}
            type="button"
            className={[
              'star-rating__button',
              isSelected ? 'star-rating__button--selected' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-label={`Rate ${starNumber} out of ${safeMax}`}
            aria-pressed={isSelected}
            data-fill={fillState}
            data-preview={
              isHovering && starNumber <= clampedHoverValue ? 'true' : 'false'
            }
            onMouseEnter={() => setHoverValue(starNumber)}
            onClick={() => handleStarClick(starNumber)}
          >
            <StarIcon
              fillState={fillState}
              isPreview={isHovering && starNumber <= clampedHoverValue}
            />
          </button>
        )
      })}
    </div>
  )
}

export default StarRating
