# NEXORA

A front-end recreation of **NEXORA**, a premium technology store, built for a UI reverse-engineering challenge.

React + Vite + plain CSS. No UI libraries: the 3D product ring, card shine, cursor tilt and joystick cursor are hand-built with CSS transforms and `requestAnimationFrame`.

## Run locally

```bash
npm install
npm run dev
```

## Structure

- `src/components/` — announcement bar, header (hides on scroll down, returns as frosted glass on scroll up), hero with the 3D ring and category row, joystick cursor, footer
- `src/components/Sections/` — the scroll sections: manifesto with count-up stats, category bento, product picks, pinned spotlight carousel, launch offer with countdown, service promises and partner marquee, testimonials
- `src/data/products.js` — the six products in the hero ring
- `src/styles/global.css` — colours, fonts, spacing and motion tokens
