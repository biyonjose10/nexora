import { useEffect, useRef, useState } from 'react'
import './Manifesto.css'

const ROW_A = ['No-cost EMI on cards', 'Ships in 24 hours', 'Sealed manufacturer warranty', 'Free express delivery over ₹5,000']
const ROW_B = ['7-day replacement', 'Genuine serial numbers', 'No-cost EMI on cards', 'Free express delivery over ₹5,000']
const TEXT =
  'We carry fewer devices than a marketplace — on purpose. Every one is sourced from the brand, checked against its serial, and shipped sealed with the full warranty. Less scrolling. More certainty.'

const STATS = [
  ['24', 'Flagship devices in stock'],
  ['6', 'Curated categories'],
  ['24h', 'Dispatch window'],
  ['7-day', 'Replacement guarantee'],
]

/** Counts from 1 up to the number at the start of `value` once `run` turns true, keeping any suffix (h, -day). */
function CountUp({ value, run }) {
  const [, num, suffix] = value.match(/^(\d+)(.*)$/)
  const target = Number(num)
  const [n, setN] = useState(1)
  useEffect(() => {
    if (!run) return undefined
    let raf = 0
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 1400)
      setN(Math.max(1, Math.round(1 + (target - 1) * (1 - Math.pow(1 - t, 3)))))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, target])
  return <>{n}{suffix}</>
}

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
  const statsRef = useRef(null)
  const [shown, setShown] = useState(false) // stats count up once they come into view
  const words = TEXT.split(' ')

  useEffect(() => {
    const onScroll = () => {
      const r = ref.current.getBoundingClientRect()
      const p = (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.3)
      setProgress(Math.min(1, Math.max(0, p)))
      if (statsRef.current.getBoundingClientRect().top < window.innerHeight * 0.88) setShown(true)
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
      <div className={`manifesto__body${shown ? ' is-in' : ''}`} ref={ref}>
        <span className="manifesto__label">Our reason</span>
        <p className="manifesto__text">
          {words.map((w, i) => (
            <span key={i} className={i < lit ? 'is-lit' : ''}>{w} </span>
          ))}
        </p>
        <dl className="manifesto__stats" ref={statsRef}>
          {STATS.map(([value, label], i) => (
            <div key={label} className="manifesto__stat" style={{ '--i': i }}>
              <dt><CountUp value={value} run={shown} /></dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
