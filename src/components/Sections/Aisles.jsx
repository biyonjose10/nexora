import { useRef } from 'react'
import { products } from '../../data/products.js'
import './Aisles.css'

const TILT = 7 // max degrees each way
const DEVICES = [6, 2, 5, 3, 4, 7]
const TINTS = ['#c9c6d2', '#3a2f7a', '#c99a22', '#cfcfd4', '#2a2a33', '#e2452c']
const ICON = <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="3" y="1" width="6" height="10" rx="1.5" /></svg>

function Aisle({ p, i }) {
  const ref = useRef(null)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`)
    // the corner under the cursor tips back, away from the viewer
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1
    ref.current.style.setProperty('--rx', `${(-ny * TILT).toFixed(2)}deg`)
    ref.current.style.setProperty('--ry', `${(nx * TILT).toFixed(2)}deg`)
  }
  const leave = () => {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }
  return (
    <a href="#aisles" ref={ref} onMouseMove={move} onMouseLeave={leave} onClick={(e) => e.preventDefault()}
      className={`aisle aisle--${i}`} style={{ '--tint': TINTS[i] }}>
      <img src={p.image} alt="" loading="lazy" draggable={false} />
      <span className="aisle__chip">{ICON}</span>
      <span className="aisle__num">{String(i + 1).padStart(2, '0')}</span>
      <span className="aisle__meta">
        <span className="aisle__count">{DEVICES[i]} devices</span>
        <span className="aisle__name">{p.category}</span>
      </span>
      <span className="aisle__go">↗</span>
      <span className="aisle__explore">Explore</span>
    </a>
  )
}

/** "Six aisles. Nothing filler." category bento grid with an Explore bubble that follows the cursor. */
export default function Aisles() {
  return (
    <section className="aisles" id="aisles">
      <header className="aisles__head">
        <h2>Six aisles. <em>Nothing</em> filler.</h2>
        <p>Pick a department to see every device we stock in it, with live prices and stock.</p>
      </header>
      <div className="aisles__grid">
        {products.map((p, i) => <Aisle key={p.id} p={p} i={i} />)}
      </div>
    </section>
  )
}
