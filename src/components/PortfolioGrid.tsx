"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioItem } from "@/content/site";

const colors = ["#d7262e", "#1f4fb8", "#14915a", "#f2842b"];

export function PortfolioGrid({ items, allLabel, viewLabel }: { items: PortfolioItem[]; allLabel: string; viewLabel: string }) {
  const categories = [...new Set(items.map((i) => i.category.trim()).filter(Boolean))];
  const [active, setActive] = useState<string | null>(null);
  const shown = active ? items.filter((i) => i.category.trim() === active) : items;
  const colorOf = (category: string) => colors[Math.max(0, categories.indexOf(category.trim())) % colors.length];

  return (
    <>
      {categories.length > 1 && (
        <div role="group" aria-label="Filter samples" className="mt-10 flex flex-wrap gap-2">
          {[null, ...categories].map((c) => (
            <button
              key={c ?? "all"}
              type="button"
              aria-pressed={active === c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 font-semibold transition-colors duration-150 ${
                active === c ? "bg-ink text-white" : "bg-mist hover:bg-ink/10"
              }`}
            >
              {c ?? allLabel}
            </button>
          ))}
        </div>
      )}

      <ul className={`${categories.length > 1 ? "mt-6" : "mt-12"} grid gap-5 sm:grid-cols-2 lg:grid-cols-3`}>
        {shown.map((item, i) => (
          <li key={`${item.title}-${i}`} className="group relative flex flex-col rounded-[24px] bg-mist p-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-ink">
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element -- uploaded in the admin or an outside address
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div aria-hidden className="headline grid h-full place-items-center text-6xl text-bead-yellow">
                  {item.title.charAt(0)}
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col px-4 pt-5 pb-4">
              {item.category && (
                <p className="font-semibold" style={{ color: colorOf(item.category) }}>
                  {item.category}
                </p>
              )}
              <h3 className="mt-2 text-2xl font-bold tracking-tight">
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:rounded-[24px]">
                    {item.title}
                  </a>
                ) : (
                  item.title
                )}
              </h3>
              {item.description && <p className="mt-3 leading-relaxed text-muted">{item.description}</p>}
              {item.link && (
                <p className="mt-auto inline-flex items-center gap-1.5 pt-6 font-semibold">
                  {viewLabel}
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
