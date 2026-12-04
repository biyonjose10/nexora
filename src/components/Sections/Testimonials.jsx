import { useEffect, useState } from 'react'
import './Testimonials.css'

const QUOTES = [
  { name: 'Priya Mehta', bought: 'iPhone 16 Pro Max', text: 'Ordered at eleven at night, and it was at my door before lunch. Sealed box, and the serial checked out on the first try.' },
  { name: 'Aditi Sharma', bought: 'MacBook Pro 16" M4 Max', text: 'The specialist talked me out of the top model and into the one I actually needed. Saved a fortune, and I miss nothing.' },
  { name: 'Rahul Verma', bought: 'Apple Watch Series 10', text: 'My watch strap arrived scratched. Replacement shipped the same afternoon — I didn’t even have to send a photo twice.' },
]
const CYCLE_MS = 6000

/** Customer quotes: pick a name on the left, or let it cycle on its own. */
export default function Testimonials() {
  const [active, setActive] = useState(2)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const id = setTimeout(() => setActive((a) => (a + 1) % QUOTES.length), CYCLE_MS)
    return () => clearTimeout(id)
  }, [active, paused])

  const q = QUOTES[active]
  return (
    <section className="voices" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="voices__side">
        <span className="voices__eyebrow">Customers</span>
        <ul>
          {QUOTES.map((c, i) => (
            <li key={c.name}>
              <button type="button" className={i === active ? 'is-active' : ''} aria-pressed={i === active} onClick={() => setActive(i)}>
                <i>{c.name[0]}</i>{c.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <figure className="voices__quote" key={active}>
        <span className="voices__mark" aria-hidden="true">“</span>
        <blockquote>{q.text}</blockquote>
        <figcaption><b>{q.name}</b><span>Bought {q.bought}</span></figcaption>
      </figure>
    </section>
  )
}
