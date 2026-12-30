"use client";

import { motion } from "motion/react";
import type { Paragraphe } from "@/data/story";
import { Prose } from "../memories/Prose";

/** Une feuille qui se déplie sous la vidéo, puis se lit ligne après ligne. */
export function DeuxiemeLettre({ texte }: { texte: Paragraphe[] }) {
  return (
    <div className="mx-auto mt-24 max-w-2xl" style={{ perspective: "1200px" }}>
      <motion.div
        initial={{ opacity: 0, rotateX: -55 }}
        whileInView={{ opacity: 1, rotateX: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 1.3, ease: [0.2, 0.7, 0.2, 1] }}
        style={{ transformOrigin: "top center" }}
        className="papier-ligne ombre-papier px-6 py-[2.1rem] sm:px-14 sm:py-[4.2rem] [&_p]:leading-[2.1rem]!"
      >
        <Prose texte={texte} className="space-y-[2.1rem]" />
      </motion.div>
    </div>
  );
}
