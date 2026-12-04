// Inline SVG icons: 24x24 grid, stroke = currentColor, round caps and joins.
// Every icon takes `size` and `className`; extra props (style, strokeWidth...) pass through.

function Icon({ size = 24, className, strokeWidth = 1.8, children, ...rest }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  )
}

export function CloseIcon(props) {
  return (
    <Icon {...props}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </Icon>
  )
}

// Wide, shallow chevron that fills most of its box, so it still reads at 10px.
export function ChevronDownIcon(props) {
  return (
    <Icon {...props}>
      <path d="m4 8 8 8 8-8" />
    </Icon>
  )
}

export function SearchIcon(props) {
  return (
    <Icon {...props}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </Icon>
  )
}

export function HeartIcon(props) {
  return (
    <Icon {...props}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </Icon>
  )
}

// Shopping bag: squared body, band across the top, smile-shaped handle cut-out.
export function BagIcon(props) {
  return (
    <Icon {...props}>
      <path d="M3.4 5.47a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.67a2 2 0 0 0-.4-1.2l-2-2.67A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8Z" />
      <path d="M3.1 6h17.8" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </Icon>
  )
}

// Mouse-pointer / paper-plane arrow pointing up-left.
export function DragCursorIcon(props) {
  return (
    <Icon {...props}>
      <path d="M4.5 4.5 19.5 10.6l-6.6 2.3-2.3 6.6Z" />
    </Icon>
  )
}
