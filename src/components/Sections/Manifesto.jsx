import { useEffect, useRef, useState } from 'react'
import './Manifesto.css'

const ROW_A = ['No-cost EMI on cards', 'Ships in 24 hours', 'Sealed manufacturer warranty', 'Free express delivery over ₹5,000']
const ROW_B = ['7-day replacement', 'Genuine serial numbers', 'No-cost EMI on cards', 'Free express delivery over ₹5,000']
const TEXT =
  'We carry fewer devices than a marketplace — on purpose. Every one is sourced from the brand, checked against its serial, and shipped sealed with the full warranty. Less scrolling. More certainty.'

function Row({ items, reverse, faint }) {
  const list = [...items, ...items, ...items, ...items]
  return (
    <div className={`marquee${reverse ? ' marquee--rev' : ''}${faint ? ' marquee--faint' : ''}`}>
      <div className="marquee__track">
        {list.map((t, i) => (
          <span key={i} className="marquee__item">
            {t}
            <span className="marquee__sep">→</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/** Trust strip + manifesto whose words darken as it scrolls through the screen. */
export default function Manifesto() {
  const ref = useRef(null)
  const [progress, setProgress] = useState(0)
  const words = TEXT.split(' ')

  useEffect(() => {
    const onScroll = () => {
      const r = ref.current.getBoundingClientRect()
      const p = (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.3)
      setProgress(Math.min(1, Math.max(0, p)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const lit = Math.round(progress * words.length)

  return (
    <section className="manifesto">
      <Row items={ROW_A} />
      <Row items={ROW_B} reverse faint />
      <div className="manifesto__body" ref={ref}>
        <span className="manifesto__label">Our reason</span>
        <p className="manifesto__text">
          {words.map((w, i) => (
            <span key={i} className={i < lit ? 'is-lit' : ''}>{w} </span>
          ))}
        </p>
      </div>
    </section>
  )
}
