import localFont from "next/font/local";
import { Cormorant_Garamond, Libre_Caslon_Text, Montserrat, Jost } from "next/font/google";

/**
 * next/font/local is compiled, not executed, so every call has to sit at
 * module scope with literal paths. Playfair Display (the giant chapter
 * numerals and the closing headline) and Bodoni Moda (the hero subheading)
 * are both SIL OFL and need real italics, so they're self-hosted from
 * Fontsource files. The rest come through next/font/google, which
 * downloads and self-hosts at build time, so nothing calls out to Google at
 * runtime.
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

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  // 600 is the testimonial initials; the italic is the work page's pull quote.
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
  fallback: ["Garamond", "Times New Roman", "serif"],
});

export const libreCaslon = Libre_Caslon_Text({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-libre-caslon",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-montserrat",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

export const jost = Jost({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-jost",
  display: "swap",
  fallback: ["Futura", "Helvetica Neue", "sans-serif"],
});
