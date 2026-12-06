import StarRating from './StarRating'
import './ProductCard.css'

function FurnitureIllustration({ type }) {
  if (type === 'chair') {
    return (
      <svg
        className="product-card__svg"
        viewBox="0 0 220 140"
        aria-hidden="true"
        focusable="false"
      >
        <ellipse cx="110" cy="124" rx="74" ry="8" fill="#e6dfd5" />
        {/* Back legs & front legs */}
        <line x1="72" y1="88" x2="60" y2="122" stroke="#6b4423" strokeWidth="6" strokeLinecap="round" />
        <line x1="148" y1="88" x2="160" y2="122" stroke="#6b4423" strokeWidth="6" strokeLinecap="round" />
        <line x1="84" y1="92" x2="82" y2="120" stroke="#8a5a32" strokeWidth="5" strokeLinecap="round" />
        <line x1="136" y1="92" x2="138" y2="120" stroke="#8a5a32" strokeWidth="5" strokeLinecap="round" />
        {/* Sculpted oak frame & backrest */}
        <path
          d="M68 32 C68 22, 152 22, 152 32 L146 78 L74 78 Z"
          fill="#d9cdb8"
          stroke="#6b4423"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Seat cushion */}
        <rect
          x="62"
          y="74"
          width="96"
          height="18"
          rx="8"
          fill="#efe8dc"
          stroke="#6b4423"
          strokeWidth="3.5"
        />
        {/* Armrests */}
        <path
          d="M56 58 L76 58 M144 58 L164 58"
          stroke="#6b4423"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  return (
    <svg
      className="product-card__svg"
      viewBox="0 0 220 140"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="110" cy="124" rx="84" ry="8" fill="#e6dfd5" />
      {/* Tapered walnut legs */}
      <line x1="54" y1="62" x2="46" y2="120" stroke="#4a2e16" strokeWidth="6" strokeLinecap="round" />
      <line x1="166" y1="62" x2="174" y2="120" stroke="#4a2e16" strokeWidth="6" strokeLinecap="round" />
      <line x1="70" y1="64" x2="66" y2="114" stroke="#6b4423" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="150" y1="64" x2="154" y2="114" stroke="#6b4423" strokeWidth="4.5" strokeLinecap="round" />
      {/* Lower slatted shelf */}
      <rect x="56" y="92" width="108" height="7" rx="3" fill="#8a5a32" />
      {/* Beveled walnut tabletop */}
      <polygon
        points="32,54 188,54 178,64 42,64"
        fill="#5c3a1d"
        stroke="#3b2310"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <ellipse cx="110" cy="54" rx="78" ry="8" fill="#7c4f29" stroke="#3b2310" strokeWidth="2.5" />
    </svg>
  )
}

function ProductCard({ product, isSelected = false, onSelectProduct }) {
  const safeAverage =
    typeof product?.averageRating === 'number' &&
    Number.isFinite(product.averageRating)
      ? Math.min(Math.max(product.averageRating, 0), 5)
      : 0
  const safeReviewCount =
    typeof product?.reviewCount === 'number' &&
    Number.isFinite(product.reviewCount) &&
    product.reviewCount >= 0
      ? Math.floor(product.reviewCount)
      : 0
  const roundedHalfStar = (Math.round(safeAverage * 2) / 2).toFixed(1)

  return (
    <article
      className={[
        'product-card',
        isSelected ? 'product-card--selected' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={product.name}
    >
      <div className="product-card__media">
        <FurnitureIllustration type={product.illustration} />
        <span className="product-card__category">{product.category}</span>
      </div>

      <div className="product-card__body">
        <div className="product-card__top-row">
          <h3 className="product-card__title">{product.name}</h3>
          <span className="product-card__price">{product.price}</span>
        </div>

        <p className="product-card__material">{product.material}</p>
        <p className="product-card__description">{product.description}</p>

        <div
          className="product-card__rating-box"
          data-testid={`product-rating-${product.id}`}
        >
          <StarRating value={safeAverage} readOnly />
          <span className="product-card__average-text">
            <strong>{roundedHalfStar}</strong> / 5 ({safeAverage.toFixed(1)} avg •{' '}
            {safeReviewCount} reviews)
          </span>
        </div>

        {typeof onSelectProduct === 'function' && (
          <button
            type="button"
            className={[
              'product-card__select-btn',
              isSelected ? 'product-card__select-btn--active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-pressed={isSelected}
            onClick={() => onSelectProduct(product.id)}
          >
            {isSelected ? 'Currently Reviewing' : 'Review This Item'}
          </button>
        )}
      </div>
    </article>
  )
}

export default ProductCard
