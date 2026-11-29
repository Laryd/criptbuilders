"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import type { Content } from "@/content/site";
import { useMoney } from "./CurrencyProvider";
import { whatsappHref } from "./Money";

const field =
  "w-full rounded-xl border-2 border-ink/10 bg-white px-4 py-3 text-base text-ink placeholder:text-muted/80 focus:border-bead-blue focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-bead-blue";

export function QuoteForm({
  copy,
  projectLabels,
  budgets,
  siteName,
  whatsapp,
}: {
  copy: Content["home"]["form"];
  projectLabels: string[];
  budgets: Content["budgets"];
  siteName: string;
  whatsapp: string;
}) {
  const [error, setError] = useState<string | null>(null);
  const { price } = useMoney();

  // Budget ranges are kept in KES and shown in the visitor's currency.
  const budgetLabels = [
    ...budgets.map(({ min, max }) => {
      if (min > 0 && max > 0) return `${price(min)} ${copy.budgetTo} ${price(max)}`;
      if (max > 0) return `${copy.budgetBelow} ${price(max)}`;
      if (min > 0) return `${copy.budgetAbove} ${price(min)}`;
      return copy.unsureBudget;
    }),
    copy.unsureBudget,
  ].filter((b, i, all) => all.indexOf(b) === i);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const project = String(data.get("project") ?? "");
    const budget = String(data.get("budget") ?? "");
    const details = String(data.get("details") ?? "").trim();

    if (!name) {
      setError(copy.nameError);
      return;
    }
    setError(null);

    const lines = [
      `Hi ${siteName}, my name is ${name}.`,
      `I'd like a quote for: ${project}.`,
      `Budget: ${budget}.`,
      details && `Details: ${details}`,
    ].filter(Boolean);

    window.open(whatsappHref(whatsapp, lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5">
      <div className="grid gap-1.5">
        <label htmlFor="name" className="font-semibold">
          {copy.nameLabel}
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          className={field}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "form-error" : undefined}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <label htmlFor="project" className="font-semibold">
            {copy.projectLabel}
          </label>
          <select id="project" name="project" className={field} defaultValue={projectLabels[0]}>
            {projectLabels.map((label) => (
              <option key={label}>{label}</option>
            ))}
            <option>{copy.otherOption}</option>
          </select>
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="budget" className="font-semibold">
            {copy.budgetLabel}
          </label>
          {/* Keyed by currency so the default resets when the labels change. */}
          <select
            key={budgetLabels.join()}
            id="budget"
            name="budget"
            className={field}
            defaultValue={copy.unsureBudget}
          >
            {budgetLabels.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-1.5">
        <label htmlFor="details" className="font-semibold">
          {copy.detailsLabel} <span className="font-normal text-muted">{copy.detailsOptional}</span>
        </label>
        <textarea id="details" name="details" rows={4} placeholder={copy.detailsPlaceholder} className={field} />
      </div>

      {error && (
        <p id="form-error" role="alert" className="font-medium text-[#b42318]">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-bead-red px-7 py-3.5 font-semibold text-white transition-colors duration-150 hover:bg-bead-red-deep"
        >
          <MessageCircle aria-hidden className="size-5" />
          {copy.submit}
        </button>
        <p className="text-sm text-muted">{copy.submitNote}</p>
      </div>
    </form>
  );
}
