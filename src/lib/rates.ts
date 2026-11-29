import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { Rates } from "./money";

// Exchange rates from 1 KES to every other currency, refreshed daily.
// Source: ExchangeRate-API open access endpoint (no key; attribution is shown
// next to converted prices).
export async function getRates(): Promise<Rates> {
  "use cache";
  cacheTag("rates");

  try {
    const res = await fetch("https://open.er-api.com/v6/latest/KES");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = (await res.json()) as { result?: string; rates?: Rates };
    if (json.result !== "success" || !json.rates) throw new Error("Unexpected response");
    cacheLife("days");
    return { ...json.rates, KES: 1 };
  } catch (err) {
    console.error("Couldn't load exchange rates; showing KES only.", err);
    cacheLife("minutes");
    return { KES: 1 };
  }
}
