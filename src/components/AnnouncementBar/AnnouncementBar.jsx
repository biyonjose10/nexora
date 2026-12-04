import { useEffect, useState } from 'react'
import { CloseIcon } from '../icons/Icons.jsx'
import './AnnouncementBar.css'

const COLLAPSE_MS = 350

export default function AnnouncementBar() {
  const [closing, setClosing] = useState(false)
  const [closed, setClosed] = useState(false)

  // Safety net: remove the bar even if transitionend never fires (reduced motion, hidden tab).
  useEffect(() => {
    if (!closing) return undefined
    const timer = window.setTimeout(() => setClosed(true), COLLAPSE_MS + 80)
    return () => window.clearTimeout(timer)
  }, [closing])

  if (closed) return null

  const handleTransitionEnd = (event) => {
    if (closing && event.target === event.currentTarget && event.propertyName === 'height') {
      setClosed(true)
    }
  }

  return (
    <div
      className={`announce${closing ? ' is-closing' : ''}`}
      onTransitionEnd={handleTransitionEnd}
    >
      <div className="announce__msg">
        <span className="announce__dot" aria-hidden="true" />
        <p className="announce__text">
          Welcome to NEXORA &mdash; UI Reverse Engineering Challenge. Good luck!
        </p>
      </div>
      <button
        type="button"
        className="announce__close"
        aria-label="Dismiss announcement"
        onClick={() => setClosing(true)}
      >
        <CloseIcon size={12} strokeWidth={2.2} />
      </button>
    </div>
  )
}
