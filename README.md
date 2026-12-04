# NEXORA

A front-end recreation of **NEXORA**, a premium technology store, built for a UI reverse-engineering challenge.

React + Vite + plain CSS. No UI libraries: the 3D product ring, card shine, cursor tilt and joystick cursor are hand-built with CSS transforms and `requestAnimationFrame`.

## Run locally

```bash
npm install
npm run dev
```

## Structure

- `src/components/` — one folder per section (announcement bar, header, categories, hero, cursor)
- `src/data/products.js` — the six products in the hero ring
- `src/styles/global.css` — colours, fonts, spacing and motion tokens
