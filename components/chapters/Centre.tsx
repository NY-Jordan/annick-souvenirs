import type { Chapitre } from "@/data/story";
import { Prose } from "../memories/Prose";

/** Une semaine sans se parler : beaucoup de vide entre les phrases. */
export function Silence({ chapitre }: { chapitre: Chapitre }) {
  return <Prose texte={chapitre.texte} className="mx-auto max-w-md space-y-[22svh] py-[10svh] text-center" />;
}

/** Le petit oui : une page claire et dégagée. */
export function Oui({ chapitre }: { chapitre: Chapitre }) {
  return <Prose texte={chapitre.texte} className="mx-auto max-w-xl space-y-8 text-center" />;
}
