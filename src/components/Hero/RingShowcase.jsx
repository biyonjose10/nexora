import { useCallback, useEffect, useRef, useState } from 'react'
import ProductCard from './ProductCard.jsx'
import './RingShowcase.css'

// Feel knobs
const DRAG_DEG_PER_PX = 0.22 // ~270px of drag moves the ring by one card
const DRAG_THRESHOLD = 4 // px of movement before a press counts as a drag
const TILT_MAX_X = 9 // deg, lean up/down
const TILT_MAX_Y = 13 // deg, turn left/right
const TILT_EASE = 0.09 // share of the gap closed per 60fps frame (lower = softer)
// Where the front card sits in the hero box (keep in step with RingShowcase.css)
const CARD_CX = 0.639
const CARD_CY = 0.434

const mod = (n, m) => ((n % m) + m) % m
const clamp1 = (v) => Math.min(1, Math.max(-1, v))

export default function RingShowcase({ products, step, onStepChange, onHoverChange, onDragChange }) {
  const count = products.length
  const stepDeg = 360 / count
  const active = mod(step, count)

  const layerRef = useRef(null)
  const hitRef = useRef(null)
  const ringRef = useRef(null)
  const tiltEls = useRef([])
  const dragRef = useRef(null)
  const [dragStep, setDragStep] = useState(null) // card nearest the front while dragging

  // ---- Cursor tilt of the active card: rAF + direct style writes, no re-render per move ----
  const tilt = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0, last: 0 })
  const activeRef = useRef(active)

  const frame = useCallback((now) => {
    const t = tilt.current
    const dt = t.last ? Math.min(now - t.last, 64) : 16.67
    t.last = now
    const k = 1 - Math.pow(1 - TILT_EASE, dt / 16.67)
    t.x += (t.tx - t.x) * k
    t.y += (t.ty - t.y) * k
    const el = tiltEls.current[activeRef.current]
    if (el) el.style.transform = `rotateX(${t.x.toFixed(3)}deg) rotateY(${t.y.toFixed(3)}deg)`
    if (Math.abs(t.tx - t.x) < 0.01 && Math.abs(t.ty - t.y) < 0.01) {
      t.raf = 0
      t.last = 0
      return
    }
    t.raf = requestAnimationFrame(frame)
  }, [])

  const kickTilt = useCallback(() => {
    if (!tilt.current.raf) tilt.current.raf = requestAnimationFrame(frame)
  }, [frame])

  useEffect(() => {
    const t = tilt.current
    return () => cancelAnimationFrame(t.raf)
  }, [])

  // When the active card changes, the old one eases back to flat (CSS transition)
  // and the new one starts from flat, then follows the cursor.
  useEffect(() => {
    const prev = activeRef.current
    if (prev === active) return
    const old = tiltEls.current[prev]
    if (old) old.style.transform = ''
    tilt.current.x = 0
    tilt.current.y = 0
    activeRef.current = active
    kickTilt()
  }, [active, kickTilt])

  const setTiltTarget = (x, y) => {
    tilt.current.tx = x
    tilt.current.ty = y
    kickTilt()
  }

  // ---- Pointer handling on the hit area: hover pause, tilt, drag ----
  const handlePointerEnter = (e) => {
    if (e.pointerType === 'mouse') onHoverChange(true)
  }

  const handlePointerLeave = (e) => {
    if (e.pointerType === 'mouse') onHoverChange(false)
    setTiltTarget(0, 0)
  }

  const handlePointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    const rot = -step * stepDeg
    dragRef.current = { id: e.pointerId, startX: e.clientX, startRot: rot, rot, moved: false }
  }

  const handlePointerMove = (e) => {
    const d = dragRef.current
    if (d && d.id === e.pointerId) {
      const dx = e.clientX - d.startX
      if (!d.moved) {
        if (Math.abs(dx) < DRAG_THRESHOLD) return
        d.moved = true
        hitRef.current.setPointerCapture(e.pointerId)
        hitRef.current.classList.add('is-dragging')
        ringRef.current.classList.add('is-dragging')
        onDragChange(true)
        setTiltTarget(0, 0)
      }
      d.rot = d.startRot + dx * DRAG_DEG_PER_PX
      ringRef.current.style.setProperty('--rot', `${d.rot}deg`)
      const nearest = Math.round(-d.rot / stepDeg)
      setDragStep((s) => (s === nearest ? s : nearest))
      return
    }

    if (e.pointerType !== 'mouse') return
    const rect = layerRef.current.getBoundingClientRect()
    const nx = clamp1((e.clientX - (rect.left + rect.width * CARD_CX)) / (rect.width * 0.26))
    const ny = clamp1((e.clientY - (rect.top + rect.height * CARD_CY)) / (rect.height * 0.4))
    // Cursor on the right -> the card turns its face to the left (and vice versa).
    // Cursor at the top -> the top edge leans toward the viewer (and vice versa).
    setTiltTarget(ny * TILT_MAX_X, -nx * TILT_MAX_Y)
  }

  // A click (no drag) on a side card turns the ring the shorter way to bring it to the front.
  // Cards ignore the pointer, so find the one under the cursor from their on-screen boxes,
  // preferring the card nearest the front when boxes overlap.
  const clickCard = (x, y) => {
    let best = null
    tiltEls.current.forEach((el, i) => {
      if (!el) return
      const r = el.getBoundingClientRect()
      if (x < r.left || x > r.right || y < r.top || y > r.bottom) return
      const dist = Math.min(mod(i - active, count), mod(active - i, count))
      if (!best || dist < best.dist) best = { i, dist }
    })
    if (!best || best.dist === 0) return
    let delta = mod(best.i - active, count)
    if (delta > count / 2) delta -= count
    onStepChange(step + delta)
  }

  const endDrag = (e) => {
    const d = dragRef.current
    if (!d || d.id !== e.pointerId) return
    dragRef.current = null
    if (!d.moved) {
      clickCard(e.clientX, e.clientY)
      return
    }
    const finalStep = Math.round(-d.rot / stepDeg)
    const ring = ringRef.current
    ring.classList.remove('is-dragging')
    hitRef.current.classList.remove('is-dragging')
    // Set it directly too: if we snap back to the same card React sees no change to write.
    ring.style.setProperty('--rot', `${-finalStep * stepDeg}deg`)
    setDragStep(null)
    onDragChange(false)
    onStepChange(finalStep)
  }

  const shownActive = mod(dragStep ?? step, count)

  return (
    <>
      <div className="hero__ring-layer" ref={layerRef} aria-hidden="true">
        <div className="ring-stage">
          <div className="ring-floor" />
          <div
            className="ring"
            ref={ringRef}
            style={{ '--rot': `${-step * stepDeg}deg`, '--step': `${stepDeg}deg` }}
          >
            {products.map((p, i) => (
              <ProductCard
                key={p.id}
                product={p}
                index={i}
                distance={Math.min(mod(i - shownActive, count), mod(shownActive - i, count))}
                tiltRef={(el) => {
                  tiltEls.current[i] = el
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <div
        className="ring-hit"
        ref={hitRef}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        role="region"
        aria-roledescription="carousel"
        aria-label={`Product showcase, showing ${products[active].name}. Drag to spin the ring.`}
      />
    </>
  )
}
