import { beadCycle } from "@/lib/ui";

// The tools we build with, scrolling in a loop. The list is drawn twice so
// the loop has no seam; the copy is hidden from screen readers. With reduced
// motion it stops and wraps instead.
export function TechMarquee({ label, items }: { label: string; items: string[] }) {
  if (items.length === 0) return null;

  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="marquee-row flex shrink-0 items-center gap-3 pr-3">
      {items.map((t, i) => (
        <li
          key={t}
          className="flex items-center gap-2.5 rounded-full border-2 border-ink/10 bg-white px-4 py-2 font-semibold whitespace-nowrap"
        >
          <span aria-hidden className="size-2.5 rounded-full" style={{ background: beadCycle[i % beadCycle.length] }} />
          {t}
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label={label} className="marquee group relative overflow-hidden py-2">
      <div className="marquee-track flex w-max group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
      <span aria-hidden className="marquee-fade pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-paper" />
      <span aria-hidden className="marquee-fade pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-paper" />
    </section>
  );
}
