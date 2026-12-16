// The small label above a section heading: a bead and a few words.
export function Eyebrow({
  children,
  color = "#9e3635",
  className = "",
}: {
  children: string;
  color?: string;
  className?: string;
}) {
  if (!children) return null;
  return (
    <p className={`mb-4 flex items-center gap-2.5 text-sm font-semibold tracking-[0.08em] uppercase ${className}`}>
      <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ background: color }} />
      {children}
    </p>
  );
}
