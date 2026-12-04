import { useEffect, useRef } from 'react'
import { SearchIcon } from '../icons/Icons.jsx'

// True when the user is already typing somewhere, so "/" must be left alone.
function isTypingTarget(el) {
  if (!el || el === document.body) return false
  if (el.isContentEditable) return true
  const tag = el.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'
}

export default function SearchBar() {
  const inputRef = useRef(null)

  // "/" anywhere on the page focuses the search box.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return
      if (isTypingTarget(event.target) || isTypingTarget(document.activeElement)) return
      event.preventDefault()
      inputRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleInputKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault() // blur only; keep whatever was typed
      event.currentTarget.blur()
    }
  }

  // Clicking the icon, padding or shortcut chip also focuses the input.
  const handleBoxClick = (event) => {
    if (event.target !== inputRef.current) inputRef.current?.focus()
  }

  return (
    <form
      className="site-search"
      role="search"
      onSubmit={(event) => event.preventDefault()}
      onClick={handleBoxClick}
    >
      <SearchIcon size={17} strokeWidth={2.1} className="site-search__icon" />
      <input
        ref={inputRef}
        className="site-search__input"
        type="search"
        name="q"
        placeholder="Search devices, brands..."
        aria-label="Search"
        autoComplete="off"
        spellCheck={false}
        enterKeyHint="search"
        onKeyDown={handleInputKeyDown}
      />
      <kbd className="site-search__kbd" aria-hidden="true">/</kbd>
    </form>
  )
}
