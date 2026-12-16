"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import type { Content, ProjectType } from "@/content/site";
import { beadCycle } from "@/lib/ui";
import { useMoney } from "./CurrencyProvider";
import { whatsappHref } from "./Money";

// Fired by the hero's "Get a quote" button so the quiz starts on the picked type.
export const PICK_EVENT = "estimate:pick";

const STEPS = 5;

const field =
  "w-full rounded-xl border-2 border-ink/10 bg-white px-4 py-3 text-base text-ink placeholder:text-muted/80 focus:border-wine focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wine";

function chip(active: boolean) {
  return `inline-flex items-center gap-2 rounded-full border-2 px-4 py-2.5 text-left font-semibold transition-colors duration-150 ${
    active ? "border-ink bg-ink text-white" : "border-ink/15 bg-white text-ink hover:border-ink/50"
  }`;
}

export function EstimateQuiz({
  copy,
  projectTypes,
  budgets,
  siteName,
  whatsapp,
}: {
  copy: Content["home"]["form"];
  projectTypes: ProjectType[];
  budgets: Content["budgets"];
  siteName: string;
  whatsapp: string;
}) {
  const { price } = useMoney();
  const [step, setStep] = useState(0);
  const [type, setType] = useState<string | null>(null);
  const [stage, setStage] = useState<string | null>(null);
  const [features, setFeatures] = useState<string[]>([]);
  const [budget, setBudget] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const picked = projectTypes.find((p) => p.id === type);
  const typeLabel = picked?.label ?? (type === "other" ? copy.otherOption : null);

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

  useEffect(() => {
    function onPick(e: Event) {
      const id = (e as CustomEvent<string>).detail;
      if (!projectTypes.some((p) => p.id === id)) return;
      setType(id);
      moved.current = false;
      setStep(1);
    }
    window.addEventListener(PICK_EVENT, onPick);
    return () => window.removeEventListener(PICK_EVENT, onPick);
  }, [projectTypes]);

  // Move focus to the new question after Back or Next, not on first load.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [step]);

  function go(to: number) {
    moved.current = true;
    setError(null);
    setStep(Math.max(0, Math.min(STEPS - 1, to)));
  }

  const canNext = [type !== null, stage !== null, true, budget !== null, true][step];

  function toggleFeature(f: string) {
    setFeatures((all) => (all.includes(f) ? all.filter((x) => x !== f) : [...all, f]));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < STEPS - 1) {
      if (canNext) go(step + 1);
      return;
    }
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const details = String(data.get("details") ?? "").trim();
    if (!name) {
      setError(copy.nameError);
      return;
    }
    setError(null);

    const lines = [
      `Hi ${siteName}, my name is ${name}.`,
      `I'd like an estimate for: ${typeLabel ?? copy.otherOption}.`,
      stage && `Where we are: ${stage}.`,
      features.length > 0 && `It should have: ${features.join(", ")}.`,
      budget && `Budget: ${budget}.`,
      details && `Details: ${details}`,
    ].filter(Boolean);

    window.open(whatsappHref(whatsapp, lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  const titles = [copy.projectTitle, copy.stageTitle, copy.featuresTitle, copy.budgetTitle, copy.contactTitle];

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-1 flex-col">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-muted">{copy.stepOf.replace("{label}", String(step + 1))}</p>
        <ol aria-hidden className="flex gap-1.5">
          {titles.map((t, i) => (
            <li
              key={t}
              className="size-3 rounded-full transition-colors duration-300"
              style={{ background: i <= step ? beadCycle[i % beadCycle.length] : "rgb(20 20 20 / 0.12)" }}
            />
          ))}
        </ol>
      </div>

      <fieldset className="mt-6 flex-1">
        <legend className="contents">
          <h3
            ref={headingRef}
            tabIndex={-1}
            className="text-[1.75rem] leading-tight font-bold tracking-tight focus:outline-none"
          >
            {titles[step]}
          </h3>
        </legend>

        {step === 0 && (
          <div role="radiogroup" aria-label={copy.projectTitle} className="mt-6 flex flex-wrap gap-2.5">
            {[...projectTypes.map((p) => ({ id: p.id, label: p.label })), { id: "other", label: copy.otherOption }].map((p) => (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={type === p.id}
                onClick={() => setType(p.id)}
                className={chip(type === p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
        )}

        {step === 1 && (
          <div role="radiogroup" aria-label={copy.stageTitle} className="mt-6 grid gap-2.5">
            {copy.stages.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={stage === s}
                onClick={() => setStage(s)}
                className={`${chip(stage === s)} justify-between rounded-2xl`}
              >
                {s}
                {stage === s && <Check aria-hidden className="size-5 shrink-0" strokeWidth={3} />}
              </button>
            ))}
          </div>
        )}

        {step === 2 && (
          <>
            <p className="mt-2 text-muted">{copy.featuresHint}</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {copy.features.map((f) => {
                const on = features.includes(f);
                return (
                  <button key={f} type="button" aria-pressed={on} onClick={() => toggleFeature(f)} className={chip(on)}>
                    {on && <Check aria-hidden className="size-4" strokeWidth={3} />}
                    {f}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {step === 3 && (
          <div role="radiogroup" aria-label={copy.budgetTitle} className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {budgetLabels.map((b) => (
              <button
                key={b}
                type="button"
                role="radio"
                aria-checked={budget === b}
                onClick={() => setBudget(b)}
                className={`${chip(budget === b)} justify-center rounded-2xl`}
              >
                {b}
              </button>
            ))}
          </div>
        )}

        {step === 4 && (
          <div className="mt-6 grid gap-5">
            {picked && (
              <div className="on-dark rounded-[20px] bg-ink px-5 py-4 text-white">
                <p className="text-sm text-night-text">{picked.label}</p>
                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <p className="headline text-[1.75rem]">
                    <span className="font-sans text-base font-semibold tracking-normal">{copy.estimateLabel} </span>
                    {price(picked.fromPrice, picked.localPrices)}
                  </p>
                  <p className="text-night-text">
                    {copy.timelineLabel}: <span className="font-semibold text-white">{picked.timeline}</span>
                  </p>
                </div>
                <p className="mt-2 text-sm text-night-text">{copy.estimateNote}</p>
              </div>
            )}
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
            <div className="grid gap-1.5">
              <label htmlFor="details" className="font-semibold">
                {copy.detailsLabel} <span className="font-normal text-muted">{copy.detailsOptional}</span>
              </label>
              <textarea id="details" name="details" rows={3} placeholder={copy.detailsPlaceholder} className={field} />
            </div>
            {error && (
              <p id="form-error" role="alert" className="font-medium text-[#b42318]">
                {error}
              </p>
            )}
          </div>
        )}
      </fieldset>

      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t-2 border-ink/10 pt-6">
        {step > 0 && (
          <button
            type="button"
            onClick={() => go(step - 1)}
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-6 py-3 font-semibold transition-colors duration-150 hover:bg-ink hover:text-white"
          >
            <ArrowLeft aria-hidden className="size-4" />
            {copy.back}
          </button>
        )}
        {step < STEPS - 1 ? (
          <button
            type="submit"
            disabled={!canNext}
            className="ml-auto inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white transition-colors duration-150 hover:bg-brand-deep disabled:cursor-not-allowed disabled:bg-ink/20 disabled:text-ink/50"
          >
            {copy.next}
            <ArrowRight aria-hidden className="size-4" />
          </button>
        ) : (
          <button
            type="submit"
            className="ml-auto inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white transition-colors duration-150 hover:bg-brand-deep"
          >
            <MessageCircle aria-hidden className="size-5" />
            {copy.submit}
          </button>
        )}
      </div>
      {step === STEPS - 1 && <p className="mt-3 text-right text-sm text-muted">{copy.submitNote}</p>}
    </form>
  );
}
