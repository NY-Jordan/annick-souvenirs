import type { CSSProperties } from "react";

const COULEURS = ["#b81f33", "#e3b5b0", "#6d1226", "#d9828a"];

/** Une seule pluie de pétales, puis plus rien. */
export function Petales() {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden>
      {Array.from({ length: 26 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 24"
          className="petale absolute top-0"
          style={{
            left: `${(i * 37 + 5) % 100}%`,
            width: 14 + ((i * 7) % 13),
            "--derive": `${((i * 53) % 120) - 60}px`,
            "--tour": `${240 + ((i * 71) % 300)}deg`,
            "--duree": `${5 + ((i * 13) % 30) / 10}s`,
            "--delai": `${((i * 29) % 34) / 10}s`,
          } as CSSProperties}
        >
          <path d="M10 1 C19 7 19 18 10 23 C1 18 2 7 10 1Z" fill={COULEURS[i % 4]} />
        </svg>
      ))}
    </div>
  );
}
