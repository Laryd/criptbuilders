"use client";

import { createContext, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import type { LocalPrice } from "@/content/site";
import {
  COUNTRY_COOKIE,
  CURRENCY_COOKIE,
  currencyForCountry,
  formatPrice,
  priceTokens,
  type PriceBook,
  type Pricing,
  type Rates,
} from "@/lib/money";

const CHANGE_EVENT = "currencychange";

type Settings = { offered: string[]; fallback: string; note: string };

type Money = Pricing & {
  options: string[];
  note: string;
  setCurrency: (code: string) => void;
  price: (kes: number, localPrices?: LocalPrice[]) => string;
  text: (template: string) => string;
};

const MoneyContext = createContext<Money | null>(null);

function readCookie(name: string) {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

// Country from the location cookie set by the proxy, or from the browser's
// language region (en-US) when the host gives no location.
function detectCountry() {
  const fromIp = readCookie(COUNTRY_COOKIE);
  if (fromIp && fromIp !== "XX") return fromIp.toUpperCase();
  const region = navigator.languages
    ?.map((l) => l.split("-")[1])
    .find((r) => r && r.length === 2);
  return region ? region.toUpperCase() : null;
}

// "KES|KE" style snapshot so React compares a single string.
function useSnapshot(settings: Settings, valid: (code: string) => boolean) {
  return useSyncExternalStore(
    subscribe,
    () => {
      const country = detectCountry();
      const chosen = readCookie(CURRENCY_COOKIE);
      const local = currencyForCountry(country);
      const currency =
        (chosen && valid(chosen) && chosen) ||
        (local && valid(local) && local) ||
        (country ? settings.fallback : "KES");
      return `${valid(currency) ? currency : "KES"}|${country ?? ""}`;
    },
    () => "KES|",
  );
}

export function CurrencyProvider({
  rates,
  book,
  settings,
  children,
}: {
  rates: Rates;
  book: PriceBook;
  settings: Settings;
  children: ReactNode;
}) {
  const valid = useMemo(() => {
    const fixed = new Set(Object.values(book).flatMap((b) => b.localPrices.map((p) => p.currency.toUpperCase())));
    return (code: string) => code === "KES" || code in rates || fixed.has(code);
  }, [rates, book]);

  const snapshot = useSnapshot(settings, valid);

  const value = useMemo<Money>(() => {
    const [currency, country] = snapshot.split("|");
    const pricing: Pricing = { currency, country: country || null, rates };
    const local = currencyForCountry(country);
    const options = Array.from(new Set(["KES", ...(local ? [local] : []), ...settings.offered, currency])).filter(valid);
    return {
      ...pricing,
      options,
      note: settings.note,
      setCurrency(code) {
        document.cookie = `${CURRENCY_COOKIE}=${encodeURIComponent(code)}; path=/; max-age=31536000; samesite=lax`;
        window.dispatchEvent(new Event(CHANGE_EVENT));
      },
      price: (kes, localPrices = []) => formatPrice(kes, localPrices, pricing),
      text: (template) => priceTokens(template, book, pricing),
    };
  }, [snapshot, rates, book, settings, valid]);

  return <MoneyContext value={value}>{children}</MoneyContext>;
}

export function useMoney() {
  const money = useContext(MoneyContext);
  if (!money) throw new Error("useMoney must be used inside CurrencyProvider");
  return money;
}
