import { Onest, Space_Mono } from "next/font/google";
import localFont from "next/font/local";

/* Self-hosted via next/font (no render-blocking Google Fonts request, no
   layout shift), shared by both root layouts and the global 404.
   Design system: Onest for display + body, Space Mono for eyebrows / labels / data. */
const onest = Onest({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono-face",
  display: "swap",
});

/* Arabic display + body face for the RTL site (/ar): Firjar, self-hosted via
   next/font/local (no third-party request, no CSP dependency). Exposed as
   --font-arabic and applied only under <html lang="ar"> via the [dir="rtl"]
   stack in wevtex-home.css, so the LTR sites are untouched. */
const firjar = localFont({
  src: [
    { path: "./firjar/Firjar-400.ttf", weight: "400", style: "normal" },
    { path: "./firjar/Firjar-500.ttf", weight: "500", style: "normal" },
    { path: "./firjar/Firjar-600.ttf", weight: "600", style: "normal" },
    { path: "./firjar/Firjar-700.ttf", weight: "700", style: "normal" },
    { path: "./firjar/Firjar-800.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-arabic",
  display: "swap",
});

export const fontVars = `${onest.variable} ${spaceMono.variable}`;

/** Font variables for the Arabic site: the Latin faces (for the logo, digits and
    Latin brand names) plus the self-hosted Arabic face (Firjar). */
export const fontVarsAr = `${onest.variable} ${spaceMono.variable} ${firjar.variable}`;
