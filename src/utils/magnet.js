// Magnetic pull for pill buttons: on mouse move the element leans toward the cursor
// (up to 13px across and 9px up/down via --mx/--my); on leave it springs back (CSS).
export function magnet(e) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) - 0.5) * 26}px`)
  el.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) - 0.5) * 18}px`)
}

export function release(e) {
  e.currentTarget.style.setProperty('--mx', '0px')
  e.currentTarget.style.setProperty('--my', '0px')
}
