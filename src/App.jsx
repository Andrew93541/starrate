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
            <span className="site-header__badge">Crafted Living Studio</span>
            <h1 className="site-header__title">STARRATE</h1>
          </div>
          <p className="site-header__tagline">
            Reusable Star-Rating Component for a Furniture Product-Review Section
          </p>
        </div>
      </header>

      <main className="main-content">
        <section
          className="catalog-section"
          aria-labelledby="catalog-heading"
        >
          <div className="section-heading">
            <h2 id="catalog-heading">Featured Furniture Collection</h2>
            <p>
              Average store ratings below use <code>StarRating</code> in{' '}
              <code>readOnly</code> mode rounded to the nearest half-star.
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
    </div>
  )
}

export default App
