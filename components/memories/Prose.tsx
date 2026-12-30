"use client";

import { motion } from "motion/react";
import type { Paragraphe } from "@/data/story";
import { typo } from "@/lib/texte";

const STYLES = {
  normal: "",
  grand: "font-titre text-[1.75rem] leading-[1.18] text-(--titre) sm:text-4xl",
  cri: "-rotate-1 font-titre text-[1.6rem] leading-[1.2] tracking-[0.02em] text-rouge sm:text-4xl",
  main: "font-main text-[1.75rem] leading-[1.3] text-(--titre) sm:text-[2rem]",
};

/** Paragraphes qui apparaissent un à un pendant la lecture. */
export function Prose({ texte, className = "space-y-5" }: { texte: Paragraphe[]; className?: string }) {
  return (
    <div className={className}>
      {texte.map((p, i) => {
        const { texte: contenu, style } = typeof p === "string" ? { texte: p, style: "normal" as const } : p;
        return (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={STYLES[style]}
          >
            {typo(contenu)}
          </motion.p>
        );
      })}
    </div>
  );
}
