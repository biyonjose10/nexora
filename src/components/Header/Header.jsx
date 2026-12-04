import Logo from './Logo.jsx'
import NavLinks from './NavLinks.jsx'
import SearchBar from './SearchBar.jsx'
import HeaderActions from './HeaderActions.jsx'
import './Header.css'

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__left">
          <Logo />
          <NavLinks />
        </div>
        <div className="site-header__right">
          <SearchBar />
          <HeaderActions />
        </div>
      </div>
    </header>
  )
}
