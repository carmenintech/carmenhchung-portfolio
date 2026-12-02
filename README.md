# carmenchung.com

Next.js App Router, Tailwind v4 (preflight only; the styling is in `src/app/globals.css`), TypeScript. No client JavaScript: the page is fully static.

```bash
npm install
npm run dev
```

## Where things are

- `src/content/chapters.ts` — the three chapters' copy. `aside` is the italic closing clause ("Don’t be fooled, kids.").
- `src/app/globals.css` — all styling. Chapters are sized in `vw` so the composition scales as a unit; the mobile layout (≤768px) is a separate block at the bottom.
- `src/lib/fonts.ts` — Playfair Display and Bodoni Moda are self-hosted from `src/fonts/`; Cormorant Garamond, Libre Caslon Text, Montserrat and Jost come through `next/font/google`, which downloads them at build time.
- `public/hero-strips.png` / `.webp` — the pre-cut transparent portrait. The WebP keeps its alpha channel and is 60KB against the PNG’s 1MB; the PNG is the fallback.

## Design source

Built from two design mockups (desktop at 1440px, mobile at 390px) with the values carried over from their inline styles. They’re two separate fixed-width artboards, so the one thing they don’t specify is what happens between: the hero row wraps naturally as it does in the desktop mockup, and the chapter copy drops to a single column at 1000px, where two columns of a `vw`-sized block get too narrow to read.
