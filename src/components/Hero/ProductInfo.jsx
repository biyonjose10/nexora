import { useEffect, useState } from 'react'
import './ProductInfo.css'

const LEAVE_MS = 320 // old copy slides out, then the new copy rises in
const pad = (n) => String(n).padStart(2, '0')

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h9.5M8.5 3.8 12.7 8l-4.2 4.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Left side of the hero: "01 / 06 —— CATEGORY", a two-line headline
 * (bold sans + italic serif) and the two calls to action.
 * Each line sits in a mask; on a product change the old lines slide up and out,
 * then the new ones rise in one after another (keyed spans restart the animation).
 */
// Magnetic pull: offset from the button's centre, up to 13px across and 9px down/up.
function magnet(e) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) - 0.5) * 26}px`)
  el.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) - 0.5) * 18}px`)
}
function release(e) {
  e.currentTarget.style.setProperty('--mx', '0px')
  e.currentTarget.style.setProperty('--my', '0px')
}

export default function ProductInfo({ product, index, total }) {
  const [shown, setShown] = useState({ product, index })
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (product.id === shown.product.id) return undefined
    setLeaving(true)
    const id = window.setTimeout(() => {
      setShown({ product, index })
      setLeaving(false)
    }, LEAVE_MS)
    return () => window.clearTimeout(id)
  }, [product, index, shown.product.id])

  const p = shown.product
  const [lead, tail] = p.headline
  const k = p.id

  return (
    <div className={`product-info${leaving ? ' is-leaving' : ''}`}>
      <div className="product-info__top">
        <p className="product-info__eyebrow">
          <span className="product-info__mask">
            <span key={`${k}-n`} className="product-info__rise" style={{ '--d': '0s' }}>
              {pad(shown.index + 1)} <span className="product-info__slash">/</span> {pad(total)}
            </span>
          </span>
          <span className="product-info__rule" aria-hidden="true" />
          <span className="product-info__mask">
            <span key={`${k}-c`} className="product-info__rise product-info__category" style={{ '--d': '0.04s' }}>
              {p.category}
            </span>
          </span>
        </p>

        <h1 className="product-info__title" aria-live="polite">
          <span className="product-info__mask product-info__mask--title">
            <span key={`${k}-a`} className="product-info__rise product-info__lead" style={{ '--d': '0.08s' }}>
              {lead}
            </span>
          </span>
          <span className="product-info__mask product-info__mask--title">
            <span key={`${k}-b`} className="product-info__rise product-info__tail" style={{ '--d': '0.16s' }}>
              {tail}
            </span>
          </span>
        </h1>
      </div>

      <div className="product-info__actions">
        <a href="#shop" className="product-info__cta" onClick={(e) => e.preventDefault()} onMouseMove={magnet} onMouseLeave={release}>
          <span className="product-info__mask">
            <span key={`${k}-s`} className="product-info__rise" style={{ '--d': '0.22s' }}>
              {p.cta}
            </span>
          </span>
          <span className="product-info__cta-icon">
            <ArrowRight />
          </span>
        </a>
        <a href="#categories" className="product-info__browse" onClick={(e) => e.preventDefault()}>
          Browse all {total} categories
        </a>
      </div>
    </div>
  )
}
