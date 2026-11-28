import { Onest, Space_Mono, Cairo } from "next/font/google";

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

/* Arabic display + body face for the RTL site (/ar). Alexandria pairs with
   Onest's geometry and weight range; its "latin" subset carries the Latin
   digits and brand name that still appear in Arabic copy. Exposed as
   --font-arabic, applied only under <html lang="ar"> so the LTR sites are
   untouched. IBM Plex Sans Arabic / system-ui stand in as named fallbacks in
   the CSS stack (see wevtex-home.css). */
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-arabic",
  display: "swap",
});

export const fontVars = `${onest.variable} ${spaceMono.variable}`;

/** Font variables for the Arabic site: the Latin faces (for the logo, digits and
    Latin brand names) plus the Arabic face. */
export const fontVarsAr = `${onest.variable} ${spaceMono.variable} ${cairo.variable}`;
