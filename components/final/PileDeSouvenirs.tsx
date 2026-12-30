"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { photos, videos, dossierAlbum } from "@/data/media";
import { chapitres } from "@/data/story";
import type { Medias } from "@/lib/medias";
import { useMedias } from "../Contexte";
import { Emplacement } from "../media/Video";

type Souvenir = { cle: string; src: string | null; ratio: number; alt: string; legende?: string };

const ANGLES = [-4, 3, -2, 5, -5, 2, 4, -3];

/** Photos et images des vidéos dans l'ordre de l'histoire, puis l'album. */
function rassembler(m: Medias): Souvenir[] {
  const liste: Souvenir[] = [];
  for (const { video, photo } of chapitres) {
    const v = video && m.videos[video];
    if (video && v && v.affiche) liste.push({ cle: v.affiche, src: v.affiche, ratio: v.ratio ?? 1, alt: `Image de la vidéo : ${videos[video].legende}`, legende: videos[video].legende });
    const p = photo && m.photos[photo];
    if (photo && p) liste.push({ cle: p.src, ...p, alt: photos[photo].alt, legende: photos[photo].legende });
  }
  m.album.forEach((p, i) => liste.push({ cle: p.src, ...p, alt: `Photo souvenir ${i + 1}` }));
  if (liste.length === 0 && m.brouillon) {
    return [1, 2, 3, 4].map((i) => ({ cle: `vide-${i}`, src: null, ratio: 1, alt: "" }));
  }
  return liste;
}

/** Les souvenirs tombent un par un sur la pile pendant qu'on fait défiler. */
export function PileDeSouvenirs() {
  const souvenirs = rassembler(useMedias());
  const ref = useRef<HTMLDivElement>(null);
  const reduit = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = souvenirs.length;

  if (reduit) {
    return (
      <div ref={ref} className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-8 px-5">
        {souvenirs.map((s, i) => <Carte key={s.cle} souvenir={s} numero={i} />)}
      </div>
    );
  }
  return (
    <div ref={ref} style={{ height: n ? `${100 + Math.min(n * 45, 700)}svh` : 0 }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        {souvenirs.map((s, i) => <CarteQuiTombe key={s.cle} souvenir={s} numero={i} total={n} progres={scrollYProgress} />)}
      </div>
    </div>
  );
}

function CarteQuiTombe({ souvenir, numero, total, progres }: { souvenir: Souvenir; numero: number; total: number; progres: MotionValue<number> }) {
  const angle = ANGLES[numero % ANGLES.length];
  // La première carte est déjà posée ; la dernière reste un instant à l'écran.
  const debut = (numero - 1) / total;
  const y = useTransform(progres, [debut, debut + 0.85 / total], ["100svh", "0svh"]);
  const rotate = useTransform(progres, [debut, debut + 0.85 / total], [angle * 4, angle]);
  const premiere = numero === 0;
  return (
    <motion.div className="absolute inset-0 grid place-items-center pb-16" style={premiere ? { rotate: angle } : { y, rotate }}>
      <Carte souvenir={souvenir} numero={numero} />
    </motion.div>
  );
}

function Carte({ souvenir: { src, ratio, alt, legende }, numero }: { souvenir: Souvenir; numero: number }) {
  return (
    <figure className="ombre-papier bg-papier p-3 pb-4" style={{ width: `min(80vw, 26rem, calc(60svh * ${ratio.toFixed(4)}))` }}>
      <div className="relative overflow-hidden bg-poudre" style={{ aspectRatio: ratio }}>
        {src ? (
          <Image src={src} alt={alt} fill sizes="(min-width: 640px) 416px, 80vw" className="object-cover" />
        ) : (
          <Emplacement quoi={`Souvenir ${numero + 1}`} chemin={`public${dossierAlbum}/`} />
        )}
      </div>
      <figcaption className="min-h-8 pt-3 text-center font-main text-2xl leading-tight text-bordeaux">{legende}</figcaption>
    </figure>
  );
}
