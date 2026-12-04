import { useEffect, useRef, useSyncExternalStore } from 'react'
import './JoystickCursor.css'

/*
 * Joystick cursor: a solid dot that tracks the mouse 1:1 and a large translucent
 * circle that trails it on a spring. Mouse/trackpad desktops only; touch and
 * mobile keep the normal system behaviour.
 */

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'
const HTML_CLASS = 'has-joystick-cursor'
const VISIBLE_CLASS = 'is-visible'

/*
 * Outer-circle spring, in "per 60 Hz frame" units:
 *   vel = vel * DAMPING + (target - pos) * STIFFNESS;  pos += vel
 * Every rAF frame is split into equal sub-steps of at most MAX_STEP_MS, with both
 * constants scaled by k = step / FRAME_MS, so it feels the same at 60, 120 or 144 Hz.
 * 0.18 / 0.56 is a damping ratio of about 0.68: roughly 54 ms of trailing lag, one
 * small overshoot after a fast flick, settled within ~0.35 s, no visible wobble.
 */
const STIFFNESS = 0.18
const DAMPING = 0.56
const FRAME_MS = 1000 / 60
const MAX_STEP_MS = 4
const MAX_DT_MS = 64 // a stalled or background tab never makes the circle leap
const REST = 0.05 // px (and px per frame) below which the circle counts as settled

let mediaQuery
function getMediaQuery() {
  if (mediaQuery === undefined) {
    mediaQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia(FINE_POINTER_QUERY)
        : null
  }
  return mediaQuery
}

function subscribe(onChange) {
  const mq = getMediaQuery()
  if (!mq) return () => {}
  if (typeof mq.addEventListener === 'function') {
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }
  mq.addListener(onChange) // Safari < 14
  return () => mq.removeListener(onChange)
}

const getSnapshot = () => Boolean(getMediaQuery()?.matches)
const getServerSnapshot = () => false

function place(el, x, y) {
  el.style.transform = `translate3d(${x}px, ${y}px, 0)`
}

export default function JoystickCursor() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const rootRef = useRef(null)
  const outerRef = useRef(null)
  const innerRef = useRef(null)

  useEffect(() => {
    if (!enabled) return undefined
    const root = rootRef.current
    const outer = outerRef.current
    const inner = innerRef.current
    if (!root || !outer || !inner) return undefined

    const html = document.documentElement
    html.classList.add(HTML_CLASS)

    let targetX = 0
    let targetY = 0
    let x = 0 // outer circle position
    let y = 0
    let vx = 0 // outer circle velocity, px per 60 Hz frame
    let vy = 0
    let rafId = 0
    let lastTime = 0
    let visible = false

    const show = () => {
      if (visible) return
      visible = true
      root.classList.add(VISIBLE_CLASS)
    }

    const hide = () => {
      if (!visible) return
      visible = false
      root.classList.remove(VISIBLE_CLASS)
    }

    const tick = (now) => {
      // The first frame after a (re)start has no previous timestamp: assume one 60 Hz frame.
      const dt = lastTime ? Math.min(Math.max(now - lastTime, 0), MAX_DT_MS) : FRAME_MS
      lastTime = now

      const steps = Math.max(1, Math.ceil(dt / MAX_STEP_MS))
      const k = dt / steps / FRAME_MS
      const damp = Math.pow(DAMPING, k)
      const pull = STIFFNESS * k
      for (let i = 0; i < steps; i += 1) {
        vx = vx * damp + (targetX - x) * pull
        vy = vy * damp + (targetY - y) * pull
        x += vx * k
        y += vy * k
      }

      const settled =
        Math.abs(targetX - x) < REST &&
        Math.abs(targetY - y) < REST &&
        Math.abs(vx) < REST &&
        Math.abs(vy) < REST

      if (settled) {
        // Snap the last fraction of a pixel so the dot ends exactly centred, then idle.
        x = targetX
        y = targetY
        vx = 0
        vy = 0
        place(outer, x, y)
        rafId = 0
        return
      }

      place(outer, x, y)
      rafId = requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (rafId) return
      lastTime = 0
      rafId = requestAnimationFrame(tick)
    }

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') {
        hide()
        return
      }
      targetX = e.clientX
      targetY = e.clientY
      place(inner, targetX, targetY) // the dot is never smoothed

      if (!visible) {
        // First move, or back inside the window: start centred on the pointer
        // instead of flying in from wherever the circle was last seen.
        x = targetX
        y = targetY
        vx = 0
        vy = 0
        place(outer, x, y)
        show()
      }
      startLoop()
    }

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') hide()
    }

    const onMouseOut = (e) => {
      if (!e.relatedTarget) hide() // the pointer left the window
    }

    const listenOptions = { capture: true, passive: true }
    window.addEventListener('pointermove', onPointerMove, listenOptions)
    window.addEventListener('pointerdown', onPointerDown, listenOptions)
    document.addEventListener('mouseout', onMouseOut, true)
    document.addEventListener('mouseleave', hide)

    return () => {
      window.removeEventListener('pointermove', onPointerMove, true)
      window.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('mouseout', onMouseOut, true)
      document.removeEventListener('mouseleave', hide)
      cancelAnimationFrame(rafId)
      rafId = 0
      html.classList.remove(HTML_CLASS)
      root.classList.remove(VISIBLE_CLASS)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div ref={rootRef} className="joystick-cursor" aria-hidden="true">
      <div ref={outerRef} className="joystick-cursor__outer" />
      <div ref={innerRef} className="joystick-cursor__inner" />
    </div>
  )
}
