"use client";

import { motion } from "motion/react";

/** Le fermoir du journal. L'anse se soulève et pivote quand le code est bon. */
export function Cadenas({ ouvert }: { ouvert: boolean }) {
  return (
    <svg viewBox="0 0 160 190" className="w-32 overflow-visible sm:w-36" aria-hidden>
      <defs>
        <linearGradient id="laiton" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbe6d6" />
          <stop offset="0.55" stopColor="#e3b5b0" />
          <stop offset="1" stopColor="#bd7f7e" />
        </linearGradient>
      </defs>
      <motion.g
        initial={false}
        animate={ouvert ? { y: -20, rotate: 24 } : { y: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 190, damping: 11 }}
        style={{ transformBox: "view-box", transformOrigin: "118px 84px" }}
      >
        <path d="M42 96 V58 a38 38 0 0 1 76 0 V96" fill="none" stroke="#a96a6c" strokeWidth="17" />
        <path d="M40 96 V58 a40 40 0 0 1 78 -8" fill="none" stroke="#f6d8cd" strokeWidth="5" strokeLinecap="round" />
      </motion.g>
      <path d="M80 186 C28 154 6 126 14 98 C22 74 58 72 80 94 C102 72 138 74 146 98 C154 126 132 154 80 186Z" fill="url(#laiton)" />
      <path d="M80 174 C36 146 18 122 24 102 C30 84 58 84 80 106" fill="none" stroke="#fff4ea" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
      <motion.g
        initial={false}
        animate={{ rotate: ouvert ? 90 : 0 }}
        transition={{ duration: 0.35 }}
      >
        <circle cx="80" cy="120" r="9" fill="#3b0a17" />
        <path d="M76 122 L73 145 H87 L84 122Z" fill="#3b0a17" />
      </motion.g>
    </svg>
  );
}
