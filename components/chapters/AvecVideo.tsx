"use client";

import type { Chapitre } from "@/data/story";
import { useMedias } from "../Contexte";
import { Video } from "../media/Video";
import { Polaroid } from "../memories/Polaroid";
import { Prose } from "../memories/Prose";
import { DeuxiemeLettre } from "./DeuxiemeLettre";

export function AvecVideo({ chapitre }: { chapitre: Chapitre }) {
  const { videos, photos, brouillon } = useMedias();
  const video = chapitre.video && (brouillon || videos[chapitre.video].src) ? chapitre.video : null;
  const photo = chapitre.photo && (brouillon || photos[chapitre.photo]) ? chapitre.photo : null;
  // La voix d'abord ; ailleurs, le texte annonce la vidéo.
  const videoDabord = chapitre.id === "sa-voix";

  return (
    <>
      {video || photo ? (
        <div className={`grid items-center gap-12 lg:gap-16 ${videoDabord ? "lg:grid-cols-[1.15fr_1fr]" : "lg:grid-cols-[1fr_1.15fr]"}`}>
          <Prose texte={chapitre.texte} className={`mx-auto w-full max-w-lg min-w-0 space-y-5 ${videoDabord ? "order-last" : ""}`} />
          <div className="min-w-0 space-y-12">
            {video && <Video id={video} />}
            {photo && <Polaroid id={photo} angle={3} />}
          </div>
        </div>
      ) : (
        <Prose texte={chapitre.texte} className="mx-auto max-w-xl space-y-6" />
      )}
      {chapitre.lettre && <DeuxiemeLettre texte={chapitre.lettre} />}
    </>
  );
}
