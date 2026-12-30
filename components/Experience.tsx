"use client";

import { AnimatePresence, MotionConfig } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Medias } from "@/lib/medias";
import { chapitres, conclusion, enigme } from "@/data/story";
import { MediasContext } from "./Contexte";
import { Verrou } from "./intro/Verrou";
import { Chapitre } from "./chapters/Chapitre";
import { Conclusion } from "./final/Conclusion";
import { Enigme } from "./final/Enigme";
import { Navigation, type Etape } from "./Navigation";
import { useMusique } from "./media/useMusique";
import { session } from "@/lib/session";

const etapes: Etape[] = [
  ...chapitres.map(({ id, titre, court }) => ({ id, titre: court ?? titre })),
  conclusion,
  enigme,
];
const sansAbonnement = () => () => {};

export function Experience({ medias }: { medias: Medias }) {
  // Si le téléphone recharge la page, Annick reprend là où elle en était.
  const dejaOuvert = useSyncExternalStore(sansAbonnement, () => session.lire("ouvert") === "1", () => false);
  const [commence, setCommence] = useState(false);
  const enHistoire = commence || dejaOuvert;
  const audio = useRef<HTMLAudioElement>(null);
  const musique = useMusique(audio, !!medias.musique);

  useEffect(() => {
    document.documentElement.classList.toggle("verrouille", !enHistoire);
    if (!enHistoire) return;
    const reprise = session.lire("etape");
    if (reprise) document.getElementById(reprise)?.scrollIntoView({ behavior: "instant" });
  }, [enHistoire]);

  function commencer(enMusique: boolean) {
    if (enMusique) musique.jouer();
    window.scrollTo(0, 0);
    session.ecrire("ouvert", "1");
    setCommence(true);
  }

  return (
    <MotionConfig reducedMotion="user">
      <MediasContext value={medias}>
        <AnimatePresence>
          {!enHistoire && <Verrou key="verrou" musiqueDisponible={!!medias.musique} onCommencer={commencer} />}
        </AnimatePresence>
        {enHistoire && (
          <>
            <main>
              {chapitres.map((c) => <Chapitre key={c.id} chapitre={c} />)}
              <Conclusion />
              <Enigme />
            </main>
            <Navigation etapes={etapes} musique={musique} />
          </>
        )}
        {medias.musique && <audio ref={audio} src={medias.musique} loop preload="none" />}
      </MediasContext>
    </MotionConfig>
  );
}
