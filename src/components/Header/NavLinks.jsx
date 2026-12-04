import { ChevronDownIcon } from '../icons/Icons.jsx'

const LINKS = [
  { label: 'Shop', hasMenu: true },
  { label: 'New in' },
  { label: 'PC Builder' },
  { label: 'Offers' },
]

export default function NavLinks() {
  return (
    <nav className="site-nav" aria-label="Primary">
      <ul className="site-nav__list">
        {LINKS.map(({ label, hasMenu }) => (
          <li key={label}>
            <a href="#" className={`site-nav__link${hasMenu ? ' site-nav__link--menu' : ''}`}>
              {label}
              {hasMenu && <ChevronDownIcon size={10} strokeWidth={3.4} className="site-nav__chevron" />}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
