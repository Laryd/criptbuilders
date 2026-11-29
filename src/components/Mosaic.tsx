import { beadColors, mosaics } from "./beads";

// A 12 x 12 bead picture. Beads carry a diagonal transition delay so a
// change of picture rebuilds bead by bead (see .bead in globals.css).
export function Mosaic({ id, label, className = "" }: { id: string; label: string; className?: string }) {
  const rows = mosaics[id] ?? mosaics["business-website"];
  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label={`Bead picture of a ${label.toLowerCase()}`}
      className={`block h-auto w-full ${className}`}
    >
      {rows.flatMap((row, y) =>
        row.split("").map((cell, x) => (
          <circle
            key={`${x}-${y}`}
            className="bead"
            cx={x * 10 + 5}
            cy={y * 10 + 5}
            r={cell === "." ? 1.6 : 4.2}
            fill={beadColors[cell] ?? beadColors["."]}
            style={{ transitionDelay: `${(x + y) * 22}ms` }}
          />
        )),
      )}
    </svg>
  );
}
