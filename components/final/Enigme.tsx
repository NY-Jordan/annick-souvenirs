"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { chapitres, enigme } from "@/data/story";
import { allerA } from "@/lib/defilement";
import { lettresSeules, typo } from "@/lib/texte";
import { BordDechire } from "../memories/BordDechire";
import { Prose } from "../memories/Prose";
import { Petales } from "./Petales";

const LONGUEUR = enigme.lettres.length;

/** Écran presque vide : Annick recopie les 13 initiales de sa carte. */
export function Enigme() {
  const [saisie, setSaisie] = useState("");
  const [actif, setActif] = useState(false);
  const trouve = saisie === enigme.lettres;
  const faux = saisie.length === LONGUEUR && !trouve;
  const resultat = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (trouve) resultat.current?.focus({ preventScroll: true });
  }, [trouve]);

  /** Garde ce qui est juste et ajoute la lettre suivante. */
  function aider() {
    let bon = 0;
    while (bon < saisie.length && saisie[bon] === enigme.lettres[bon]) bon++;
    setSaisie(enigme.lettres.slice(0, bon + 1));
  }

  return (
    <section id={enigme.id} aria-labelledby="titre-enigme" className="fond-ivoire relative flex min-h-svh flex-col items-center justify-center overflow-x-clip px-4 pt-24 pb-36 text-center">
      <BordDechire />
      <h2 id="titre-enigme" tabIndex={-1} className="sr-only">{enigme.titre}</h2>

      {!trouve ? (
        <div className="w-full max-w-xl">
          <Prose texte={enigme.texte} className="space-y-8 px-2" />
          <p className="pt-14 pb-8 font-titre text-[1.9rem] leading-[1.15] text-bordeaux sm:text-4xl">{typo(enigme.question)}</p>
          <div className="relative">
            <input
              value={saisie}
              onChange={(e) => setSaisie(lettresSeules(e.target.value).slice(0, LONGUEUR))}
              onFocus={() => setActif(true)}
              onBlur={() => setActif(false)}
              aria-label={enigme.libelleChamp}
              aria-describedby="retour-enigme"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="characters"
              spellCheck={false}
              className="absolute inset-0 z-10 size-full cursor-text text-base opacity-0"
            />
            <div className={`flex justify-center gap-1 rounded-lg p-1 sm:gap-2 ${actif ? "outline-2 outline-offset-4 outline-poudre" : ""}`} aria-hidden>
              {Array.from({ length: LONGUEUR }, (_, i) => (
                <span
                  key={i}
                  className={`grid h-12 max-w-10 min-w-0 flex-1 place-items-center border-b-[3px] font-titre text-2xl text-bordeaux transition-colors sm:h-14 sm:text-3xl ${
                    actif && i === Math.min(saisie.length, LONGUEUR - 1) ? "border-rouge" : saisie[i] ? "border-bordeaux" : "border-poudre"
                  }`}
                >
                  {saisie[i] && <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>{saisie[i]}</motion.span>}
                </span>
              ))}
            </div>
          </div>
          <p id="retour-enigme" role="status" className="min-h-16 pt-4 text-lg text-rouge">{faux ? typo(enigme.erreur) : ""}</p>
          <button type="button" className="bouton-discret text-bordeaux" onClick={aider}>{enigme.aide}</button>
        </div>
      ) : (
        <>
          <Petales />
          <h3 ref={resultat} tabIndex={-1} aria-label={enigme.revelation.join(" ")} className="text-bordeaux outline-none">
            {enigme.revelation.map((ligne, l) => (
              <span key={ligne} aria-hidden className={`block whitespace-nowrap ${l === 0 ? "text-[clamp(3.6rem,17vw,9rem)]" : "text-[clamp(4.2rem,20vw,11rem)] text-rouge"}`}>
                {[...typo(ligne)].map((c, i) => (
                  <motion.span
                    key={i}
                    className="inline-block whitespace-pre"
                    initial={{ opacity: 0, y: 70, rotate: i % 2 ? 25 : -25 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ delay: 0.3 + l * 1 + i * 0.09, type: "spring", stiffness: 110, damping: 12 }}
                  >
                    {c}
                  </motion.span>
                ))}
              </span>
            ))}
          </h3>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.4, duration: 1 }} className="pt-16">
            <button type="button" className="bouton-discret text-bordeaux" onClick={() => allerA(chapitres[0].id)}>{enigme.relire}</button>
          </motion.div>
        </>
      )}
    </section>
  );
}
