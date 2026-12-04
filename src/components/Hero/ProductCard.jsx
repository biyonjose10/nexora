import './ProductCard.css'

function CardMedia({ product, decorative }) {
  return (
    <div className="ring-card__media">
      {product.image ? (
        <img
          src={product.image}
          alt={decorative ? '' : product.name}
          draggable={false}
          decoding="async"
        />
      ) : (
        <div className="ring-card__placeholder" />
      )}
    </div>
  )
}

/**
 * One card on the ring: a full-bleed product photo. `distance` = places from the
 * front card (0 = active, 1 = beside it, 2 = towards the back, 3 = directly behind).
 * Dimming goes on the faces only: opacity/filter on a preserve-3d element flattens it.
 */
export default function ProductCard({ product, index, distance, tiltRef }) {
  return (
    <div className={`ring-card ring-card--d${distance}`} style={{ '--i': index, '--accent': product.accent }}>
      <div className="ring-card__float">
        <div className="ring-card__tilt" ref={tiltRef}>
          <div className="ring-card__face ring-card__face--front">
            <CardMedia product={product} />
            <span className="ring-card__shine" aria-hidden="true" />
          </div>
          <div className="ring-card__face ring-card__face--back" aria-hidden="true">
            <CardMedia product={product} decorative />
          </div>
          <div className="ring-card__reflection" aria-hidden="true">
            <CardMedia product={product} decorative />
          </div>
        </div>
      </div>
    </div>
  )
}
