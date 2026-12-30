"use client";

import { ChevronDown, ChevronUp, Music, Pause } from "lucide-react";
import { useEffect, useState } from "react";
import { allerA } from "@/lib/defilement";
import { session } from "@/lib/session";
import type { Musique } from "./media/useMusique";

export type Etape = { id: string; titre: string };

const rond = "grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-rose disabled:opacity-30 disabled:hover:bg-transparent";
const sansEmoji = (t: string) => t.replace(/[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F]/gu, "").trim();

export function Navigation({ etapes, musique }: { etapes: Etape[]; musique: Musique }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // L'étape active est celle qui traverse le milieu de l'écran.
    const obs = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) {
          if (!e.isIntersecting) continue;
          setIndex(etapes.findIndex((x) => x.id === e.target.id));
          session.ecrire("etape", e.target.id);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const { id } of etapes) {
      const section = document.getElementById(id);
      if (section) obs.observe(section);
    }
    return () => obs.disconnect();
  }, [etapes]);

  return (
    <nav
      aria-label="Chapitres"
      className="ombre-papier fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 mx-auto flex w-[calc(100%-1.5rem)] max-w-sm items-center gap-1 rounded-full bg-papier p-1.5 text-bordeaux lg:right-6 lg:left-auto lg:mx-0"
    >
      <button type="button" className={rond} aria-label="Chapitre précédent" disabled={index === 0} onClick={() => allerA(etapes[index - 1].id)}>
        <ChevronUp aria-hidden />
      </button>
      <div className="min-w-0 flex-1 px-1 text-center">
        <p className="truncate text-base leading-tight">
          <span className="sr-only">{`Étape ${index + 1} sur ${etapes.length} : `}</span>
          {sansEmoji(etapes[index].titre)}
        </p>
        <span className="mt-1.5 block h-0.5 bg-poudre" aria-hidden>
          <span className="block h-full origin-left bg-rouge transition-transform duration-700" style={{ transform: `scaleX(${(index + 1) / etapes.length})` }} />
        </span>
      </div>
      <button type="button" className={rond} aria-label="Chapitre suivant" disabled={index === etapes.length - 1} onClick={() => allerA(etapes[index + 1].id)}>
        <ChevronDown aria-hidden />
      </button>
      {musique.disponible && (
        <button
          type="button"
          onClick={musique.active ? musique.pause : musique.jouer}
          aria-label={musique.erreur ? "La musique n’a pas pu se lancer, réessayer" : musique.active ? "Mettre la musique en pause" : "Jouer la musique"}
          className="grid size-11 shrink-0 place-items-center rounded-full bg-bordeaux text-papier transition-colors hover:bg-rouge"
        >
          {musique.active ? <Pause className="size-5" fill="currentColor" aria-hidden /> : <Music className="size-5" aria-hidden />}
        </button>
      )}
    </nav>
  );
}
