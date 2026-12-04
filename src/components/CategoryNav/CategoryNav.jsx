import { DragCursorIcon } from '../icons/Icons.jsx'
import './CategoryNav.css'

const CATEGORIES = [
  { num: '01', name: 'Smartphones' },
  { num: '02', name: 'Laptops' },
  { name: 'Headphones' },
  { name: 'Smartwatches' },
  { name: 'Tablets' },
  { name: 'Accessories' },
]

export default function CategoryNav() {
  return (
    <nav className="category-nav" aria-label="Categories">
      <ul className="category-nav__list">
        {CATEGORIES.map(({ num, name }) => (
          <li key={name} className="category-nav__item">
            <a href="#" className="category-nav__link">
              {num && (
                <span className="category-nav__num" aria-hidden="true">
                  {num}
                </span>
              )}
              <span className="category-nav__name">{name}</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="category-nav__hint">
        <DragCursorIcon size={14} className="category-nav__hint-icon" />
        <span className="category-nav__hint-text">Drag the ring</span>
      </p>
    </nav>
  )
}
