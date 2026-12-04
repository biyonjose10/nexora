import { HeartIcon, BagIcon } from '../icons/Icons.jsx'

export default function HeaderActions() {
  return (
    <div className="site-actions">
      <button type="button" className="site-icon-btn site-icon-btn--fav" aria-label="Favorites">
        <HeartIcon size={18} />
      </button>
      <button type="button" className="site-icon-btn" aria-label="Shopping cart">
        <BagIcon size={18} />
      </button>
      <button type="button" className="site-signin">
        Sign In
      </button>
    </div>
  )
}
