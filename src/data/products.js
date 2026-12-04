// The six products in the hero ring, in category order.
// headline + cta drive the hero's left panel; the rest is kept for later sections.
export const products = [
  {
    id: 'aether-x1',
    category: 'Smartphones',
    accent: '#7c6ef0', // card rim, floor glow, CTA arrow, eyebrow
    headline: ['Pocket-sized', 'flagships'], // bold sans line, then italic serif line
    cta: 'Shop smartphones',
    name: 'Aether X1',
    tagline: 'Pro camera. Titanium frame.',
    description:
      'A 6.7-inch edge-to-edge display, a triple 50 MP camera system and an all-day battery, wrapped in brushed titanium.',
    details: [
      { label: 'Display', value: '6.7" LTPO OLED · 120 Hz' },
      { label: 'Camera', value: '50 MP triple system' },
      { label: 'Battery', value: '5,000 mAh · 65 W' },
    ],
    price: '$1,099',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 'vector-book-16',
    category: 'Laptops',
    accent: '#3fb8e8', // card rim, floor glow, CTA arrow, eyebrow
    headline: ['Featherweight', 'powerhouses'], // bold sans line, then italic serif line
    cta: 'Shop laptops',
    name: 'Vector Book 16',
    tagline: 'Studio power, featherweight.',
    description:
      'A 16-inch mini-LED laptop with a 14-core processor and up to 22 hours of battery, in a 1.6 kg aluminium unibody.',
    details: [
      { label: 'Display', value: '16" mini-LED · 3.2K' },
      { label: 'Chip', value: '14-core N-Series' },
      { label: 'Battery', value: 'Up to 22 hours' },
    ],
    price: '$1,899',
    image: 'https://images.unsplash.com/photo-1588053631229-d04fd47cf0ad?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 'halo-max',
    category: 'Headphones',
    accent: '#f08a4b', // card rim, floor glow, CTA arrow, eyebrow
    headline: ['Studio-grade', 'silence'], // bold sans line, then italic serif line
    cta: 'Shop headphones',
    name: 'Halo Max',
    tagline: 'Silence, perfected.',
    description:
      'Over-ear headphones with adaptive noise cancelling, spatial audio and memory-foam cushions for all-day listening.',
    details: [
      { label: 'Noise cancelling', value: 'Adaptive ANC' },
      { label: 'Battery', value: '40 hours' },
      { label: 'Audio', value: 'Spatial · Hi-Res' },
    ],
    price: '$449',
    image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 'orbit-watch-s',
    category: 'Smartwatches',
    accent: '#34d399', // card rim, floor glow, CTA arrow, eyebrow
    headline: ['Wrist-worn', 'intelligence'], // bold sans line, then italic serif line
    cta: 'Shop smartwatches',
    name: 'Orbit Watch S',
    tagline: 'Your health, in orbit.',
    description:
      'A sapphire-glass smartwatch with ECG, sleep tracking and dual-band GPS, water resistant to 100 metres.',
    details: [
      { label: 'Display', value: '1.9" AMOLED' },
      { label: 'Sensors', value: 'ECG · SpO₂ · Temperature' },
      { label: 'Battery', value: '7 days' },
    ],
    price: '$499',
    image: 'https://images.unsplash.com/photo-1523395451704-22c6fb0522cf?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 'slate-tab-12',
    category: 'Tablets',
    accent: '#e66fd0', // card rim, floor glow, CTA arrow, eyebrow
    headline: ['Canvas-ready', 'creativity'], // bold sans line, then italic serif line
    cta: 'Shop tablets',
    name: 'Slate Tab 12',
    tagline: 'Draw, write, create.',
    description:
      'A 12.4-inch tablet with a 144 Hz display, pressure-sensitive stylus support and quad speakers tuned for cinema.',
    details: [
      { label: 'Display', value: '12.4" OLED · 144 Hz' },
      { label: 'Stylus', value: '4,096 pressure levels' },
      { label: 'Audio', value: 'Quad speakers' },
    ],
    price: '$799',
    image: 'https://images.pexels.com/photos/35457070/pexels-photo-35457070.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    id: 'flux-buds',
    category: 'Accessories',
    accent: '#e8c14a', // card rim, floor glow, CTA arrow, eyebrow
    headline: ['Everyday', 'essentials'], // bold sans line, then italic serif line
    cta: 'Shop accessories',
    name: 'Flux Buds',
    tagline: 'Pocket-sized, studio-grade.',
    description:
      'Featherweight in-ear monitors with dual dynamic drivers, a tangle-free braided cable and an in-line remote for calls and music.',
    details: [
      { label: 'Drivers', value: 'Dual dynamic · 10 mm' },
      { label: 'Cable', value: '1.2 m braided' },
      { label: 'Weight', value: '4 g per bud' },
    ],
    price: '$79',
    image: 'https://images.unsplash.com/photo-1584947113970-7d730f565515?w=900&q=80&auto=format&fit=crop',
  },
]
