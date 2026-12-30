"use client";

import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import type { Dessin } from "@/data/story";

/**
 * Le fil rouge de l'histoire. Il traverse tout l'écran, prend une forme
 * différente à chaque chapitre, s'emmêle, se rompt, se renoue, et finit en cœur.
 * Repère : 400 × 160, le fil entre et sort à y = 110.
 */
const n = (v: number) => v.toFixed(1);

function ondeVocale() {
  let d = "M0 110 L70 110";
  for (let x = 70; x <= 330; x += 3) {
    const t = (x - 70) / 260;
    const ampleur = Math.sin(Math.PI * t) * (26 + 22 * Math.sin(t * 17));
    d += ` L${x} ${n(110 - 25 * Math.sin(Math.PI * t) + ampleur * Math.sin(t * 62))}`;
  }
  return d + " L400 110";
}

function pelote() {
  let d = "M0 110 C50 110 90 112 122 88";
  for (let i = 0; i <= 150; i++) {
    const t = (i / 150) * Math.PI * 2;
    const x = 200 - 78 * Math.cos(5 * t) * (0.72 + 0.28 * Math.cos(2 * t));
    const y = 86 + 58 * Math.sin(4 * t + 0.03) * (0.8 + 0.2 * Math.sin(3 * t));
    d += ` L${n(x)} ${n(y)}`;
  }
  return d + " C150 130 300 112 400 110";
}

const TRACES: Record<Dessin, string[]> = {
  boucle: ["M0 110 C70 110 120 120 170 96 C230 66 240 22 205 22 C168 22 172 84 216 104 C262 124 330 110 400 110"],
  voix: [ondeVocale()],
  collines: [
    "M0 110 C12 110 20 108 28 104 C44 74 64 72 78 100 C90 54 116 50 132 94 C144 34 174 30 190 88 C204 20 236 22 248 88 C262 46 288 48 298 96 C310 66 332 68 342 102 C352 82 370 88 378 108 L400 110",
  ],
  noeud: [pelote()],
  ruban: [
    "M0 110 C80 112 140 108 196 100 C160 40 84 28 88 70 C92 108 160 104 200 98",
    "M400 110 C320 112 260 108 204 100 C240 40 316 28 312 70 C308 108 240 104 200 98",
    "M198 100 C188 120 172 138 150 150",
    "M202 100 C212 120 228 138 250 150",
  ],
  paralleles: [
    "M0 110 C60 110 90 62 150 58 C190 55 220 60 260 58 C310 56 340 110 400 110",
    "M0 110 C60 110 90 122 150 118 C190 115 220 122 260 119 C310 117 340 110 400 110",
  ],
  tasse: [
    "M0 142 C60 142 110 143 162 142 C140 128 134 98 134 74 C170 68 214 68 250 74 C250 98 244 128 222 142 C280 143 340 142 400 142",
    "M250 82 C284 72 288 118 242 118",
    "M168 56 C156 42 180 34 168 16",
    "M194 54 C182 40 206 32 194 12",
    "M220 56 C208 42 232 34 220 16",
  ],
  rompu: [
    "M0 110 C40 110 70 104 96 110 C112 114 116 126 110 138",
    "M400 110 C360 110 330 114 304 106 C290 100 288 90 294 80",
  ],
  renoue: [
    "M0 110 C80 110 140 116 186 92 C222 72 262 72 260 94 C258 118 214 116 172 104",
    "M400 110 C320 110 260 116 214 92 C178 72 138 72 140 94 C142 118 186 116 228 104",
  ],
  coeur: [
    "M0 110 C80 110 140 152 198 146 C140 112 112 82 122 50 C134 20 180 22 200 58 C220 22 266 20 278 50 C288 82 260 112 202 146 C260 152 320 110 400 110",
  ],
};

/** Se dessine au défilement, ou tout seul avec `immediat`. */
export function Fil({ dessin, immediat = false }: { dessin: Dessin; immediat?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduit = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.4"] });
  const temps = useMotionValue(0);
  const progres = immediat ? temps : scrollYProgress;

  useEffect(() => {
    if (!immediat) return;
    const anim = animate(temps, 1, { delay: 0.9, duration: 2.4, ease: "easeInOut" });
    return () => anim.stop();
  }, [immediat, temps]);

  const trace = reduit ? [1, 1] : [0, 1];
  const gauche = useTransform(progres, [0, 0.2], trace);
  const centre = useTransform(progres, [0.15, 0.9], trace);
  const droite = useTransform(progres, [0.85, 1], trace);
  const bas = dessin === "tasse" ? "88.75%" : "68.75%";
  const cote = "absolute h-[2.5px] -translate-y-1/2 bg-(--trait)";

  return (
    <div ref={ref} className="relative mx-auto flex w-full justify-center" aria-hidden>
      <motion.span className={`${cote} left-0 origin-left`} style={{ top: bas, width: "calc(50% - min(50%, 13rem) + 1px)", scaleX: gauche }} />
      <svg viewBox="0 0 400 160" className="block w-full max-w-104 overflow-visible" fill="none" stroke="var(--trait)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {TRACES[dessin].map((d) => <motion.path key={d} d={d} style={{ pathLength: centre }} />)}
      </svg>
      <motion.span className={`${cote} right-0 origin-left`} style={{ top: bas, width: "calc(50% - min(50%, 13rem) + 1px)", scaleX: droite }} />
    </div>
  );
}
