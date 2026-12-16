"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { fill, type Content, type ProjectType } from "@/content/site";
import { useMoney } from "./CurrencyProvider";
import { Mosaic } from "./Mosaic";
import { WhatsAppLink } from "./Money";
import { PICK_EVENT } from "./EstimateQuiz";

const PARAM = "project";
const CHANGE_EVENT = "projectchange";
const bulletColors = ["#9e3635", "#d98a7e", "#e39b1b", "#b4523c", "#ffcc00"];

// The selected project lives in the URL (?project=school-system) so a
// visitor can share the exact project they picked.
function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function getSnapshot() {
  return new URLSearchParams(window.location.search).get(PARAM);
}

function getServerSnapshot() {
  return null;
}

function select(id: string) {
  const url = new URL(window.location.href);
  url.searchParams.set(PARAM, id);
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function HeroBuilder({
  children,
  projectTypes,
  copy,
  siteName,
  whatsapp,
}: {
  children: ReactNode;
  projectTypes: ProjectType[];
  copy: Content["home"]["hero"];
  siteName: string;
  whatsapp: string;
}) {
  const selectedId = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { price } = useMoney();
  const project = projectTypes.find((p) => p.id === selectedId) ?? projectTypes[0];
  if (!project) return <div>{children}</div>;

  const fromPrice = price(project.fromPrice, project.localPrices);
  const message = `Hi ${siteName}, I'd like a quote for a ${project.label.toLowerCase()}. I saw it starts from ${fromPrice} and takes about ${project.timeline}.`;

  return (
    <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-6 lg:pt-4">
        {children}

        <div className="mt-10">
          <p id="picker-label" className="text-lg font-semibold">
            {copy.pickerLabel}
          </p>
          <div role="radiogroup" aria-labelledby="picker-label" className="mt-4 flex flex-wrap gap-2">
            {projectTypes.map((p) => {
              const active = p.id === project.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => select(p.id)}
                  className={`rounded-full border-2 px-4 py-2 text-[0.95rem] font-semibold transition-colors duration-150 ${
                    active
                      ? "border-ink bg-ink text-white"
                      : "border-ink/15 bg-white text-ink hover:border-ink/50"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#contact"
            onClick={() => window.dispatchEvent(new CustomEvent(PICK_EVENT, { detail: project.id }))}
            className="rounded-full bg-brand px-7 py-3.5 font-semibold text-white transition-colors duration-150 hover:bg-brand-deep"
          >
            {copy.primaryCta}
          </a>
          <a
            href="#prices"
            className="rounded-full border-2 border-ink px-7 py-3 font-semibold transition-colors duration-150 hover:bg-ink hover:text-white"
          >
            {copy.secondaryCta}
          </a>
        </div>
      </div>

      <section
        aria-labelledby="pick-title"
        className="on-dark rounded-[28px] bg-ink p-6 text-white sm:p-8 lg:col-span-6"
      >
        <div className="mx-auto max-w-[22rem] sm:max-w-[26rem]">
          <Mosaic id={project.id} label={project.label} />
        </div>

        <div aria-live="polite" className="mt-7">
          <h2 id="pick-title" className="text-2xl font-bold tracking-tight sm:text-3xl">
            {project.label}
          </h2>
          <ul className="mt-4 grid gap-2.5 text-[0.98rem] leading-snug text-night-text">
            {project.scope.map((item, i) => (
              <li key={item} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-1.5 size-2.5 shrink-0 rounded-full"
                  style={{ background: bulletColors[i % bulletColors.length] }}
                />
                {item}
              </li>
            ))}
          </ul>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
            <div>
              <dt className="text-sm text-night-text">{copy.timelineLabel}</dt>
              <dd className="mt-1 text-lg font-semibold">{project.timeline}</dd>
            </div>
            <div>
              <dt className="text-sm text-night-text">{copy.priceLabel}</dt>
              <dd className="headline mt-1 text-[1.6rem] whitespace-nowrap text-gold">{fromPrice}</dd>
            </div>
          </dl>

          <WhatsAppLink
            number={whatsapp}
            message={message}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3.5 font-semibold text-ink transition-colors duration-150 hover:bg-white"
          >
            <MessageCircle aria-hidden className="size-5" />
            {copy.askCta}
          </WhatsAppLink>
          <Link
            href={`/services/${project.id}`}
            className="mt-4 inline-flex items-center gap-1.5 font-semibold text-white hover:underline"
          >
            {fill(copy.includesLink, project.label.toLowerCase())}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
