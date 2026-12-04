import { useState } from 'react'
import { magnet, release } from '../../utils/magnet.js'
import './Picks.css'

const img = (id) => `https://images.unsplash.com/${id}?w=700&q=80&auto=format&fit=crop`
const SETS = {
  "Editor's picks": [
    { brand: 'Samsung', name: 'Samsung Galaxy Z Fold 6', rating: '4.7 (134)', price: '₹1,64,999', was: '₹1,79,999', image: img('photo-1610945265064-0e34e5519bbf'), hover: img('photo-1721864428866-811f04fbd1cd') },
    { brand: 'Apple', name: 'Apple iPhone 16', rating: '4.7 (456)', price: '₹79,900', was: '₹89,900', image: img('photo-1592750475338-74b7b21085ab'), hover: img('photo-1701393433326-c29715d11d72'), tag: 'New' },
    { brand: 'Apple', name: 'iPad Pro M4 12.9"', rating: '4.9 (213)', price: '₹1,09,900', was: '₹1,19,900', image: img('photo-1585790050230-5dd28404ccb9'), hover: img('photo-1760708369071-e8a50a8979cb') },
    { brand: 'Apple', name: 'Apple Watch Series 10', rating: '4.8 (445)', price: '₹45,900', was: '₹49,900', image: img('photo-1523395451704-22c6fb0522cf'), hover: img('photo-1579586337278-3befd40fd17a') },
  ],
}
SETS.Trending = [...SETS["Editor's picks"]].reverse()
SETS['Just landed'] = [SETS["Editor's picks"][1], SETS["Editor's picks"][3], SETS["Editor's picks"][0], SETS["Editor's picks"][2]]

/** "What people are actually buying": tabbed product cards with wishlist and add buttons. */
export default function Picks() {
  const [tab, setTab] = useState("Editor's picks")
  const [liked, setLiked] = useState({})
  return (
    <section className="picks">
      <header className="picks__head">
        <h2>What people are <em>actually</em> buying</h2>
        <div className="picks__tabs">
          {Object.keys(SETS).map((t) => (
            <button key={t} type="button" className={t === tab ? 'is-on' : ''} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
      </header>
      <div className="picks__row" key={tab}>
        {SETS[tab].map((p, i) => (
          <article className="pick" key={p.name} style={{ '--i': i }}>
            <div className="pick__media">
              <img src={p.image} alt={p.name} loading="lazy" />
              <img className="pick__alt" src={p.hover} alt="" loading="lazy" aria-hidden="true" />
              {p.tag && <span className="pick__tag">{p.tag}</span>}
              <button type="button" aria-label="Save" className={`pick__heart${liked[p.name] ? ' is-on' : ''}`}
                onClick={() => setLiked((l) => ({ ...l, [p.name]: !l[p.name] }))}>♥</button>
            </div>
            <div className="pick__info">
              <span className="pick__brand">{p.brand}</span>
              <span className="pick__rating">★ {p.rating}</span>
              <h3>{p.name}</h3>
              <span className="pick__price">{p.price}</span>
              <s>{p.was}</s>
              <button type="button" className="pick__add" aria-label={`Add ${p.name}`}>+</button>
            </div>
          </article>
        ))}
      </div>
      <a href="#picks" className="picks__all" onClick={(e) => e.preventDefault()} onMouseMove={magnet} onMouseLeave={release}>See all {tab.toLowerCase()} <span>→</span></a>
    </section>
  )
}
