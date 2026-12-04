import { useState } from 'react'
import { products } from '../../data/products.js'
import { useAutoRotate } from '../../hooks/useAutoRotate.js'
import ProductInfo from './ProductInfo.jsx'
import RingShowcase from './RingShowcase.jsx'
import './Hero.css'

const COUNT = products.length
const AUTO_ROTATE_MS = 5000
const mod = (n, m) => ((n % m) + m) % m

export default function Hero() {
  // `step` only ever counts up/down (never wraps), so the ring keeps turning
  // the same way from product 6 back to product 1. Active product = step mod 6.
  const [step, setStep] = useState(0)
  const [hovering, setHovering] = useState(false) // cursor is over the showcase
  const [dragging, setDragging] = useState(false)
  const active = mod(step, COUNT)

  useAutoRotate({
    enabled: !hovering && !dragging,
    delay: AUTO_ROTATE_MS,
    resetKey: step,
    onTick: () => setStep((s) => s + 1),
  })

  return (
    <section className="hero" aria-label="Featured products">
      <div className="hero__info">
        <ProductInfo product={products[active]} index={active} />
      </div>

      <RingShowcase
        products={products}
        step={step}
        onStepChange={setStep}
        onHoverChange={setHovering}
        onDragChange={setDragging}
      />
    </section>
  )
}
