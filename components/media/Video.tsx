"use client";

import { Headphones, Play } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { videos } from "@/data/media";
import type { VideoId } from "@/data/story";
import { useMedias } from "../Contexte";

const RATIO_PAR_DEFAUT = 4 / 5;

/** Vidéo dans un cadre papier. Ne démarre que si Annick appuie sur le bouton. */
export function Video({ id }: { id: VideoId }) {
  const { fichier, bouton, legende, icone } = videos[id];
  const { videos: resolues, brouillon } = useMedias();
  const { src, affiche, ratio: ratioAffiche } = resolues[id];
  const ref = useRef<HTMLVideoElement>(null);
  const [ratio, setRatio] = useState(ratioAffiche ?? RATIO_PAR_DEFAUT);
  const [etat, setEtat] = useState<"attente" | "lancee" | "erreur">("attente");
  const Icone = icone === "casque" ? Headphones : Play;

  // On quitte le chapitre : la vidéo se met en pause (sauf en plein écran).
  useEffect(() => {
    const video = ref.current;
    const section = video?.closest("section");
    if (!video || !section) return;
    const obs = new IntersectionObserver(([e]) => {
      const pleinEcran =
        document.fullscreenElement ||
        (video as HTMLVideoElement & { webkitDisplayingFullscreen?: boolean }).webkitDisplayingFullscreen;
      if (!e.isIntersecting && !video.paused && !pleinEcran) video.pause();
    }, { rootMargin: "-20% 0px" }); // sans marge, deux chapitres qui se touchent comptent comme visibles
    obs.observe(section);
    return () => obs.disconnect();
  }, []);

  if (!src && !brouillon) return null;

  function lancer() {
    const video = ref.current;
    if (!video) return;
    if (etat === "erreur") video.load();
    setEtat("lancee");
    video.focus({ preventScroll: true });
    video.play().catch((e: DOMException) => {
      if (e.name !== "AbortError") setEtat("erreur");
    });
  }

  return (
    <motion.figure
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: -1.2 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
      className="ombre-papier relative mx-auto bg-papier p-3 pb-2 sm:p-4 sm:pb-3"
      style={{ width: `min(100%, calc(72svh * ${ratio.toFixed(4)}))` }}
    >
      <span className="scotch -top-3 left-1/2 z-10 -translate-x-1/2 rotate-2" aria-hidden />
      <div className="relative overflow-hidden bg-nuit" style={{ aspectRatio: ratio }}>
        {src ? (
          <>
            <video
              ref={ref}
              src={affiche ? src : `${src}#t=0.1`}
              poster={affiche ?? undefined}
              preload={affiche ? "none" : "metadata"}
              controls={etat === "lancee"}
              playsInline
              tabIndex={etat === "lancee" ? 0 : -1}
              aria-label={legende}
              className="absolute inset-0 size-full object-contain"
              onLoadedMetadata={(e) => {
                const { videoWidth: l, videoHeight: h } = e.currentTarget;
                if (l && h) setRatio(l / h);
              }}
              onError={() => setEtat("erreur")}
            />
            {etat !== "lancee" && (
              <button
                type="button"
                onClick={lancer}
                className="group absolute inset-0 flex flex-col items-center justify-end gap-3 bg-linear-to-t from-nuit/80 via-nuit/10 to-transparent pb-8 text-papier"
              >
                <span className="grid size-18 place-items-center rounded-full bg-rouge transition-transform duration-300 group-hover:scale-108 group-active:scale-95">
                  <Icone className="size-8" strokeWidth={1.75} fill={icone === "lecture" ? "currentColor" : "none"} aria-hidden />
                </span>
                <span className="px-4 text-lg font-medium">
                  {etat === "erreur" ? "La vidéo n’a pas voulu se lancer. Réessayer ?" : bouton}
                </span>
              </button>
            )}
          </>
        ) : (
          <Emplacement quoi="Vidéo à ajouter" chemin={`public${fichier}`} icone={<Icone className="size-9" strokeWidth={1.5} />} />
        )}
      </div>
      <figcaption className="pt-3 text-center font-main text-2xl leading-tight text-bordeaux">{legende}</figcaption>
    </motion.figure>
  );
}

/** Visible uniquement pendant la préparation (`npm run dev`). */
export function Emplacement({ quoi, chemin, icone }: { quoi: string; chemin: string; icone?: React.ReactNode }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-poudre p-4 text-center text-bordeaux">
      <span className="pointer-events-none absolute inset-3 rounded-sm border-2 border-dashed border-bordeaux/40" />
      {icone}
      <strong className="text-lg font-semibold">{quoi}</strong>
      <span className="max-w-full text-base leading-snug wrap-anywhere">{chemin}</span>
    </div>
  );
}
