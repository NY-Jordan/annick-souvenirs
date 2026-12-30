/** Bord de papier déchiré : la page suivante recouvre la précédente. */
const bord = (() => {
  let d = "M0 24";
  for (let x = 0; x <= 1200; x += 12) {
    const y = 11 + 5 * Math.sin(x * 0.021) + 4 * Math.sin(x * 0.173 + 1) + 3 * Math.sin(x * 0.61);
    d += ` L${x} ${y.toFixed(1)}`;
  }
  return d + " L1200 24Z";
})();

export function BordDechire() {
  return (
    <svg viewBox="0 0 1200 24" preserveAspectRatio="xMidYMax slice" className="absolute bottom-[calc(100%-1px)] left-0 h-6 w-full" aria-hidden>
      <path d={bord} fill="var(--fond)" />
    </svg>
  );
}
