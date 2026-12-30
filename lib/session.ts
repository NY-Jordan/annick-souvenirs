/** sessionStorage qui ne plante jamais (navigation privée, stockage bloqué…). */
export const session = {
  lire(cle: string): string | null {
    try { return sessionStorage.getItem(cle); } catch { return null; }
  },
  ecrire(cle: string, valeur: string) {
    try { sessionStorage.setItem(cle, valeur); } catch { /* tant pis, on ne reprendra pas */ }
  },
};
