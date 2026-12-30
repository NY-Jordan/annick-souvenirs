"use client";

import { motion } from "motion/react";
import type { Chapitre } from "@/data/story";
import { typo } from "@/lib/texte";

const POSES = [
  { x: -60, rotate: -2.2, place: "sm:mr-auto" },
  { x: 60, rotate: 1.8, place: "sm:ml-auto" },
  { x: 0, rotate: 0, place: "mx-auto" },
  { x: -60, rotate: 1.4, place: "sm:mr-auto" },
  { x: 60, rotate: -1.6, place: "sm:ml-auto" },
];

/** Des bouts de papier éloignés qui se rapprochent pendant la lecture. */
export function Papiers({ chapitre }: { chapitre: Chapitre }) {
  return (
    <div className="mx-auto max-w-3xl space-y-8 overflow-x-clip py-3 sm:space-y-5">
      {chapitre.texte.map((p, i) => {
        const { x, rotate, place } = POSES[i % POSES.length];
        const phare = typeof p !== "string";
        return (
          <motion.p
            key={i}
            initial={{ opacity: 0, x, rotate: rotate * 4 }}
            whileInView={{ opacity: 1, x: 0, rotate: phare ? 0 : rotate }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
            className={
              phare
                ? "mx-auto max-w-xl py-10 text-center font-titre text-[2rem] leading-[1.18] text-rose sm:text-5xl"
                : `ombre-papier max-w-md bg-rose px-6 py-6 text-encre ${place}`
            }
          >
            {typo(phare ? p.texte : p)}
          </motion.p>
        );
      })}
    </div>
  );
}
