/**
 * npm run medias
 *
 * Prend les fichiers bruts du téléphone dans /medias-bruts et fabrique des
 * versions légères, lisibles sur tous les téléphones, dans /public/assets :
 *  - vidéos : H.264 + AAC, 1280 px max, avec une image d'aperçu ;
 *  - photos : JPEG 1600 px max.
 * Les coordonnées GPS et autres métadonnées sont supprimées au passage.
 *
 * Nécessite ffmpeg pour les vidéos (et pour la musique).
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SOURCE = "medias-bruts";
const CIBLE = "public/assets";
const VIDEOS = ["voice-annick", "seven-hills", "cafe-coreen", "myka"];
/** Seconde de la vidéo utilisée comme image d'aperçu */
const APERCU = { "voice-annick": 35, "seven-hills": 1.7, "cafe-coreen": 1.5, myka: 7.5 };
const PHOTOS = ["concours"];
const EXT_VIDEO = /\.(mp4|mov|m4v|webm|3gp|mkv|avi)$/i;
const EXT_PHOTO = /\.(jpe?g|png|webp|avif|tiff?)$/i;
const EXT_AUDIO = /\.(mp3|m4a|wav|ogg|opus|flac|aac)$/i;

let erreurs = 0;
const mo = (f) => (statSync(f).size / 1024 / 1024).toFixed(1) + " Mo";
const nom = (f) => path.parse(f).name;
const lister = (d) =>
  existsSync(d) ? readdirSync(d, { withFileTypes: true }).filter((e) => e.isFile() && !e.name.startsWith(".")).map((e) => e.name) : [];
const rate = (message) => { erreurs++; console.error("  ✗ " + message); };

function ffmpeg(args) {
  const r = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { encoding: "utf8" });
  if (r.error) return "ffmpeg est introuvable (sudo apt install ffmpeg)";
  return r.status === 0 ? null : r.stderr.trim() || "erreur ffmpeg";
}

/** Déjà lisible partout et léger : inutile de recompresser, on perdrait en qualité. */
function dejaLegere(entree) {
  const r = spawnSync("ffprobe", ["-v", "error", "-show_entries", "stream=codec_type,codec_name,pix_fmt,width,height:format=bit_rate", "-of", "json", entree], { encoding: "utf8" });
  if (r.status !== 0) return false;
  const { streams, format } = JSON.parse(r.stdout);
  const v = streams.find((s) => s.codec_type === "video");
  const a = streams.find((s) => s.codec_type === "audio");
  return v?.codec_name === "h264" && v.pix_fmt === "yuv420p" && Math.max(v.width, v.height) <= 1280 &&
    (!a || a.codec_name === "aac") && Number(format.bit_rate) < 2_500_000;
}

function video(fichier) {
  const entree = path.join(SOURCE, fichier);
  const base = path.join(CIBLE, nom(fichier));
  console.log(`• ${fichier} (${mo(entree)}) : conversion…`);
  const encodage = dejaLegere(entree) ? ["-c", "copy"] : [
    "-vf", "scale=w='if(gte(iw,ih),min(1280,iw),-2)':h='if(gte(iw,ih),-2,min(1280,ih))',scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p",
    "-c:v", "libx264", "-preset", "medium", "-crf", "25", "-maxrate", "2500k", "-bufsize", "5000k", "-fpsmax", "30",
    "-c:a", "aac", "-b:a", "128k", "-ac", "2",
  ];
  let err = ffmpeg(["-i", entree, "-map", "0:v:0", "-map", "0:a:0?", ...encodage, "-map_metadata", "-1", "-movflags", "+faststart", `${base}.mp4`]);
  if (err) return rate(`${fichier} : ${err}`);
  // Si la vidéo est plus courte que prévu, on prend sa première image.
  rmSync(`${base}.jpg`, { force: true });
  err = ffmpeg(["-ss", String(APERCU[nom(fichier)]), "-i", `${base}.mp4`, "-frames:v", "1", "-q:v", "4", `${base}.jpg`]);
  if (err || !existsSync(`${base}.jpg`)) err = ffmpeg(["-i", `${base}.mp4`, "-frames:v", "1", "-q:v", "4", `${base}.jpg`]);
  if (err) return rate(`aperçu de ${fichier} : ${err}`);
  console.log(`  ✓ ${base}.mp4 (${mo(`${base}.mp4`)}) + aperçu`);
}

async function photo(entree, sortie) {
  try {
    await sharp(entree).rotate().resize(1600, 1600, { fit: "inside", withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(sortie);
    console.log(`  ✓ ${sortie} (${mo(sortie)})`);
  } catch (e) {
    rate(`${entree} : ${e.message}`);
  }
}

function poids(dossier) {
  return readdirSync(dossier, { withFileTypes: true }).reduce((t, e) => {
    const f = path.join(dossier, e.name);
    return t + (e.isDirectory() ? poids(f) : statSync(f).size);
  }, 0);
}

mkdirSync(path.join(CIBLE, "photos/album"), { recursive: true });

for (const f of lister(SOURCE)) {
  if (EXT_VIDEO.test(f)) {
    if (VIDEOS.includes(nom(f))) video(f);
    else rate(`${f} : nom non reconnu. Renomme-la en ${VIDEOS.join(", ")} (en gardant l'extension).`);
  } else if (EXT_AUDIO.test(f) && nom(f) === "musique") {
    const err = ffmpeg(["-i", path.join(SOURCE, f), "-vn", "-map_metadata", "-1", "-b:a", "128k", path.join(CIBLE, "musique.mp3")]);
    if (err) rate(`${f} : ${err}`);
    else console.log("  ✓ musique.mp3");
  } else if (EXT_PHOTO.test(f) && PHOTOS.includes(nom(f))) {
    await photo(path.join(SOURCE, f), path.join(CIBLE, "photos", nom(f) + ".jpg"));
  } else rate(`${f} : ignoré (les photos vont dans ${SOURCE}/photos, la musique doit s'appeler « musique »).`);
}

for (const f of lister(path.join(SOURCE, "photos"))) {
  if (!EXT_PHOTO.test(f)) rate(`photos/${f} : format non pris en charge. Convertis-la en JPG (cas des .heic d'iPhone).`);
  else if (!PHOTOS.includes(nom(f))) rate(`photos/${f} : nom non reconnu. Utilise ${PHOTOS.join(", ")}, ou mets-la dans photos/album.`);
  else await photo(path.join(SOURCE, "photos", f), path.join(CIBLE, "photos", nom(f) + ".jpg"));
}

for (const f of lister(path.join(SOURCE, "photos/album"))) {
  if (!EXT_PHOTO.test(f)) rate(`album/${f} : format non pris en charge. Convertis-la en JPG (cas des .heic d'iPhone).`);
  else await photo(path.join(SOURCE, "photos/album", f), path.join(CIBLE, "photos/album", nom(f) + ".jpg"));
}

const total = poids(CIBLE) / 1024 / 1024;
console.log(`\nPoids total de ${CIBLE} : ${total.toFixed(1)} Mo`);
if (total > 90) console.warn("⚠ Au-delà de 100 Mo, un compte Vercel gratuit peut refuser l'envoi : raccourcis une vidéo.");
if (erreurs) { console.error(`${erreurs} fichier(s) à revoir ci-dessus.`); process.exit(1); }
