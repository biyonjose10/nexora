import { useState } from 'react'
import './Footer.css'

const I = { width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round' }
const CONTACT = [
  [<svg key="p" {...I}><path d="M8 14.5s5-4.3 5-8.2A5 5 0 0 0 3 6.3c0 3.9 5 8.2 5 8.2Z" /><circle cx="8" cy="6.3" r="1.8" /></svg>, 'NEXORA HQ, Koramangala, Bangalore 560034'],
  [<svg key="t" {...I}><path d="M3.2 2h2.6l1.3 3.2-1.6 1a8 8 0 0 0 4.3 4.3l1-1.6L14 10.2v2.6A1.3 1.3 0 0 1 12.6 14 11 11 0 0 1 2 3.4 1.3 1.3 0 0 1 3.2 2Z" /></svg>, '+91 1800-NEXORA'],
  [<svg key="m" {...I}><rect x="1.8" y="3.2" width="12.4" height="9.6" rx="1.5" /><path d="m2.5 4 5.5 4.5L13.5 4" /></svg>, 'support@nexora.com'],
]
const SOCIAL = [
  ['Instagram', <svg key="i" {...I}><rect x="2.2" y="2.2" width="11.6" height="11.6" rx="3.4" /><circle cx="8" cy="8" r="2.7" /><circle cx="11.6" cy="4.4" r="0.5" fill="currentColor" /></svg>],
  ['X', <svg key="x" {...I}><path d="m3 3 10 10M13 3 3 13" /></svg>],
  ['YouTube', <svg key="y" {...I}><rect x="1.5" y="3.5" width="13" height="9" rx="2.6" /><path d="m6.8 6 3.2 2-3.2 2Z" fill="currentColor" /></svg>],
  ['LinkedIn', <svg key="l" {...I}><rect x="2" y="2" width="12" height="12" rx="2" /><path d="M5.2 7v4M5.2 5v.01M8 11V7m0 1.6c0-1 .8-1.6 1.6-1.6S11 7.6 11 8.6V11" /></svg>],
]
const COLUMNS = [
  ['Shop', ['Smartphones', 'Laptops', 'Headphones', 'Smartwatches', 'Tablets', 'Accessories']],
  ['Account', ['Profile', 'Orders', 'Wishlist', 'Cart', 'Sign in', 'Create account']],
  ['Company', ['About', 'Contact', 'FAQ', 'Offers']],
]
const stop = (e) => e.preventDefault()

/** "The drop" newsletter sign-up, the link columns, and the giant wordmark. */
export default function Footer() {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)
  const submit = (e) => { e.preventDefault(); if (email.includes('@')) setJoined(true) }

  return (
    <footer className="footer">
      <div className="footer__drop">
        <div>
          <span className="footer__eyebrow">The drop</span>
          <h2>One email a week.<br /><em>Only when it’s worth it.</em></h2>
        </div>
        <form className={`footer__form${joined ? ' is-joined' : ''}`} onSubmit={submit}>
          <div className="footer__field">
            <input type="email" required placeholder="you@domain.com" aria-label="Email address" value={email}
              onChange={(e) => { setEmail(e.target.value); setJoined(false) }} />
            <button type="submit" aria-label="Subscribe">{joined ? '✓' : '→'}</button>
          </div>
          <p>{joined ? 'You’re on the list. See you next week.' : 'New launches, restocks and the occasional honest “skip this one”. Unsubscribe any time.'}</p>
        </form>
      </div>

      <div className="footer__links">
        <div className="footer__contact">
          <ul>{CONTACT.map(([icon, text]) => <li key={text}>{icon}<span>{text}</span></li>)}</ul>
          <div className="footer__social">
            {SOCIAL.map(([label, icon]) => <a key={label} href="#top" onClick={stop} aria-label={label}>{icon}</a>)}
          </div>
        </div>
        {COLUMNS.map(([title, items]) => (
          <nav key={title} className="footer__col" aria-label={title}>
            <span className="footer__eyebrow footer__eyebrow--plain">{title}</span>
            <ul>{items.map((t) => <li key={t}><a href="#top" onClick={stop}>{t}</a></li>)}</ul>
          </nav>
        ))}
      </div>

      <div className="footer__word" aria-hidden="true">nexora</div>

      <div className="footer__bar">
        <span>© 2026 Nexora Technologies Pvt. Ltd.</span>
        <button type="button" className="footer__top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to the top
          <i aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 11.5v-9M3 6.5l4-4 4 4" /></svg></i>
        </button>
      </div>
    </footer>
  )
}
