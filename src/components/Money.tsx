"use client";

import type { ComponentProps } from "react";
import type { LocalPrice } from "@/content/site";
import { useMoney } from "./CurrencyProvider";

// A starting price in the visitor's currency: their fixed local price if one
// is set, otherwise the KES price converted at today's rate.
export function Price({ kes, localPrices }: { kes: number; localPrices?: LocalPrice[] }) {
  const { price } = useMoney();
  return <>{price(kes, localPrices)}</>;
}

// Text with {{price:...}} tokens shown in the visitor's currency.
export function MoneyText({ text }: { text: string }) {
  const money = useMoney();
  return <>{money.text(text)}</>;
}

export function whatsappHref(number: string, message?: string) {
  const base = `https://wa.me/${number.replace(/\D/g, "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// A WhatsApp link whose prefilled message can quote prices with tokens.
export function WhatsAppLink({
  number,
  message,
  ...props
}: { number: string; message?: string } & Omit<ComponentProps<"a">, "href">) {
  const money = useMoney();
  return (
    <a
      href={whatsappHref(number, message ? money.text(message) : undefined)}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  );
}

export function CurrencySelect({ className = "" }: { className?: string }) {
  const { currency, options, setCurrency } = useMoney();
  if (options.length < 2) return null;
  return (
    <label className={`relative inline-flex items-center ${className}`}>
      <span className="sr-only">Show prices in</span>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        className="cursor-pointer appearance-none rounded-full bg-mist py-2.5 pr-8 pl-4 text-sm font-semibold text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-bead-blue"
      >
        {options.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <span aria-hidden className="pointer-events-none absolute right-3.5 text-xs">
        ▾
      </span>
    </label>
  );
}

// Explains where non-KES prices come from. Hidden for KES visitors.
export function CurrencyNote({ className = "" }: { className?: string }) {
  const { currency, note } = useMoney();
  if (currency === "KES") return null;
  return (
    <p className={className}>
      {note}{" "}
      <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer" className="underline">
        Rates by Exchange Rate API
      </a>
      .
    </p>
  );
}
