"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { budgets, projectTypes, site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

const field =
  "w-full rounded-xl border-2 border-ink/10 bg-white px-4 py-3 text-base text-ink placeholder:text-muted/80 focus:border-bead-blue focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-bead-blue";

export function QuoteForm() {
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const project = String(data.get("project") ?? "");
    const budget = String(data.get("budget") ?? "");
    const details = String(data.get("details") ?? "").trim();

    if (!name) {
      setError("Add your name so we know who we're talking to.");
      return;
    }
    setError(null);

    const lines = [
      `Hi ${site.name}, my name is ${name}.`,
      `I'd like a quote for: ${project}.`,
      `Budget: ${budget}.`,
      details && `Details: ${details}`,
    ].filter(Boolean);

    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5">
      <div className="grid gap-1.5">
        <label htmlFor="name" className="font-semibold">
          Your name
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
            What do you need?
          </label>
          <select id="project" name="project" className={field} defaultValue={projectTypes[0].label}>
            {projectTypes.map((p) => (
              <option key={p.id}>{p.label}</option>
            ))}
            <option>Something else</option>
          </select>
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="budget" className="font-semibold">
            Budget
          </label>
          <select id="budget" name="budget" className={field} defaultValue={budgets[budgets.length - 1]}>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-1.5">
        <label htmlFor="details" className="font-semibold">
          Tell us about it <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="details"
          name="details"
          rows={4}
          placeholder="e.g. We're a school with 600 students and want parents to pay fees on M-Pesa."
          className={field}
        />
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
          Send on WhatsApp
        </button>
        <p className="text-sm text-muted">Opens WhatsApp with your message ready to send.</p>
      </div>
    </form>
  );
}
