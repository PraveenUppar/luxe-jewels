# Luxe Jewels

A single-page luxury jewellery showcase: dark, mobile-first, with gold accents. Concept project; imagery is AI-generated.

**Stack:** Vite, React, TypeScript, Tailwind v4, shadcn/ui, [React Bits](https://reactbits.dev), Motion, GSAP, Lenis.

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
npm run dev:phone    # also reachable from a phone on the same Wi-Fi
npm run build        # production build in dist/
```

## Media

Put original images and videos in `media-src/raw/` (not committed), then run:

```bash
npm run media        # images -> optimized webp, videos -> 1080p, into public/media
```

## Where things are

- `src/sections/` page sections, in order of appearance set in `src/App.tsx`
- `src/components/` React Bits effects, shared pieces, layout
- `src/data/` and `src/lib/site.ts` copy, collections, pieces, nav
- `src/index.css` colours and fonts (Bodoni Moda + Manrope)

## Deploy

Free on Cloudflare Pages. See [docs/deploy.md](docs/deploy.md).

The appointment form is a demo and sends nothing until a form service is connected.
