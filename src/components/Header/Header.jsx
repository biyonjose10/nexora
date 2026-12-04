import { useEffect, useRef, useState } from 'react'
import Logo from './Logo.jsx'
import NavLinks from './NavLinks.jsx'
import SearchBar from './SearchBar.jsx'
import HeaderActions from './HeaderActions.jsx'
import './Header.css'

// True when the section under the header has a light background (paper), false for dark ones.
function sectionIsLight(el) {
  const host = el?.closest('section, footer')
  if (!host) return false
  const [r, g, b, a = 1] = (getComputedStyle(host).backgroundColor.match(/[\d.]+/g) || []).map(Number)
  return a > 0.5 && 0.299 * r + 0.587 * g + 0.114 * b > 150
}

/**
 * Sits in place at the top of the page. Once scrolled past, it hides while you scroll down and
 * slides back in, as frosted glass tinted to the section behind it, whenever you scroll up.
 * mode: 'rest' (in place) | 'hidden' | 'shown' (both fixed to the top of the window).
 */
export default function Header() {
  const slot = useRef(null)
  const [state, setState] = useState({ mode: 'rest', anim: false, light: false })

  useEffect(() => {
    let lastY = window.scrollY
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      const dy = y - lastY
      lastY = y
      const top = slot.current.offsetTop // below the announcement bar, if it is still open
      const h = slot.current.offsetHeight

      // what is under the middle of the header bar, ignoring the header itself
      const under = document.elementsFromPoint(window.innerWidth / 2, h / 2).find((e) => !slot.current.contains(e))
      const light = sectionIsLight(under)

      setState((s) => {
        let { mode, anim } = s
        if (y <= top) { mode = 'rest'; anim = false }
        else if (mode === 'rest' && y <= top + h) { /* still scrolling away in place */ }
        else if (mode === 'rest') { mode = 'hidden'; anim = false } // already off-screen: switch silently
        else if (dy < -2) { mode = 'shown'; anim = true }
        else if (dy > 2) { mode = 'hidden'; anim = true }
        return mode === s.mode && anim === s.anim && light === s.light ? s : { mode, anim, light }
      })
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  const { mode, anim, light } = state
  const cls = ['site-header']
  if (mode !== 'rest') cls.push('is-floating')
  if (mode === 'shown') cls.push('is-shown')
  if (anim) cls.push('is-anim')
  if (light && mode !== 'rest') cls.push('is-light')

  return (
    <div className="site-header-slot" ref={slot}>
      <header className={cls.join(' ')}>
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
    </div>
  )
}
