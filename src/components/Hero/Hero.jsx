import { useCallback, useState } from 'react'
import { products } from '../../data/products.js'
import { useAutoRotate } from '../../hooks/useAutoRotate.js'
import CategoryNav from '../CategoryNav/CategoryNav.jsx'
import HeroBackdrop, { Dust } from './HeroBackdrop.jsx'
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
  const [hovering, setHovering] = useState(false) // cursor is over the ring
  const [dragging, setDragging] = useState(false)
  const [resumes, setResumes] = useState(0) // bumps when a pause ends: the 5 s restarts
  const active = mod(step, COUNT)
  const running = !hovering && !dragging

  useAutoRotate({
    enabled: running,
    delay: AUTO_ROTATE_MS,
    resetKey: step,
    onTick: () => setStep((s) => s + 1),
  })

  const handleHover = useCallback((isOver) => {
    setHovering(isOver)
    if (!isOver) setResumes((n) => n + 1)
  }, [])

  const handleDrag = useCallback((isDragging) => {
    setDragging(isDragging)
    if (!isDragging) setResumes((n) => n + 1)
  }, [])

  // Category click: turn the shorter way round to that product.
  const goTo = useCallback((index) => {
    setStep((s) => {
      let delta = mod(index - mod(s, COUNT), COUNT)
      if (delta > COUNT / 2) delta -= COUNT
      return s + delta
    })
  }, [])

  return (
    <section className="hero" aria-label="Featured products" style={{ '--accent': products[active].accent }}>
      <HeroBackdrop />

      <RingShowcase
        products={products}
        step={step}
        onStepChange={setStep}
        onHoverChange={handleHover}
        onDragChange={handleDrag}
      />

      <Dust />

      <ProductInfo product={products[active]} index={active} total={COUNT} />

      <CategoryNav
        items={products}
        activeIndex={active}
        cycleKey={`${step}.${resumes}`}
        paused={!running}
        duration={AUTO_ROTATE_MS}
        onSelect={goTo}
      />
    </section>
  )
}
