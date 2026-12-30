"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Chapitre } from "@/data/story";
import { Polaroid } from "../memories/Polaroid";
import { Prose } from "../memories/Prose";

/** Un petit cadeau à ouvrir : le texte est à l'intérieur. */
export function Cadeau({ chapitre }: { chapitre: Chapitre }) {
  const [ouvert, setOuvert] = useState(false);

  return (
    <div className="flex flex-col items-center">
      <motion.button
        type="button"
        aria-expanded={ouvert}
        aria-controls="dans-le-cadeau"
        onClick={() => setOuvert(true)}
        disabled={ouvert}
        whileTap={{ scale: 0.97 }}
        className="group flex flex-col items-center rounded-3xl px-6 pt-10 pb-2 text-bordeaux disabled:cursor-default"
      >
        <svg viewBox="0 0 240 220" className="w-60 overflow-visible sm:w-72" aria-hidden>
          <path d="M34 92 H206 L198 212 H42Z" fill="#b81f33" />
          <path d="M150 92 H206 L198 212 H150Z" fill="#971427" />
          <path d="M104 92 H136 V212 H104Z" fill="#fbf5ea" />
          <motion.g
            initial={false}
            animate={ouvert ? { y: -46, x: 34, rotate: 16 } : { y: 0, x: 0, rotate: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 11 }}
            style={{ transformBox: "fill-box", transformOrigin: "right bottom" }}
          >
            <path d="M24 60 H216 V96 H24Z" fill="#6d1226" />
            <path d="M104 60 H136 V96 H104Z" fill="#fffcf5" />
            <path d="M120 60 C92 6 40 8 52 40 C58 56 96 60 120 60 C144 60 182 56 188 40 C200 8 148 6 120 60Z" fill="#fffcf5" stroke="#6d1226" strokeWidth="3" strokeLinejoin="round" />
            <path d="M112 54 C98 34 72 28 70 38 M128 54 C142 34 168 28 170 38" fill="none" stroke="#e3b5b0" strokeWidth="4" strokeLinecap="round" />
            <circle cx="120" cy="58" r="10" fill="#f3d9d4" stroke="#6d1226" strokeWidth="3" />
          </motion.g>
        </svg>
        {!ouvert && <span className="bouton mt-7 group-hover:bg-bordeaux">Ouvrir le cadeau</span>}
      </motion.button>

      <div id="dans-le-cadeau" className="w-full">
        <AnimatePresence>
          {ouvert && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
              className="-mx-5 overflow-hidden px-5 pb-10"
            >
              <div className="ombre-papier mx-auto mt-3 max-w-2xl bg-papier px-6 py-10 sm:px-14 sm:py-14">
                <Prose texte={chapitre.texte} />
              </div>
              {chapitre.photo && <div className="pt-10"><Polaroid id={chapitre.photo} angle={-3} /></div>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
