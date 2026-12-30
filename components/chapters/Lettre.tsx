"use client";

import { motion } from "motion/react";
import type { Chapitre } from "@/data/story";
import { Polaroid } from "../memories/Polaroid";
import { Prose } from "../memories/Prose";

export function Lettre({ chapitre }: { chapitre: Chapitre }) {
  return (
    <div className="mx-auto max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="papier-ligne ombre-papier px-6 py-[2.1rem] sm:px-14 sm:py-[4.2rem] [&_p]:leading-[2.1rem]!"
      >
        <Prose texte={chapitre.texte} className="space-y-[2.1rem]" />
      </motion.div>
      {chapitre.photo && <div className="pt-12"><Polaroid id={chapitre.photo} angle={-2.5} /></div>}
    </div>
  );
}
