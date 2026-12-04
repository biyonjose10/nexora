import './Perks.css'

const S = { width: 15, height: 15, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round' }
const PERKS = [
  { icon: <svg {...S}><path d="M8 1.5 2.5 3.5v4c0 3.2 2.3 5.6 5.5 7 3.2-1.4 5.5-3.8 5.5-7v-4L8 1.5Z" /><path d="m5.6 8 1.7 1.7L10.5 6.4" /></svg>, title: 'Sealed & genuine', text: 'Brand-sourced stock with serials you can verify with the manufacturer.' },
  { icon: <svg {...S}><path d="M1.5 4h8v6.5h-8zM9.5 6.5h3l2 2v2h-5" /><circle cx="4.5" cy="11.5" r="1.3" /><circle cx="11.8" cy="11.5" r="1.3" /></svg>, title: 'Express by default', text: 'Free next-day delivery in metros on orders above ₹5,000.' },
  { icon: <svg {...S}><path d="M13.5 8A5.5 5.5 0 1 1 11.9 4" /><path d="M13.5 2v3h-3" /></svg>, title: '7-day replacement', text: 'Dead on arrival or damaged in transit? We swap it, no questions.' },
  { icon: <svg {...S}><circle cx="8" cy="8" r="6.5" /><path d="M5.2 6.2a1.5 1.5 0 0 1 2.6 0M8.2 6.2a1.5 1.5 0 0 1 2.6 0M5.5 9.8c1.4 1.4 3.6 1.4 5 0" /></svg>, title: 'Humans on call', text: 'Real specialists, 24/7, who can tell you which model to skip.' },
]
const BRANDS = ['Apple', 'Samsung', 'Sony', 'OnePlus', 'Bose', 'Google', 'Dell', 'Nothing']

/** Four service promises, then a drifting strip of partner brands. */
export default function Perks() {
  const row = [...BRANDS, ...BRANDS]
  return (
    <section className="perks">
      <div className="perks__grid">
        {PERKS.map((p) => (
          <div className="perk" key={p.title}>
            <span className="perk__icon">{p.icon}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        ))}
      </div>

      <div className="partners">
        <div className="partners__head">
          <span className="partners__eyebrow">Authorised partners</span>
          <span>Tap a brand to filter the catalogue.</span>
        </div>
        <div className="partners__strip">
          <div className="partners__track">
            {row.map((b, i) => (
              <a key={i} href="#partners" onClick={(e) => e.preventDefault()} className="partners__brand">
                {b}<i aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
