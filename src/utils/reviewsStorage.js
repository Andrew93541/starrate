export const REVIEWS_STORAGE_KEY = 'starrate_reviews_v1'

export function buildDefaultReviewsMap(products) {
  return products.reduce((accumulator, product) => {
    accumulator[product.id] = Array.isArray(product.initialReviews)
      ? [...product.initialReviews]
      : []
    return accumulator
  }, {})
}

function isValidStoredReview(entry) {
  return (
    entry &&
    typeof entry === 'object' &&
    typeof entry.id === 'string' &&
    typeof entry.author === 'string' &&
    typeof entry.comment === 'string' &&
    typeof entry.rating === 'number' &&
    Number.isFinite(entry.rating) &&
    entry.rating >= 1 &&
    entry.rating <= 5
  )
}

export function loadStoredReviews(products) {
  const defaults = buildDefaultReviewsMap(products)

  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return defaults
    }

    const rawJson = window.localStorage.getItem(REVIEWS_STORAGE_KEY)
    if (!rawJson) {
      return defaults
    }

    const parsed = JSON.parse(rawJson)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return defaults
    }

    const merged = { ...defaults }
    for (const product of products) {
      const candidateList = parsed[product.id]
      if (Array.isArray(candidateList)) {
        const validItems = candidateList.filter(isValidStoredReview)
        if (validItems.length > 0) {
          merged[product.id] = validItems
        }
      }
    }

    return merged
  } catch {
    return defaults
  }
}

export function saveStoredReviews(reviewsByProduct) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(
        REVIEWS_STORAGE_KEY,
        JSON.stringify(reviewsByProduct)
      )
    }
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function clearStoredReviews() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(REVIEWS_STORAGE_KEY)
    }
  } catch {
    // Ignore storage errors gracefully
  }
}

export function calculateReviewStats(reviews = []) {
  if (!Array.isArray(reviews) || reviews.length === 0) {
    return { reviewCount: 0, averageRating: 0 }
  }

  const validRatings = reviews
    .map((item) => item?.rating)
    .filter((rating) => typeof rating === 'number' && Number.isFinite(rating))

  if (validRatings.length === 0) {
    return { reviewCount: 0, averageRating: 0 }
  }

  const total = validRatings.reduce((sum, rating) => sum + rating, 0)
  return {
    reviewCount: validRatings.length,
    averageRating: total / validRatings.length,
  }
}
