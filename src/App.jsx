import { useState } from 'react'
import ProductCard from './components/ProductCard'
import ReviewForm from './components/ReviewForm'
import { PRODUCTS } from './data/products'
import './App.css'

function App() {
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id)

  const selectedProduct =
    PRODUCTS.find((product) => product.id === selectedProductId) || PRODUCTS[0]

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
        <section
          className="catalog-section"
          aria-labelledby="catalog-heading"
        >
          <div className="section-heading">
            <span className="section-heading__eyebrow">Showroom Averages</span>
            <h2 id="catalog-heading">Featured Furniture Collection</h2>
            <p>
              Product cards render <code>StarRating</code> in{' '}
              <code>readOnly</code> mode rounded to the nearest half-star. Select an item to write a review.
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

        <section
          className="review-panel"
          aria-label="Customer product review form"
        >
          <ReviewForm
            key={selectedProduct.id}
            productName={selectedProduct.name}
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
