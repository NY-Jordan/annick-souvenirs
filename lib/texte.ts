/** Typographie française : espaces insécables et apostrophes courbes. */
export function typo(texte: string): string {
  return texte
    .replace(/'/g, "’")
    .replace(/ ([!?:;»])/g, "\u00a0$1")
    .replace(/\b(il) y a\b/g, "$1\u00a0y\u00a0a")
    .replace(/« /g, "«\u00a0")
    // un emoji ne doit pas se retrouver seul à la ligne
    .replace(/ (\p{Extended_Pictographic}|\p{Regional_Indicator})/gu, "\u00a0$1");
}

/** « Je t'aime Annick » → « JETAIMEANNICK » */
export function lettresSeules(texte: string): string {
  return texte
    .normalize("NFD")
    .replace(/[^a-zA-Z]/g, "")
    .toUpperCase();
}
