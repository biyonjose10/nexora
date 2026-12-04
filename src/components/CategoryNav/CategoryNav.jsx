import { useState } from 'react'
import ScrollIndicator from './ScrollIndicator.jsx'
import './CategoryNav.css'

// Outline cursor arrow pointing up-left, drawn on a tight 12px box so the arrow fills it.
function HintArrowIcon() {
  return (
    <svg
      className="category-nav__hint-icon"
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M1.2 1.2 10.8 5.1 6.6 6.6 5.1 10.8Z" />
    </svg>
  )
}

/**
 * Category row along the bottom of the first screen, one column per product in the ring.
 * The active column's track fills over `duration` ms; the fill restarts whenever `cycleKey`
 * changes and freezes while `paused`. Clicking a column calls onSelect(index).
 */
export default function CategoryNav({
  items = [],
  activeIndex = 0,
  cycleKey = '',
  paused = false,
  duration = 5000,
  onSelect,
}) {
  // Remember the previously active column so its fill fades out instead of vanishing.
  const [shown, setShown] = useState({ index: activeIndex, key: cycleKey, leaving: null })
  let { leaving } = shown
  if (shown.index !== activeIndex || shown.key !== cycleKey) {
    if (shown.index !== activeIndex) leaving = { index: shown.index, key: shown.key }
    setShown({ index: activeIndex, key: cycleKey, leaving })
  }

  return (
    <nav
      className={`category-nav${paused ? ' is-paused' : ''}`}
      style={{ '--catnav-duration': `${duration}ms` }}
      aria-label="Categories"
    >
      <ul className="category-nav__list">
        {items.map((item, i) => {
          const active = i === activeIndex
          const fillKey = active ? cycleKey : leaving?.index === i ? leaving.key : null

          return (
            <li key={item.id ?? item.category ?? i} className="category-nav__entry">
              <button
                type="button"
                className={`category-nav__item${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => onSelect?.(i)}
              >
                <span className="category-nav__track" aria-hidden="true">
                  {fillKey !== null && (
                    <span
                      key={`fill-${fillKey}`}
                      className={`category-nav__fill${active ? '' : ' is-leaving'}`}
                    />
                  )}
                </span>
                <span className="category-nav__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="category-nav__name">{item.category}</span>
              </button>
            </li>
          )
        })}
      </ul>

      <p className="category-nav__hint">
        <HintArrowIcon />
        <span className="category-nav__hint-text">Drag the ring</span>
      </p>

      <ScrollIndicator />
    </nav>
  )
}
