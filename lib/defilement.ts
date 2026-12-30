/** Va à une étape de l'histoire et y place aussi le focus clavier. */
export function allerA(id: string) {
  const section = document.getElementById(id);
  if (!section) return;
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  section.scrollIntoView({ behavior: reduit ? "instant" : "smooth" });
  section.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
}
