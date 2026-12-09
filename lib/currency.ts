/**
 * Display currencies for the price surfaces.
 *
 * Every price in the project is authored in Moroccan dirham (MAD); this module
 * converts a MAD amount to the currency the visitor picks in the header and
 * formats it. Conversion is for display only (indicative) — the firm quote is
 * always in MAD — so rates are static and rounded to a clean step per currency.
 *
 * Rates are approximate, last reviewed 2026-12. To update, change `perMad`
 * (how many units of the currency one dirham buys).
 */

import type { Locale } from "./i18n";

export type Currency = "MAD" | "USD" | "EUR" | "SAR" | "XOF";

export const DEFAULT_CURRENCY: Currency = "MAD";

type CurrencyInfo = {
  /** Units of this currency per 1 MAD. */
  perMad: number;
  /** Converted amounts are rounded to the nearest multiple of this. */
  step: number;
  /** Symbol/label shown after the amount, per UI language. */
  suffix: Record<Locale, string>;
  /** Full name for the picker, per UI language. */
  name: Record<Locale, string>;
};

export const CURRENCIES: Record<Currency, CurrencyInfo> = {
  MAD: {
    perMad: 1,
    step: 1,
    suffix: { fr: "DH", en: "MAD", ar: "درهم" },
    name: { fr: "Dirham marocain (MAD)", en: "Moroccan Dirham (MAD)", ar: "درهم مغربي (MAD)" },
  },
  USD: {
    perMad: 0.1, // 1 USD ≈ 10 MAD
    step: 5,
    suffix: { fr: "$", en: "$", ar: "$" },
    name: { fr: "Dollar US ($)", en: "US Dollar ($)", ar: "دولار أمريكي ($)" },
  },
  EUR: {
    perMad: 0.0926, // 1 EUR ≈ 10.8 MAD
    step: 5,
    suffix: { fr: "€", en: "€", ar: "€" },
    name: { fr: "Euro (€)", en: "Euro (€)", ar: "يورو (€)" },
  },
  SAR: {
    perMad: 0.375, // 1 SAR ≈ 2.67 MAD
    step: 10,
    suffix: { fr: "SAR", en: "SAR", ar: "ر.س" },
    name: { fr: "Riyal saoudien (SAR)", en: "Saudi Riyal (SAR)", ar: "ريال سعودي (SAR)" },
  },
  XOF: {
    perMad: 60.73, // 1 EUR = 655.957 XOF, 1 EUR ≈ 10.8 MAD
    step: 1000,
    suffix: { fr: "FCFA", en: "FCFA", ar: "فرنك CFA" },
    name: { fr: "Franc CFA (FCFA)", en: "CFA Franc (FCFA)", ar: "فرنك CFA (FCFA)" },
  },
};

/** The order currencies appear in the picker. */
export const CURRENCY_ORDER: Currency[] = ["MAD", "USD", "EUR", "SAR", "XOF"];

export function isCurrency(v: unknown): v is Currency {
  return typeof v === "string" && v in CURRENCIES;
}

/** Pull the numeric dirham value out of a price string ("1 899", "من 500"). */
export function madValue(price: string | number | undefined): number {
  if (typeof price === "number") return price;
  if (!price) return 0;
  const digits = price.replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}

function group(n: number, locale: Locale): string {
  const sep = locale === "fr" ? " " : ","; // fr: thin space; en/ar: comma (bidi-safe)
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, sep);
}

/** Convert a MAD amount to `currency` and format it for `locale`. */
export function formatMoney(
  mad: number,
  currency: Currency,
  locale: Locale,
): { amount: string; suffix: string } {
  const info = CURRENCIES[currency];
  const raw = mad * info.perMad;
  const rounded = info.step > 1 ? Math.round(raw / info.step) * info.step : Math.round(raw);
  return { amount: group(rounded, locale), suffix: info.suffix[locale] };
}
