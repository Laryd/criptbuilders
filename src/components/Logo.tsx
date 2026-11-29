const marks = ["#d7262e", "#f2842b", "#f5c400", "#1f4fb8", "#14915a", "#d7262e"];

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg aria-hidden width="26" height="26" viewBox="0 0 26 26">
        {[0, 1, 2].flatMap((y) =>
          [0, 1, 2].map((x) => (
            <circle
              key={`${x}-${y}`}
              cx={x * 9 + 4}
              cy={y * 9 + 4}
              r={3.6}
              fill={(x + y) % 2 === 0 ? marks[x + y] : inverted ? "#ffffff" : "#141414"}
            />
          )),
        )}
      </svg>
      <span
        className={`font-[family-name:var(--font-bricolage)] text-xl font-bold tracking-tight ${
          inverted ? "text-white" : "text-ink"
        }`}
      >
        CriptBuilders
      </span>
    </span>
  );
}
