import { useEffect, useState } from 'react'
import './ProductInfo.css'

const SWAP_MS = 260 // fade-out time before the new product's text comes in

export default function ProductInfo({ product, index }) {
  const [shown, setShown] = useState({ product, index })
  const [phase, setPhase] = useState('in')

  useEffect(() => {
    if (product.id === shown.product.id) return undefined
    setPhase('out')
    const id = window.setTimeout(() => {
      setShown({ product, index })
      setPhase('in')
    }, SWAP_MS)
    return () => window.clearTimeout(id)
  }, [product, index, shown.product.id])

  const p = shown.product

  return (
    <div className={`product-info is-${phase}`} aria-live="polite">
      <div className="product-info__eyebrow">
        <span className="product-info__index">{String(shown.index + 1).padStart(2, '0')}</span>
        <span className="product-info__rule" aria-hidden="true" />
        <span>{p.category}</span>
      </div>

      <h1 className="product-info__name">{p.name}</h1>
      <p className="product-info__tagline">{p.tagline}</p>
      <p className="product-info__desc">{p.description}</p>

      <dl className="product-info__details">
        {p.details.map((d) => (
          <div className="product-info__row" key={d.label}>
            <dt>{d.label}</dt>
            <dd>{d.value}</dd>
          </div>
        ))}
      </dl>

      <p className="product-info__price">{p.price}</p>
    </div>
  )
}
