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
        <line x1="72" y1="88" x2="60" y2="122" stroke="#6b4423" strokeWidth="6" strokeLinecap="round" />
        <line x1="148" y1="88" x2="160" y2="122" stroke="#6b4423" strokeWidth="6" strokeLinecap="round" />
        <line x1="84" y1="92" x2="82" y2="120" stroke="#8a5a32" strokeWidth="5" strokeLinecap="round" />
        <line x1="136" y1="92" x2="138" y2="120" stroke="#8a5a32" strokeWidth="5" strokeLinecap="round" />
        <path
          d="M68 32 C68 22, 152 22, 152 32 L146 78 L74 78 Z"
          fill="#d9cdb8"
          stroke="#6b4423"
          strokeWidth="4"
          strokeLinejoin="round"
        />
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
        <path
          d="M56 58 L76 58 M144 58 L164 58"
          stroke="#6b4423"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  if (type === 'bookshelf') {
    return (
      <svg
        className="product-card__svg"
        viewBox="0 0 220 140"
        aria-hidden="true"
        focusable="false"
      >
        <ellipse cx="110" cy="126" rx="70" ry="7" fill="#e6dfd5" />
        {/* Upright teak side posts */}
        <line x1="66" y1="18" x2="66" y2="124" stroke="#6b4423" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="154" y1="18" x2="154" y2="124" stroke="#6b4423" strokeWidth="5.5" strokeLinecap="round" />
        {/* 4 horizontal teak shelves */}
        <rect x="58" y="28" width="104" height="6" rx="2.5" fill="#8a5a32" stroke="#4a2e16" strokeWidth="1.5" />
        <rect x="58" y="56" width="104" height="6" rx="2.5" fill="#8a5a32" stroke="#4a2e16" strokeWidth="1.5" />
        <rect x="58" y="84" width="104" height="6" rx="2.5" fill="#8a5a32" stroke="#4a2e16" strokeWidth="1.5" />
        <rect x="58" y="110" width="104" height="6" rx="2.5" fill="#8a5a32" stroke="#4a2e16" strokeWidth="1.5" />
        {/* Decorative books & ceramic vase */}
        <rect x="76" y="38" width="9" height="18" rx="1.5" fill="#b45309" />
        <rect x="87" y="41" width="8" height="15" rx="1.5" fill="#d97706" />
        <rect x="97" y="39" width="10" height="17" rx="1.5" fill="#786b59" />
        <ellipse cx="135" cy="48" rx="8" ry="8" fill="#efe8dc" stroke="#6b4423" strokeWidth="2" />
        <rect x="118" y="67" width="24" height="17" rx="2" fill="#d9cdb8" stroke="#6b4423" strokeWidth="2" />
        <rect x="76" y="94" width="28" height="16" rx="2" fill="#c9beae" stroke="#54341a" strokeWidth="1.8" />
      </svg>
    )
  }

  if (type === 'sideboard') {
    return (
      <svg
        className="product-card__svg"
        viewBox="0 0 220 140"
        aria-hidden="true"
        focusable="false"
      >
        <ellipse cx="110" cy="124" rx="86" ry="7" fill="#e6dfd5" />
        {/* Tapered ash legs */}
        <line x1="48" y1="96" x2="42" y2="121" stroke="#6b4423" strokeWidth="5" strokeLinecap="round" />
        <line x1="172" y1="96" x2="178" y2="121" stroke="#6b4423" strokeWidth="5" strokeLinecap="round" />
        <line x1="88" y1="98" x2="88" y2="119" stroke="#8a5a32" strokeWidth="4" strokeLinecap="round" />
        <line x1="132" y1="98" x2="132" y2="119" stroke="#8a5a32" strokeWidth="4" strokeLinecap="round" />
        {/* Credenza cabinet body */}
        <rect x="36" y="46" width="148" height="52" rx="5" fill="#8a5a32" stroke="#4a2e16" strokeWidth="3" />
        {/* Woven rattan cane door panels */}
        <rect x="44" y="54" width="62" height="36" rx="3" fill="#e6d7be" stroke="#54341a" strokeWidth="2" />
        <rect x="114" y="54" width="62" height="36" rx="3" fill="#e6d7be" stroke="#54341a" strokeWidth="2" />
        {/* Brass door pulls */}
        <circle cx="98" cy="72" r="3" fill="#d97706" />
        <circle cx="122" cy="72" r="3" fill="#d97706" />
      </svg>
    )
  }

  if (type === 'nightstand') {
    return (
      <svg
        className="product-card__svg"
        viewBox="0 0 220 140"
        aria-hidden="true"
        focusable="false"
      >
        <ellipse cx="110" cy="124" rx="64" ry="7" fill="#e6dfd5" />
        {/* Legs */}
        <line x1="74" y1="94" x2="68" y2="121" stroke="#4a2e16" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="146" y1="94" x2="152" y2="121" stroke="#4a2e16" strokeWidth="5.5" strokeLinecap="round" />
        {/* Sheesham cabinet box */}
        <rect x="64" y="40" width="92" height="56" rx="5" fill="#6b4423" stroke="#3b2310" strokeWidth="3" />
        {/* Top drawer */}
        <rect x="71" y="47" width="78" height="18" rx="2.5" fill="#8a5a32" stroke="#3b2310" strokeWidth="2" />
        <line x1="102" y1="56" x2="118" y2="56" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
        {/* Open bedtime cubby */}
        <rect x="71" y="70" width="78" height="19" rx="2.5" fill="#3b2310" />
        <rect x="78" y="81" width="32" height="5" rx="1.5" fill="#efe8dc" />
      </svg>
    )
  }

  if (type === 'lamp') {
    return (
      <svg
        className="product-card__svg"
        viewBox="0 0 220 140"
        aria-hidden="true"
        focusable="false"
      >
        <ellipse cx="110" cy="126" rx="58" ry="6" fill="#e6dfd5" />
        {/* Steam-bent tripod beech legs */}
        <line x1="110" y1="56" x2="78" y2="123" stroke="#8a5a32" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="110" y1="56" x2="142" y2="123" stroke="#8a5a32" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="110" y1="56" x2="110" y2="125" stroke="#6b4423" strokeWidth="4.5" strokeLinecap="round" />
        {/* Brass neck */}
        <line x1="110" y1="44" x2="110" y2="58" stroke="#d97706" strokeWidth="5" />
        {/* Warm linen drum shade */}
        <polygon
          points="82,16 138,16 146,46 74,46"
          fill="#f6efe2"
          stroke="#6b4423"
          strokeWidth="3"
          strokeLinejoin="round"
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
      <line x1="54" y1="62" x2="46" y2="120" stroke="#4a2e16" strokeWidth="6" strokeLinecap="round" />
      <line x1="166" y1="62" x2="174" y2="120" stroke="#4a2e16" strokeWidth="6" strokeLinecap="round" />
      <line x1="70" y1="64" x2="66" y2="114" stroke="#6b4423" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="150" y1="64" x2="154" y2="114" stroke="#6b4423" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="56" y="92" width="108" height="7" rx="3" fill="#8a5a32" />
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
            {safeReviewCount} {safeReviewCount === 1 ? 'review' : 'reviews'})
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
