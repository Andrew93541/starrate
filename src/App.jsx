import { useState } from 'react'
import ProductCard from './components/ProductCard'
import ProductReviewsList from './components/ProductReviewsList'
import ReviewForm from './components/ReviewForm'
import { PRODUCTS } from './data/products'
import './App.css'

function buildInitialReviewsMap() {
  return PRODUCTS.reduce((accumulator, product) => {
    accumulator[product.id] = product.initialReviews || []
    return accumulator
  }, {})
}

function App() {
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id)
  const [reviewsByProduct, setReviewsByProduct] = useState(
    buildInitialReviewsMap
  )

  const selectedProduct =
    PRODUCTS.find((product) => product.id === selectedProductId) || PRODUCTS[0]

  const handleReviewSubmitted = (completedReview) => {
    const targetId = selectedProduct.id
    setReviewsByProduct((prevReviews) => {
      const existingList = prevReviews[targetId] || []
      const newEntry = {
        id: `${targetId}-submitted-${existingList.length + 1}`,
        author: 'You (Verified Reviewer)',
        dateLabel: 'Submitted just now',
        rating: completedReview.rating,
        maxStars: completedReview.maxStars,
        comment: completedReview.comment,
        isNew: true,
      }

      return {
        ...prevReviews,
        [targetId]: [newEntry, ...existingList],
      }
    })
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
                Product cards render <code>StarRating</code> in{' '}
                <code>readOnly</code> mode rounded to the nearest half-star. Select an item to view its reviews or write a new review.
              </p>
            </div>

            <div className="product-grid">
              {PRODUCTS.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isSelected={product.id === selectedProduct.id}
                  onSelectProduct={setSelectedProductId}
                />
              ))}
            </div>
          </section>

          <ProductReviewsList
            products={PRODUCTS}
            selectedProduct={selectedProduct}
            reviewsByProduct={reviewsByProduct}
            onSelectProduct={setSelectedProductId}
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
