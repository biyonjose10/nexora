import { useEffect, useRef } from 'react'

/**
 * Calls `onTick` once `delay` ms after the last change of `resetKey`, while `enabled`.
 * Exactly one timer exists at a time: every change of enabled/resetKey clears the old one,
 * so pausing, resuming (fresh full delay) and manual changes can never stack timers.
 */
export function useAutoRotate({ enabled, delay = 5000, resetKey, onTick }) {
  const tickRef = useRef(onTick)

  useEffect(() => {
    tickRef.current = onTick
  })

  useEffect(() => {
    if (!enabled) return undefined
    const id = window.setTimeout(() => tickRef.current(), delay)
    return () => window.clearTimeout(id)
  }, [enabled, delay, resetKey])
}
