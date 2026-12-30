import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { dossierAlbum, musique, photos, videos } from "@/data/media";
import type { PhotoId, VideoId } from "@/data/story";

export type VideoResolue = { src: string | null; affiche: string | null; ratio: number | null };
export type PhotoResolue = { src: string; ratio: number } | null;
export type Medias = {
  /** true avec `npm run dev` : les emplacements vides sont montrés */
  brouillon: boolean;
  videos: Record<VideoId, VideoResolue>;
  photos: Record<PhotoId, PhotoResolue>;
  album: { src: string; ratio: number }[];
  musique: string | null;
};

const PUBLIC = path.join(process.cwd(), "public");
const IMAGE = /\.(jpe?g|png|webp)$/i;
const surDisque = (url: string) => path.join(PUBLIC, url);
const sansExtension = (url: string) => url.replace(/\.[^./]+$/, "");

/** L'adresse change avec le contenu : une photo remplacée ne ressort jamais d'un cache. */
const versionner = (url: string) =>
  `${url}?v=${createHash("sha1").update(readFileSync(surDisque(url))).digest("hex").slice(0, 8)}`;

async function ratioImage(url: string): Promise<number> {
  const { autoOrient } = await sharp(surDisque(url)).metadata();
  return autoOrient.width / autoOrient.height;
}

function trouverImage(url: string): string | null {
  const base = sansExtension(url);
  const essais = [url, ...[".jpg", ".jpeg", ".png", ".webp", ".JPG", ".JPEG", ".PNG"].map((e) => base + e)];
  return essais.find((u) => existsSync(surDisque(u))) ?? null;
}

async function resoudreVideo(fichier: string): Promise<VideoResolue> {
  const src = existsSync(surDisque(fichier)) ? fichier : null;
  const affiche = src ? trouverImage(sansExtension(fichier) + ".jpg") : null;
  return { src: src && versionner(src), affiche: affiche && versionner(affiche), ratio: affiche ? await ratioImage(affiche) : null };
}

async function resoudrePhoto(fichier: string): Promise<PhotoResolue> {
  const src = trouverImage(fichier);
  return src ? { src: versionner(src), ratio: await ratioImage(src) } : null;
}

async function resoudre<K extends string, C extends { fichier: string }, R>(
  config: Record<K, C>,
  fn: (fichier: string) => Promise<R>,
): Promise<Record<K, R>> {
  const cles = Object.keys(config) as K[];
  const valeurs = await Promise.all(cles.map((k) => fn(config[k].fichier)));
  return Object.fromEntries(cles.map((k, i) => [k, valeurs[i]])) as Record<K, R>;
}

/** Regarde quels fichiers existent vraiment dans /public/assets. */
export async function chargerMedias(): Promise<Medias> {
  const dossier = surDisque(dossierAlbum);
  const noms = existsSync(dossier)
    ? readdirSync(dossier).filter((f) => IMAGE.test(f)).sort((a, b) => a.localeCompare(b, "fr", { numeric: true }))
    : [];

  return {
    brouillon: process.env.NODE_ENV !== "production",
    videos: await resoudre(videos, resoudreVideo),
    photos: await resoudre(photos, resoudrePhoto),
    album: await Promise.all(
      noms.map(async (nom) => {
        const url = `${dossierAlbum}/${nom}`;
        return { src: versionner(url), ratio: await ratioImage(url) };
      }),
    ),
    musique: existsSync(surDisque(musique)) ? versionner(musique) : null,
  };
}
