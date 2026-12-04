import './HeroBackdrop.css'

// [left %, top %, size px, twinkle delay s, twinkle length s] inside the hero box
const DOTS = [
  [84.2, 4.6, 2.5, 0.0, 4.2],
  [92.6, 23.4, 2, 1.3, 5.1],
  [97.4, 12.0, 1.5, 2.6, 3.8],
  [71.5, 8.5, 1.5, 0.7, 6.0],
  [90.8, 71.0, 2.5, 2.1, 4.6],
  [99.0, 67.5, 2, 3.4, 5.4],
  [82.4, 91.0, 2, 1.8, 4.0],
  [85.2, 95.0, 1.5, 0.4, 5.8],
  [95.6, 93.0, 2, 2.9, 4.4],
  [76.0, 38.0, 1.5, 3.8, 6.2],
  [58.0, 14.0, 1.5, 1.1, 5.0],
  [44.5, 36.0, 1.5, 2.4, 4.8],
  [40.0, 75.0, 2, 0.9, 5.6],
  [62.0, 98.0, 1.5, 3.1, 4.2],
  [98.2, 44.0, 1.5, 1.6, 3.6],
  [52.0, 6.0, 2, 4.2, 5.2],
]

/** Behind the ring: the outlined "nexora" wordmark and a few twinkling specks. */
export default function HeroBackdrop() {
  return (
    <div className="hero-backdrop" aria-hidden="true">
      <span className="hero-backdrop__word">nexora</span>
      {DOTS.map(([x, y, size, delay, length], i) => (
        <span
          key={i}
          className="hero-backdrop__dot"
          style={{ left: `${x}%`, top: `${y}%`, '--s': `${size}px`, '--d': `${delay}s`, '--t': `${length}s` }}
        />
      ))}
    </div>
  )
}

// [left %, top %, size px, drift x px, drift y px, duration s, delay s]
const DUST = [
  [52, 30, 2, 40, -60, 14, 0], [61, 62, 1.5, -30, -80, 18, 3], [70, 22, 2.5, 50, 40, 16, 6],
  [78, 48, 1.5, -40, -50, 20, 2], [86, 70, 2, 30, -70, 15, 8], [92, 34, 1.5, -50, 30, 19, 5],
  [66, 80, 2, 20, -90, 17, 10], [57, 50, 1.5, 60, -30, 21, 7], [82, 16, 2, -20, 60, 18, 12],
  [74, 60, 1, 40, -40, 13, 4],
  // in the gaps either side of the front card
  [46, 40, 2, 14, -50, 14, 1], [47, 68, 1.5, -12, -40, 17, 9], [81.5, 30, 2, -14, 45, 15, 4],
  [82, 58, 1.5, 12, -55, 18, 11], [64, 6, 1.5, 45, 12, 16, 6],
  [51, 28, 1.5, 6, -45, 15, 3], [51.5, 55, 2, -5, -60, 19, 8], [50.5, 80, 1.5, 5, -40, 16, 13],
  [75.5, 40, 2, -6, -50, 17, 2], [76, 72, 1.5, 5, -45, 14, 10], [87.5, 45, 2, 8, -55, 18, 6],
  [88, 76, 1.5, -6, -40, 15, 12], [38, 50, 1.5, 10, -50, 20, 5],
]

/** A few slow dust motes drifting through the ring, in front of the cards. */
export function Dust() {
  return (
    <div className="hero-dust" aria-hidden="true">
      {DUST.map(([x, y, s, dx, dy, t, d], i) => (
        <span key={i} className="hero-dust__mote"
          style={{ left: `${x}%`, top: `${y}%`, '--s': `${s}px`, '--dx': `${dx}px`, '--dy': `${dy}px`, '--t': `${t}s`, '--d': `${-d}s` }} />
      ))}
    </div>
  )
}
