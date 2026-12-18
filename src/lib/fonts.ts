import localFont from "next/font/local";

/**
 * Fonts are self-hosted from src/assets/fonts (SIL Open Font License, see the
 * LICENSE files beside them). Nothing is fetched from a font service at build
 * time or in the browser.
 */

export const sans = localFont({
  src: "../assets/fonts/InstrumentSans-Variable.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-instrument-sans",
});

export const mono = localFont({
  src: [
    { path: "../assets/fonts/IBMPlexMono-Regular.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/IBMPlexMono-Medium.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  variable: "--font-plex-mono",
  adjustFontFallback: false,
});
