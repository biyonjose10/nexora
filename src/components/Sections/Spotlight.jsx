import { useEffect, useRef } from 'react'
import './Spotlight.css'

const img = (id) => `https://images.unsplash.com/${id}?w=800&q=80&auto=format&fit=crop`
const ITEMS = [
  { cat: 'Smartphones', brand: 'Apple', name: 'iPhone 16 Pro Max', specs: ['Apple A18 Pro', '6.9" Super Retina XDR, 120Hz', '8GB'], price: '₹1,34,900', image: img('photo-1726587912121-ea21fcc57ff8') },
  { cat: 'Laptops', brand: 'Apple', name: 'MacBook Pro 16" M4 Max', specs: ['Apple M4 Max', '16.2" Liquid Retina XDR, 120Hz', '36GB / 48GB / 64GB'], price: '₹2,99,900', image: img('photo-1588053631229-d04fd47cf0ad') },
  { cat: 'Smartphones', brand: 'Samsung', name: 'Galaxy S25 Ultra', specs: ['Snapdragon 8 Elite', '6.9" QHD+ AMOLED', '12GB'], price: '₹1,29,999', image: img('photo-1610945265064-0e34e5519bbf') },
  { cat: 'Accessories', brand: 'Sony', name: 'Sony 65" Bravia XR A95K OLED', specs: ['QD-OLED', '4K HDR 120Hz', 'Cognitive Processor XR'], price: '₹2,99,990', image: img('photo-1593359677879-a4bb92f829d1') },
  { cat: 'Headphones', brand: 'Sony', name: 'Sony WH-1000XM6', specs: ['40mm HD', '4Hz - 40,000Hz', '30 hours (ANC on)'], price: '₹29,990', image: img('photo-1618366712010-f4ae9c647dcb') },
  { cat: 'Smartwatches', brand: 'Apple', name: 'Apple Watch Ultra 3', specs: ['46mm LTPO OLED Retina', 'Apple S10', '36 hours'], price: '₹45,900', image: img('photo-1579586337278-3befd40fd17a') },
]

function Card({ it, i }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <a href="#spotlight" className="spot-card" onMouseMove={move} onClick={(e) => e.preventDefault()}>
      <img src={it.image} alt="" loading="lazy" draggable={false} />
      <span className="spot-card__num">{String(i + 1).padStart(2, '0')}</span>
      <span className="spot-card__cat">{it.cat}</span>
      <span className="spot-card__body">
        <span className="spot-card__brand">{it.brand}</span>
        <span className="spot-card__name">{it.name}</span>
        <span className="spot-card__specs">{it.specs.map((s) => <span key={s}>{s}</span>)}</span>
        <span className="spot-card__foot">
          <span className="spot-card__price">{it.price}</span>
          <span className="spot-card__go">↗</span>
        </span>
      </span>
      <span className="spot-card__open">Open</span>
    </a>
  )
}

/** "Built to be held." Pinned section: scrolling down slides the cards sideways. */
export default function Spotlight() {
  const wrap = useRef(null)
  const track = useRef(null)
  const bar = useRef(null)
  const intro = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const w = wrap.current, t = track.current
      if (!w || !t) return
      const r = w.getBoundingClientRect()
      const span = w.offsetHeight - innerHeight
      const p = Math.min(1, Math.max(0, -r.top / span))
      const last = t.lastElementChild
      const max = Math.max(0, last.offsetLeft + last.offsetWidth - t.parentElement.clientWidth + parseFloat(getComputedStyle(t).paddingRight))
      t.style.transform = `translate3d(${-p * max}px,0,0)`
      bar.current.style.transform = `scaleX(${p})`
      intro.current.style.opacity = Math.max(0, 1 - p * 2.2)
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll) }
  }, [])

  return (
    <section className="spotlight" id="spotlight" ref={wrap}>
      <div className="spotlight__pin">
        <div className="spotlight__intro" ref={intro}>
          <span className="spotlight__eyebrow">Spotlight</span>
          <h2>Built to be<br /><em>held.</em></h2>
          <p>The devices our team reaches for first. Scroll to move through them, and each one opens with full specs and live stock.</p>
        </div>
        <div className="spotlight__view">
          <div className="spotlight__track" ref={track}>
            {ITEMS.map((it, i) => <Card key={it.name} it={it} i={i} />)}
          </div>
        </div>
        <div className="spotlight__progress"><span ref={bar} /></div>
      </div>
    </section>
  )
}
