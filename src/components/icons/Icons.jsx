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

export function ChevronDownIcon(props) {
  return (
    <Icon {...props}>
      <path d="m6 9 6 6 6-6" />
    </Icon>
  )
}

export function SearchIcon(props) {
  return (
    <Icon {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </Icon>
  )
}

export function HeartIcon(props) {
  return (
    <Icon {...props}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
    </Icon>
  )
}

export function BagIcon(props) {
  return (
    <Icon {...props}>
      <path d="M5.5 8h13l-.85 11.2A2 2 0 0 1 15.66 21H8.34a2 2 0 0 1-1.99-1.8L5.5 8Z" />
      <path d="M9 10.5V7a3 3 0 0 1 6 0v3.5" />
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
