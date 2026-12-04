import { useEffect, useState } from 'react'
import './Offer.css'

const ENDS = new Date('2027-01-11T00:00:00').getTime()
const CODE = 'NEXORA10'

function left() {
  const s = Math.max(0, Math.floor((ENDS - Date.now()) / 1000))
  return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
}

/** Launch-special banner: coupon code with copy button and a live countdown. */
export default function Offer() {
  const [t, setT] = useState(left)
  const [copied, setCopied] = useState(false)
  useEffect(() => { const id = setInterval(() => setT(left()), 1000); return () => clearInterval(id) }, [])

  const copy = () => {
    navigator.clipboard?.writeText(CODE).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <section className="offer">
      <div className="offer__card">
        <div className="offer__copy">
          <span className="offer__eyebrow">Nexora launch special</span>
          <h2>10% off<br /><em>your first device.</em></h2>
          <p>Get 10% off your first order. Minimum order ₹5,000.</p>
          <div className="offer__actions">
            <button type="button" className={`offer__code${copied ? ' is-copied' : ''}`} onClick={copy} aria-label={`Copy code ${CODE}`}>
              <span>{CODE}</span>
              <i>{copied ? '✓' : (
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="4.5" y="4.5" width="8" height="8" rx="1.5" /><path d="M9.5 4.5v-2a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2" /></svg>
              )}</i>
            </button>
            <a href="#aisles" className="offer__shop">Start shopping</a>
          </div>
        </div>
        <div className="offer__timer">
          <span className="offer__eyebrow offer__eyebrow--plain">Offer closes in</span>
          <div className="offer__digits">
            {['Days', 'Hrs', 'Min', 'Sec'].map((u, i) => (
              <div key={u}><b key={t[i]}>{String(t[i]).padStart(2, '0')}</b><small>{u}</small></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
