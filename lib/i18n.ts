/**
 * The site's two languages. French is the default and stays at the root
 * (/creation-site-web-maroc); English lives under /en with its own keyword
 * URLs (/en/web-design-morocco). See lib/i18n-paths.ts for the URL map.
 */
export type Locale = "fr" | "en" | "ar";

export const LOCALES: Locale[] = ["fr", "en", "ar"];
export const DEFAULT_LOCALE: Locale = "fr";

/** Open Graph locale codes. */
export const OG_LOCALE: Record<Locale, string> = { fr: "fr_MA", en: "en_US", ar: "ar_MA" };

/** Text direction per language. Arabic is the site's only right-to-left locale. */
export const DIR: Record<Locale, "ltr" | "rtl"> = { fr: "ltr", en: "ltr", ar: "rtl" };

/** The short label shown in the language switcher for each locale. */
export const LOCALE_LABEL: Record<Locale, string> = { fr: "FR", en: "EN", ar: "ع" };

/**
 * Reads a per-language copy table, falling back to English for a language that
 * has no entry yet. This is what lets an Arabic page render in English while
 * its translation is being written, instead of crashing on a missing key.
 *
 * TODO(ar): as each view gets a real `ar:` table from the translator, the
 * fallback simply stops being taken — no call site changes.
 */
export function tr<T>(table: Record<string, T> & { en: T }, locale: Locale): T {
  return table[locale] ?? table.en;
}
