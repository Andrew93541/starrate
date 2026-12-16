import { useState } from 'react'
import ProductCard from './components/ProductCard'
import ProductReviewsList from './components/ProductReviewsList'
import ReviewForm from './components/ReviewForm'
import { PRODUCTS } from './data/products'
import {
  buildDefaultReviewsMap,
  calculateReviewStats,
  clearStoredReviews,
  loadStoredReviews,
  saveStoredReviews,
} from './utils/reviewsStorage'
import './App.css'

function App() {
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id)
  const [reviewsByProduct, setReviewsByProduct] = useState(() =>
    loadStoredReviews(PRODUCTS)
  )

  const selectedProduct =
    PRODUCTS.find((product) => product.id === selectedProductId) || PRODUCTS[0]

  const hasCustomReviews = Object.values(reviewsByProduct).some((list) =>
    list.some((review) => review.isNew)
  )

  const handleReviewSubmitted = (completedReview) => {
    const targetId = selectedProduct.id
    setReviewsByProduct((prevReviews) => {
      const existingList = prevReviews[targetId] || []
      const newEntry = {
        id: `${targetId}-submitted-${Date.now()}-${existingList.length + 1}`,
        author: 'You (Verified Reviewer)',
        dateLabel: 'Saved review',
        rating: completedReview.rating,
        maxStars: completedReview.maxStars,
        comment: completedReview.comment,
        isNew: true,
      }

      const nextReviews = {
        ...prevReviews,
        [targetId]: [newEntry, ...existingList],
      }
      saveStoredReviews(nextReviews)
      return nextReviews
    })
  }

  const handleResetReviews = () => {
    clearStoredReviews()
    setReviewsByProduct(buildDefaultReviewsMap(PRODUCTS))
  }

  return (
    <div className="starrate-page">
      <header className="site-header">
        <div className="site-header__inner">
          <div className="site-header__brand">
            <span className="site-header__badge">Crafted Living Furniture Studio</span>
            <h1 className="site-header__title">STARRATE</h1>
          </div>
          <p className="site-header__tagline">
            Artisan solid-wood furniture &amp; verified customer craftsmanship reviews
          </p>
        </div>
      </header>

      <main className="main-content">
        <div className="showroom-column">
          <section
            className="catalog-section"
            aria-labelledby="catalog-heading"
          >
            <div className="section-heading">
              <span className="section-heading__eyebrow">Showroom Averages</span>
              <h2 id="catalog-heading">Featured Furniture Collection</h2>
              <p>
                Product cards compute real review counts and averages from stored
                reviews and render <code>StarRating</code> in <code>readOnly</code>{' '}
                mode rounded to the nearest half-star.
              </p>
            </div>

            <div className="product-grid">
              {PRODUCTS.map((product) => {
                const stats = calculateReviewStats(reviewsByProduct[product.id])
                return (
                  <ProductCard
                    key={product.id}
                    product={{
                      ...product,
                      averageRating: stats.averageRating,
                      reviewCount: stats.reviewCount,
                    }}
                    isSelected={product.id === selectedProduct.id}
                    onSelectProduct={setSelectedProductId}
                  />
                )
              })}
            </div>
          </section>

          <ProductReviewsList
            products={PRODUCTS}
            selectedProduct={selectedProduct}
            reviewsByProduct={reviewsByProduct}
            hasCustomReviews={hasCustomReviews}
            onSelectProduct={setSelectedProductId}
            onResetReviews={handleResetReviews}
          />
        </div>

        <section
          className="review-panel"
          aria-label="Customer product review form"
        >
          <ReviewForm
            key={selectedProduct.id}
            productName={selectedProduct.name}
            onReviewSubmitted={handleReviewSubmitted}
          />
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <span>
            <strong>STARRATE</strong> • Case Study No. 57 — Reusable Star-Rating Component
          </span>
          <span>MCA Semester I • Full Stack Development I</span>
        </div>
      </footer>
    </div>
  )
}

export default App
