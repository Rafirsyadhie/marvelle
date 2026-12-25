import { Cormorant_Garamond, Manrope } from "next/font/google";

/**
 * Swap these two calls to change the typography. Keep the variable names:
 * the design tokens in src/styles/globals.css read them.
 */
export const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display-face",
  display: "swap",
});

export const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body-face",
  display: "swap",
});
