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
