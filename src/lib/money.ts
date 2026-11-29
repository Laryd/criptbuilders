import type { LocalPrice, ProjectType } from "@/content/site";

export type Rates = Record<string, number>;
export type PriceBook = Record<string, { kes: number; localPrices: LocalPrice[] }>;

// ISO country code to the currency used there.
const COUNTRY_CURRENCY: Record<string, string> = {
  KE: "KES", UG: "UGX", TZ: "TZS", RW: "RWF", BI: "BIF", SS: "SSP", ET: "ETB", SO: "SOS", DJ: "DJF", ER: "ERN",
  SD: "SDG", CD: "CDF", NG: "NGN", GH: "GHS", ZA: "ZAR", NA: "NAD", BW: "BWP", ZM: "ZMW", ZW: "USD", MW: "MWK",
  MZ: "MZN", AO: "AOA", MG: "MGA", MU: "MUR", SC: "SCR", EG: "EGP", MA: "MAD", DZ: "DZD", TN: "TND", LY: "LYD",
  SN: "XOF", CI: "XOF", ML: "XOF", BF: "XOF", NE: "XOF", TG: "XOF", BJ: "XOF", GW: "XOF", CM: "XAF", GA: "XAF",
  CG: "XAF", TD: "XAF", CF: "XAF", GQ: "XAF", GM: "GMD", SL: "SLE", LR: "LRD", GN: "GNF", CV: "CVE", LS: "LSL", SZ: "SZL",
  US: "USD", CA: "CAD", MX: "MXN", BR: "BRL", AR: "ARS", CL: "CLP", CO: "COP", PE: "PEN", JM: "JMD", TT: "TTD",
  GB: "GBP", IE: "EUR", FR: "EUR", DE: "EUR", IT: "EUR", ES: "EUR", PT: "EUR", NL: "EUR", BE: "EUR", LU: "EUR",
  AT: "EUR", FI: "EUR", GR: "EUR", SK: "EUR", SI: "EUR", EE: "EUR", LV: "EUR", LT: "EUR", MT: "EUR", CY: "EUR", HR: "EUR",
  CH: "CHF", NO: "NOK", SE: "SEK", DK: "DKK", IS: "ISK", PL: "PLN", CZ: "CZK", HU: "HUF", RO: "RON", BG: "BGN",
  RS: "RSD", UA: "UAH", TR: "TRY", RU: "RUB",
  AE: "AED", SA: "SAR", QA: "QAR", KW: "KWD", BH: "BHD", OM: "OMR", JO: "JOD", IL: "ILS", LB: "LBP",
  IN: "INR", PK: "PKR", BD: "BDT", LK: "LKR", NP: "NPR", CN: "CNY", HK: "HKD", TW: "TWD", JP: "JPY", KR: "KRW",
  SG: "SGD", MY: "MYR", ID: "IDR", TH: "THB", VN: "VND", PH: "PHP", AU: "AUD", NZ: "NZD",
};

// Currencies shown with a symbol; the rest use their code ("UGX 120,000").
const SYMBOLS: Record<string, string> = { USD: "$", EUR: "€", GBP: "£", JPY: "¥", INR: "₹", NGN: "₦" };

export function currencyForCountry(country: string | null | undefined) {
  return country ? COUNTRY_CURRENCY[country.toUpperCase()] : undefined;
}

// Round a converted price up to two significant figures so it reads like a
// price someone chose (USD 271.43 becomes USD 280).
function niceRound(n: number) {
  if (n <= 0) return 0;
  const step = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 1);
  return Math.ceil(n / step) * step;
}

export function formatMoney(amount: number, currency: string) {
  const number = Math.round(amount).toLocaleString("en");
  const symbol = SYMBOLS[currency];
  return symbol ? `${symbol}${number}` : `${currency} ${number}`;
}

function parseCountries(list: string) {
  return list
    .split(/[\s,]+/)
    .map((c) => c.trim().toUpperCase())
    .filter(Boolean);
}

// A fixed local price for this place, if one is set. One that names the
// visitor's country beats one that applies to every country using the
// currency.
export function localPriceFor(localPrices: LocalPrice[], currency: string, country: string | null) {
  const matches = localPrices.filter((p) => p.currency.toUpperCase() === currency && p.amount > 0);
  const cc = country?.toUpperCase();
  return (
    (cc && matches.find((p) => parseCountries(p.countries).includes(cc))) ||
    matches.find((p) => parseCountries(p.countries).length === 0)
  );
}

export type Pricing = { currency: string; country: string | null; rates: Rates };

// The amount to show for a KES price: a fixed local price when one is set,
// otherwise the KES amount converted at today's rate.
export function priceIn(kes: number, localPrices: LocalPrice[], { currency, country, rates }: Pricing) {
  const local = localPriceFor(localPrices, currency, country);
  if (local) return { amount: local.amount, currency, converted: false };
  if (currency === "KES" || !rates[currency]) return { amount: kes, currency: "KES", converted: false };
  return { amount: niceRound(kes * rates[currency]), currency, converted: true };
}

export function formatPrice(kes: number, localPrices: LocalPrice[], pricing: Pricing) {
  const p = priceIn(kes, localPrices, pricing);
  return formatMoney(p.amount, p.currency);
}

export function priceBookFrom(types: ProjectType[]): PriceBook {
  return Object.fromEntries(types.map((t) => [t.id, { kes: t.fromPrice, localPrices: t.localPrices }]));
}

// Replaces {{price:<service id>}} and {{price:<KES amount>}} tokens.
export function priceTokens(text: string, book: PriceBook, pricing: Pricing) {
  return text.replace(/\{\{price:([\w-]+)\}\}/g, (token, ref: string) => {
    if (/^\d+$/.test(ref)) return formatPrice(Number(ref), [], pricing);
    const entry = book[ref];
    return entry ? formatPrice(entry.kes, entry.localPrices, pricing) : token;
  });
}

export const CURRENCY_COOKIE = "cb_currency";
export const COUNTRY_COOKIE = "cb_country";
