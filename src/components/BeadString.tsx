const palette = ["#9e3635", "#e39b1b", "#ffcc00", "#b4523c", "#d98a7e", "#141414"];

// A strand of beads used to divide major parts of the page.
export function BeadString({ count = 48, className = "" }: { count?: number; className?: string }) {
  return (
    <div aria-hidden className={`flex items-center gap-[6px] overflow-hidden ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="size-2.5 shrink-0 rounded-full"
          style={{ background: palette[Math.floor(i / 2) % palette.length] }}
        />
      ))}
    </div>
  );
}
