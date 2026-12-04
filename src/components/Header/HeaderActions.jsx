import { HeartIcon, BagIcon } from '../icons/Icons.jsx'

export default function HeaderActions() {
  return (
    <div className="site-actions">
      <button type="button" className="site-icon-btn" aria-label="Favorites">
        <HeartIcon size={20} strokeWidth={1.7} />
      </button>
      <button type="button" className="site-icon-btn" aria-label="Shopping cart">
        <BagIcon size={20} strokeWidth={1.7} />
      </button>
      <button type="button" className="site-signin">
        Sign in
      </button>
    </div>
  )
}
