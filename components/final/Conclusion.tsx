"use client";

import { motion } from "motion/react";
import { conclusion } from "@/data/story";
import { typo } from "@/lib/texte";
import { BordDechire } from "../memories/BordDechire";
import { Gribouillis } from "../memories/Gribouillis";
import { Prose } from "../memories/Prose";
import { PileDeSouvenirs } from "./PileDeSouvenirs";

export function Conclusion() {
  return (
    <section id={conclusion.id} aria-labelledby="titre-conclusion" className="fond-nuit relative">
      <BordDechire />
      <header className="px-5 pt-28 pb-16 text-center sm:pt-40">
        <h2 id="titre-conclusion" tabIndex={-1} className="mx-auto max-w-4xl text-[2.9rem] text-rose sm:text-7xl">
          {typo(conclusion.titre)}
        </h2>
      </header>
      <PileDeSouvenirs />
      <div className="mx-auto max-w-2xl px-6 pt-20 pb-48 text-center">
        <Prose texte={conclusion.texte} className="space-y-12 text-[1.3rem]" />
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="pt-28"
        >
          <p className="font-main text-[min(14vw,6rem)] leading-tight whitespace-nowrap text-rose">{typo(conclusion.signature)}</p>
          <Gribouillis dessin="gribouillis" className="mx-auto -mt-2 size-24 text-(--trait)" />
        </motion.div>
      </div>
    </section>
  );
}
