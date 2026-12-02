import localFont from "next/font/local";

/**
 * next/font/local is compiled, not executed, so every call has to sit at
 * module scope with literal paths. All six families are SIL OFL and
 * self-hosted from Fontsource's latin subsets, so a build never has to reach
 * Google Fonts (next/font/google fetches at build time, and that fetch
 * failed on Netlify) and nothing calls out to Google at runtime.
 */
export const playfair = localFont({
  src: [
    { path: "../fonts/playfair-display-latin-wght-normal.woff2", weight: "400 900", style: "normal" },
    { path: "../fonts/playfair-display-latin-wght-italic.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
  // No "Bodoni 72" here: next/font writes fallbacks into the custom property
  // unquoted, and an unquoted family containing a bare number is invalid CSS,
  // which makes every `font-family: var(--f-display)` declaration drop out
  // and silently fall back to the inherited body font.
  fallback: ["Didot", "Georgia", "serif"],
});

export const bodoni = localFont({
  src: [
    { path: "../fonts/bodoni-moda-latin-wght-normal.woff2", weight: "400 900", style: "normal" },
    { path: "../fonts/bodoni-moda-latin-wght-italic.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-bodoni",
  display: "swap",
  fallback: ["Didot", "Times New Roman", "serif"],
});

export const cormorant = localFont({
  src: [
    { path: "../fonts/cormorant-garamond-latin-wght-normal.woff2", weight: "300 700", style: "normal" },
    // The work page's pull quote.
    { path: "../fonts/cormorant-garamond-latin-wght-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
  fallback: ["Garamond", "Times New Roman", "serif"],
});

export const libreCaslon = localFont({
  src: [{ path: "../fonts/libre-caslon-text-latin-400-normal.woff2", weight: "400", style: "normal" }],
  variable: "--font-libre-caslon",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const montserrat = localFont({
  src: [{ path: "../fonts/montserrat-latin-wght-normal.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-montserrat",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

export const jost = localFont({
  src: [{ path: "../fonts/jost-latin-wght-normal.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-jost",
  display: "swap",
  fallback: ["Futura", "Helvetica Neue", "sans-serif"],
});
