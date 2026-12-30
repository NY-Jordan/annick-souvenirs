"use client";

import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { accueil, cadenas } from "@/data/story";
import { typo } from "@/lib/texte";
import { Fil } from "../memories/Fil";
import { Cadenas } from "./Cadenas";

type Phase = "ferme" | "deverrouille" | "ouvert";

/** « 05102002 » → « 05-10-2002 » au fil de la frappe */
function formater(valeur: string) {
  const c = valeur.replace(/\D/g, "").slice(0, 8);
  return [c.slice(0, 2), c.slice(2, 4), c.slice(4)].filter(Boolean).join("-");
}

export function Verrou({ musiqueDisponible, onCommencer }: { musiqueDisponible: boolean; onCommencer: (enMusique: boolean) => void }) {
  const [phase, setPhase] = useState<Phase>("ferme");
  const [code, setCode] = useState("");
  const [essais, setEssais] = useState(0);
  const [message, setMessage] = useState("");
  const secousse = useAnimationControls();
  const reduit = useReducedMotion();
  const bienvenue = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (phase !== "deverrouille") return;
    const t = setTimeout(() => setPhase("ouvert"), reduit ? 300 : 950);
    return () => clearTimeout(t);
  }, [phase, reduit]);

  useEffect(() => {
    if (phase === "ouvert") bienvenue.current?.focus({ preventScroll: true });
  }, [phase]);

  function verifier(e: React.FormEvent) {
    e.preventDefault();
    if (phase !== "ferme") return;
    if (code === cadenas.code) {
      (document.activeElement as HTMLElement | null)?.blur(); // referme le clavier
      setMessage("");
      setPhase("deverrouille");
      return;
    }
    if (code.length < cadenas.code.length) {
      setMessage(cadenas.incomplet);
    } else {
      setMessage(cadenas.erreurs[essais % cadenas.erreurs.length]);
      setEssais(essais + 1);
    }
    secousse.start({ x: [0, -10, 9, -7, 5, 0], transition: { duration: 0.45 } });
  }

  const ouvert = phase === "ouvert";

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 1.1, ease: "easeInOut" }}
      className="fixed inset-0 z-40 overflow-hidden bg-ivoire"
      style={{ perspective: "1600px" }}
    >
      {/* La première page, sous la couverture */}
      <div className="absolute inset-0 flex flex-col items-center justify-center overflow-y-auto py-10" inert={!ouvert}>
        <motion.div
          className="flex w-full flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: ouvert ? 1 : 0 }}
          transition={{ delay: ouvert ? 0.6 : 0, duration: 1.2 }}
        >
          <div className="fond-ivoire w-full"><FilAccueil actif={ouvert} /></div>
          <p ref={bienvenue} tabIndex={-1} className="max-w-xl px-6 pt-8 text-center font-titre text-[2rem] leading-[1.18] text-balance text-bordeaux outline-none sm:text-5xl">
            {typo(accueil.message)}
          </p>
          <div className="flex flex-col items-center gap-2 px-6 pt-10">
            {musiqueDisponible && (
              <button type="button" className="bouton" onClick={() => onCommencer(true)}>{accueil.avecMusique}</button>
            )}
            <button type="button" className={musiqueDisponible ? "bouton-discret" : "bouton"} onClick={() => onCommencer(false)}>
              {accueil.sansMusique}
            </button>
          </div>
        </motion.div>
      </div>

      {/* La couverture du journal */}
      <motion.div
        className="absolute inset-0 overflow-y-auto bg-bordeaux text-ivoire"
        inert={ouvert}
        initial={false}
        animate={ouvert ? { rotateY: -105, opacity: [1, 1, 0] } : { rotateY: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.6, 0.02, 0.25, 1], opacity: { duration: 1.5, times: [0, 0.75, 1] } }}
        style={{ transformOrigin: "left center", pointerEvents: ouvert ? "none" : undefined }}
      >
        <div className="relative flex min-h-full flex-col items-center justify-center px-8 py-9 text-center">
          <span className="pointer-events-none absolute inset-3 rounded-xl border-2 border-poudre/45 sm:inset-5" aria-hidden />
          <span className="pointer-events-none absolute inset-4.5 rounded-lg border border-poudre/30 sm:inset-7" aria-hidden />

          <h1 className="text-[2.5rem] text-rose sm:text-6xl">{cadenas.titre}</h1>

          {/* La lanière et son fermoir */}
          <div className="relative my-5 grid w-screen place-items-center sm:my-7">
            {(["left", "right"] as const).map((cote) => (
              <motion.span
                key={cote}
                aria-hidden
                className="absolute top-[62%] h-13 w-1/2 -translate-y-1/2 border-y-2 border-dashed border-poudre/50 bg-nuit"
                style={{ [cote]: 0 }}
                initial={false}
                animate={{ x: phase === "ferme" ? 0 : cote === "left" ? "-100%" : "100%" }}
                transition={{ delay: 0.45, duration: 0.6, ease: "easeIn" }}
              />
            ))}
            <motion.div animate={secousse} className="relative">
              <Cadenas ouvert={phase !== "ferme"} />
            </motion.div>
          </div>

          <div className="max-w-sm space-y-2.5 text-[1.1875rem] leading-snug">
            {cadenas.texte.map((ligne) => <p key={ligne}>{typo(ligne)}</p>)}
          </div>

          <form onSubmit={verifier} noValidate className="mt-6 flex w-full max-w-72 flex-col gap-3">
            <label htmlFor="code" className="sr-only">{cadenas.libelleChamp}</label>
            <input
              id="code"
              value={code}
              onChange={(e) => { setCode(formater(e.target.value)); setMessage(""); }}
              inputMode="numeric"
              autoComplete="off"
              placeholder="JJ-MM-AAAA"
              aria-describedby="retour-code"
              className="h-14 w-full rounded-full border-2 border-poudre bg-ivoire text-center text-2xl tracking-wide text-bordeaux tabular-nums placeholder:text-bordeaux/60 focus-visible:outline-poudre"
            />
            <button type="submit" className="bouton focus-visible:outline-poudre">{typo(cadenas.bouton)}</button>
          </form>
          <p id="retour-code" role="status" className="mt-3 min-h-14 max-w-xs text-lg leading-snug text-rose">{typo(message)}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Le fil rouge apparaît ici pour la première fois. */
function FilAccueil({ actif }: { actif: boolean }) {
  return actif ? <Fil dessin="boucle" immediat /> : <div className="aspect-[400/160] w-full max-w-104" />;
}
