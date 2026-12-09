"use client";

/**
 * The visitor's chosen display currency, for client components.
 *
 * Each root layout wraps the page in a CurrencyProvider. A price is rendered
 * with <Money mad={...} />, which converts the dirham amount to the chosen
 * currency and formats it for the page language. The choice is kept in
 * localStorage so it survives navigation, and the default is MAD, so the first
 * (server) paint matches the statically rendered pages — no hydration mismatch.
 */

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { useLocale } from "./locale";
import { CURRENCIES, DEFAULT_CURRENCY, formatMoney, isCurrency, madValue, type Currency } from "@/lib/currency";

const STORAGE_KEY = "wevtex-currency";

const CurrencyContext = createContext<{ currency: Currency; setCurrency: (c: Currency) => void }>({
  currency: DEFAULT_CURRENCY,
  setCurrency: () => {},
});

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>(DEFAULT_CURRENCY);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (isCurrency(stored)) setCurrencyState(stored);
    } catch {
      /* private mode / blocked storage: keep the default */
    }
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && isCurrency(e.newValue)) setCurrencyState(e.newValue);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setCurrency = useCallback((c: Currency) => {
    setCurrencyState(c);
    try {
      localStorage.setItem(STORAGE_KEY, c);
    } catch {
      /* ignore */
    }
  }, []);

  return <CurrencyContext.Provider value={{ currency, setCurrency }}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  return useContext(CurrencyContext);
}

/**
 * A dirham price, shown in the chosen currency. `mad` may be the raw price
 * string ("1 899", "من 500") or a number; the numeric part is used.
 */
export function Money({ mad }: { mad: number | string }) {
  const locale = useLocale();
  const { currency } = useCurrency();
  const { amount, suffix } = formatMoney(madValue(mad), currency, locale);
  return (
    <>
      {amount}
      <span className="cur">{suffix}</span>
    </>
  );
}

export { CURRENCIES };
