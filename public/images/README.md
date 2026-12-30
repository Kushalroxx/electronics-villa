# Storefront Media Contract

All imagery in this demo storefront is supplied by the owner later. Until a slot is enabled, the storefront renders an intentional, clearly labeled placeholder in the same locked aspect-ratio frame. No image files are generated or committed by the implementation.

Source of truth: `src/data/media.ts`.

## How to enable a slot

1. Add the file at the documented path beneath `public/images/`.
2. In `src/data/media.ts`, change that slot's `src` from `null` to its `path` value (for example `src: "/images/products/galaxy-s-series.webp"`).
3. Rebuild. No component edits are required.

`MediaFrame` resolves `src` through `withBasePath()`, so the configured `NEXT_PUBLIC_BASE_PATH` is prefixed automatically in static-export builds.

## Formats and budgets

- Product images: **WebP**, 1200 × 900 (4:3), dark-studio lighting, target **≤ 250 KB** each.
- Promotional images: **WebP**, 1600 × 1000 (16:10), target **≤ 350 KB** each.
- Keep titles, prices, and CTA copy out of promotional images — all text is rendered as page content over/next to the 16:10 frame. Leave negative space around the main subject where overlay copy sits (typically lower-left / upper-right depending on the banner layout).
- Optional brand mark: SVG (preferred) or transparent PNG ≥ 1024 × 1024, light-on-dark.
- Optional Samsung wordmark SVG: use only with appropriate usage rights.
- Optional hero atmosphere: WebP, 2400 × 1600, dark blue lighting/texture.

## Required product files

Directory: `public/images/products/` — 1200 × 900 (4:3) WebP.

| Filename | Slot key | Placeholder label |
| --- | --- | --- |
| `galaxy-s-series.webp` | `galaxy-s-series` | Galaxy S Series |
| `galaxy-z-fold.webp` | `galaxy-z-fold` | Galaxy Z Fold |
| `galaxy-z-flip.webp` | `galaxy-z-flip` | Galaxy Z Flip |
| `neo-qled.webp` | `neo-qled` | Neo QLED |
| `oled.webp` | `oled` | OLED |
| `galaxy-book-pro.webp` | `galaxy-book-pro` | Galaxy Book Pro |
| `galaxy-book-360.webp` | `galaxy-book-360` | Galaxy Book 360 |
| `bespoke-4-door-flex-refrigerator.webp` | `bespoke-4-door-flex-refrigerator` | Bespoke 4-Door Flex Refrigerator |
| `bespoke-french-door-refrigerator.webp` | `bespoke-french-door-refrigerator` | Bespoke French Door Refrigerator |
| `windfree-wall-mount-air-conditioner.webp` | `windfree-wall-mount-air-conditioner` | WindFree Wall-Mount Air Conditioner |
| `galaxy-watch.webp` | `galaxy-watch` | Galaxy Watch |
| `galaxy-watch-ultra.webp` | `galaxy-watch-ultra` | Galaxy Watch Ultra |

## Required promotional files

Directory: `public/images/promotions/` — 1600 × 1000 (16:10) WebP.

| Filename | Slot key | Banner |
| --- | --- | --- |
| `galaxy-ai.webp` | `galaxy-ai` | Experience Galaxy AI |
| `home-entertainment.webp` | `home-entertainment` | Upgrade your home entertainment |
| `intelligent-home-appliances.webp` | `intelligent-home-appliances` | Discover intelligent home appliances |

## Optional brand and hero files

| Path | Dimensions | Notes |
| --- | --- | --- |
| `public/images/brand/electronics-villa-mark.svg` | 1024 × 1024 (1:1) preferred | Transparent SVG or PNG ≥ 1024 px; inline SVG/CSS "EV" mark fallback |
| `public/images/brand/samsung-wordmark.svg` | 1200 × 300 (4:1) | Only with usage rights; typographic "SAMSUNG" fallback |
| `public/images/hero/atmosphere.webp` | 2400 × 1600 (3:2) | Dark lighting/texture backdrop; CSS radial glow fallback |

## Licensing and demo notice

Product names, promotional titles, and demo variant labels are demonstration content only. Supplying an image confirms the owner has the rights and licenses required to publish it. This repository ships no stock or generated imagery; all placeholders remain until files are supplied and enabled.
