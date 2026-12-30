"use client";

import type { ComponentType } from "react";
import type { Ambiance, Chapitre as Donnees, MiseEnPage } from "@/data/story";
import { typo } from "@/lib/texte";
import { Fil } from "../memories/Fil";
import { BordDechire } from "../memories/BordDechire";
import { Scrapbook } from "./Scrapbook";
import { AvecVideo } from "./AvecVideo";
import { Papiers } from "./Papiers";
import { Cadeau } from "./Cadeau";
import { Lettre } from "./Lettre";
import { Oui, Silence } from "./Centre";

const MISES_EN_PAGE: Record<MiseEnPage, ComponentType<{ chapitre: Donnees }>> = {
  scrapbook: Scrapbook,
  video: AvecVideo,
  papiers: Papiers,
  cadeau: Cadeau,
  lettre: Lettre,
  silence: Silence,
  oui: Oui,
};

const FONDS: Record<Ambiance, string> = {
  ivoire: "fond-ivoire",
  rose: "fond-rose",
  nuit: "fond-nuit",
  froid: "fond-froid",
};

export function Chapitre({ chapitre }: { chapitre: Donnees }) {
  const { id, date, titre, ambiance, dessin, miseEnPage } = chapitre;
  const Corps = MISES_EN_PAGE[miseEnPage];

  return (
    <section id={id} aria-labelledby={`titre-${id}`} className={`${FONDS[ambiance]} relative pt-14 pb-32 sm:pt-20 sm:pb-40`}>
      <BordDechire />
      <Fil dessin={dessin} />
      <header className="mx-auto max-w-4xl px-5 pt-8 pb-10 text-center sm:pb-14">
        {date && <p className="pb-2 font-main text-[1.9rem] leading-tight text-(--trait) sm:text-4xl">{date}</p>}
        <h2 id={`titre-${id}`} tabIndex={-1} className="text-[2.35rem] text-(--titre) sm:text-6xl">{typo(titre)}</h2>
      </header>
      <div className="mx-auto max-w-6xl px-5 sm:px-8"><Corps chapitre={chapitre} /></div>
    </section>
  );
}
