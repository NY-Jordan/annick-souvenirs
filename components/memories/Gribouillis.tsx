const DESSINS = {
  etoile: ["M50 12 C54 30 58 38 62 40 C72 42 82 42 90 43 C78 52 70 58 68 62 C70 74 74 84 76 90 C64 82 54 75 50 74 C42 78 32 86 24 91 C27 78 31 68 31 62 C24 54 16 48 10 43 C22 42 34 42 39 39 C43 32 47 22 51 11"],
  fleur: [
    "M50 42 C40 22 60 14 58 38 C76 22 88 38 66 48 C90 52 82 72 62 60 C66 82 44 84 48 62 C30 76 18 58 38 52 C16 44 28 26 48 42",
    "M50 46 C57 43 61 53 53 56 C45 57 43 48 51 45",
    "M52 78 C54 86 53 92 49 99 M53 90 C60 82 68 82 72 86 C66 92 58 93 53 90",
  ],
  coeur: ["M50 86 C20 64 6 44 16 28 C26 14 44 20 50 38 C54 18 76 12 85 28 C93 46 74 68 48 87"],
  gribouillis: ["M6 56 C18 20 30 24 24 54 C20 78 34 70 42 44 C50 20 58 34 50 58 C44 78 60 72 68 48 C76 28 84 40 78 58 C74 72 86 70 95 54"],
};

/** Petits dessins au stylo, posés avec parcimonie. */
export function Gribouillis({ dessin, className = "" }: { dessin: keyof typeof DESSINS; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {DESSINS[dessin].map((d) => <path key={d} d={d} />)}
    </svg>
  );
}
