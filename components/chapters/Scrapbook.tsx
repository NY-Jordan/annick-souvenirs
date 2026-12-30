"use client";

import { motion } from "motion/react";
import type { Chapitre } from "@/data/story";
import { useMedias } from "../Contexte";
import { Gribouillis } from "../memories/Gribouillis";
import { Polaroid } from "../memories/Polaroid";
import { Prose } from "../memories/Prose";

/** Page d'album : la carte scotchée, le Polaroid qui dépasse, deux gribouillis. */
export function Scrapbook({ chapitre }: { chapitre: Chapitre }) {
  const { photos, brouillon } = useMedias();
  const avecPhoto = !!chapitre.photo && (brouillon || !!photos[chapitre.photo]);

  return (
    <div className={`relative mx-auto ${avecPhoto ? "max-w-5xl lg:grid lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-center" : "max-w-2xl"}`}>
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: 1.5 }}
        whileInView={{ opacity: 1, y: 0, rotate: -0.8 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="ombre-papier relative bg-papier px-6 pt-11 pb-14 sm:px-14 sm:pt-16 sm:pb-20"
      >
        <span className="scotch -top-3 -left-4 -rotate-32" aria-hidden />
        <span className="scotch -top-3 -right-4 rotate-32" aria-hidden />
        <Prose texte={chapitre.texte} />
        <Gribouillis dessin="fleur" className="absolute right-5 bottom-3 size-16 rotate-12 text-rouge sm:size-20" />
      </motion.div>
      {avecPhoto && chapitre.photo && (
        <div className="relative -mt-5 px-4 lg:mt-0 lg:-ml-10 lg:px-0">
          <Polaroid id={chapitre.photo} angle={4} />
          <Gribouillis dessin="etoile" className="absolute -bottom-10 left-2 size-12 -rotate-12 text-rouge lg:-bottom-16 lg:left-10" />
        </div>
      )}
    </div>
  );
}
