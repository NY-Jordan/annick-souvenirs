/**
 * ─────────────────────────────────────────────────────────────
 *  LES VIDÉOS, LES PHOTOS ET LA MUSIQUE.
 *
 *  Le plus simple : garde ces noms et dépose tes fichiers dans
 *  /public/assets avec exactement le même nom.
 *
 *  Un fichier absent apparaît comme « emplacement à remplir » avec
 *  `npm run dev`, et est simplement masqué sur le site en ligne :
 *  Annick ne verra jamais un cadre vide.
 * ─────────────────────────────────────────────────────────────
 */
import type { PhotoId, VideoId } from "./story";

export type VideoConfig = {
  fichier: string;
  /** Texte du bouton de lecture */
  bouton: string;
  /** Petite légende manuscrite sous la vidéo */
  legende: string;
  icone: "lecture" | "casque";
};

export type PhotoConfig = {
  /** L'extension peut être .jpg, .jpeg, .png ou .webp : elle est détectée */
  fichier: string;
  legende: string;
  /** Description pour les lecteurs d'écran */
  alt: string;
};

export const videos: Record<VideoId, VideoConfig> = {
  voix: {
    fichier: "/assets/voice-annick.mp4",
    bouton: "Écouter ta voix",
    legende: "Ta voix",
    icone: "casque",
  },
  sevenHills: {
    fichier: "/assets/seven-hills.mp4",
    bouton: "Revoir ce moment",
    legende: "Seven Hills, 3 septembre",
    icone: "lecture",
  },
  cafeCoreen: {
    fichier: "/assets/cafe-coreen.mp4",
    bouton: "Revoir ce moment",
    legende: "Le café coréen, 2 novembre",
    icone: "lecture",
  },
  myka: {
    fichier: "/assets/myka.mp4",
    bouton: "Revoir ce moment",
    legende: "Le Myka, 5 décembre",
    icone: "lecture",
  },
};

export const photos: Record<PhotoId, PhotoConfig> = {
  concours: {
    fichier: "/assets/photos/concours.jpg",
    legende: "Ton concours",
    alt: "Le cadeau du concours et son petit mot",
  },
};

/** Toutes les images de ce dossier défilent dans la conclusion, par ordre de nom */
export const dossierAlbum = "/assets/photos/album";

/** Petite boîte à musique originale. Remplace le fichier pour mettre votre chanson. */
export const musique = "/assets/musique.mp3";
