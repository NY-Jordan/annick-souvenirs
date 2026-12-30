"use client";

import { ImagePlus, X } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { photos } from "@/data/media";
import type { PhotoId } from "@/data/story";
import { useMedias } from "../Contexte";
import { Emplacement } from "../media/Video";

/** Photo façon Polaroid. On la touche pour l'agrandir. */
export function Polaroid({ id, angle = 3 }: { id: PhotoId; angle?: number }) {
  const { legende, alt, fichier } = photos[id];
  const { photos: resolues, brouillon } = useMedias();
  const photo = resolues[id];
  const dialogue = useRef<HTMLDialogElement>(null);

  if (!photo && !brouillon) return null;
  const ratio = photo?.ratio ?? 1;

  const cadre = (
    <>
      <span className="relative block w-full overflow-hidden bg-poudre" style={{ aspectRatio: ratio }}>
        {photo ? (
          <Image src={photo.src} alt={alt} fill sizes="(min-width: 640px) 352px, 80vw" className="object-cover" />
        ) : (
          <Emplacement quoi="Photo à ajouter" chemin={`public${fichier}`} icone={<ImagePlus className="size-8" strokeWidth={1.5} />} />
        )}
      </span>
      <span className="block pt-3 pb-1 text-center font-main text-2xl leading-tight text-bordeaux">{legende}</span>
    </>
  );
  const style = { width: `min(100%, 20rem, calc(60svh * ${ratio.toFixed(4)}))` };
  const classes = "ombre-papier relative mx-auto block bg-papier p-3";
  const anim = {
    initial: { opacity: 0, y: 50, rotate: angle * 3 },
    whileInView: { opacity: 1, y: 0, rotate: angle },
    viewport: { once: true, amount: 0.2 },
    transition: { type: "spring", stiffness: 70, damping: 14 },
  } as const;

  if (!photo) return <motion.div {...anim} style={style} className={classes}>{cadre}</motion.div>;

  return (
    <>
      <motion.button
        {...anim}
        type="button"
        whileHover={{ rotate: 0, scale: 1.02 }}
        style={style}
        className={classes}
        aria-label={`Agrandir : ${alt}`}
        onClick={() => dialogue.current?.showModal()}
      >
        {cadre}
      </motion.button>
      <dialog
        ref={dialogue}
        aria-label={alt}
        onClick={() => dialogue.current?.close()}
        className="m-auto max-h-none max-w-none bg-transparent"
      >
        <span
          className="relative block bg-papier"
          style={{ aspectRatio: ratio, width: `min(94vw, calc(86svh * ${ratio.toFixed(4)}))` }}
        >
          <Image src={photo.src} alt={alt} fill sizes="94vw" className="object-contain" />
        </span>
        <button type="button" aria-label="Fermer" className="absolute top-2 right-2 grid size-12 place-items-center rounded-full bg-nuit/80 text-papier">
          <X aria-hidden />
        </button>
      </dialog>
    </>
  );
}
