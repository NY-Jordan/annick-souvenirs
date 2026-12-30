# Notre petite histoire

Site cadeau pour Annick (Next.js, Tailwind CSS, Motion).

```bash
npm install
npm run dev      # aperçu sur http://localhost:3000, avec les emplacements à remplir
```

## Ajouter les vidéos, les photos et la musique

Dépose les fichiers bruts du téléphone dans `medias-bruts/` avec ces noms (l'extension peut varier) :

| Fichier dans `medias-bruts/` | Où il apparaît |
| --- | --- |
| `voice-annick.mp4` | Chapitre 2, sa voix |
| `seven-hills.mp4` | Chapitre 3, Seven Hills |
| `cafe-coreen.mp4` | Chapitre 7, le café coréen |
| `myka.mp4` | Chapitre 9, le Myka |
| `musique.mp3` | Musique de fond (facultatif) |
| `concours.jpg` | Chapitre 5, dans le cadeau |
| `photos/album/01.jpg`, `02.jpg`… | La pile de souvenirs de la conclusion, dans l'ordre des noms |

Puis lance :

```bash
npm run medias
```

Les vidéos sont converties en MP4 lisible sur tous les téléphones et allégées, une image d'aperçu est
créée (une vidéo déjà légère est gardée sans perte de qualité), et les coordonnées GPS sont effacées. Le résultat va dans `public/assets/`.
Les photos `.heic` d'iPhone doivent d'abord être converties en JPG.

Un fichier manquant est affiché comme « à ajouter » avec `npm run dev`, et masqué sur le site en ligne.
Pour retirer un média, supprime-le aussi dans `public/assets/` (pour une vidéo : le `.mp4` et le `.jpg`).

## Modifier les textes

- `data/story.ts` : tous les textes, le code du cadenas, l'énigme.
- `data/media.ts` : légendes, boutons de lecture et chemins des fichiers.
- `data/carte.mjs` : les 13 phrases de la carte.

## Mettre en ligne sur Vercel

```bash
npx vercel login
npx vercel --prod
```

Le nom choisi pour le projet donne l'adresse `https://<nom>.vercel.app`. Après chaque changement,
relance `npx vercel --prod` : l'adresse ne change pas.

## Créer la carte et le QR code

```bash
npm run carte -- https://<nom>.vercel.app
```

`carte/carte.html` s'imprime depuis Chrome (A5, 100 %) ; `carte/qr.png` est le QR code seul.

## Bon à savoir

Le cadenas est un jeu, pas une protection : une personne qui a l'adresse peut retrouver les textes et les
fichiers. Le site demande aux moteurs de recherche de ne pas l'indexer.
# annick-souvenirs
