/**
 * ─────────────────────────────────────────────────────────────
 *  TOUS LES TEXTES DU SITE SONT ICI.
 *  Modifie ce qui est entre guillemets, enregistre, c'est tout.
 *
 *  Un paragraphe est soit une phrase simple :   "Mon texte",
 *  soit une phrase mise en valeur :             { texte: "Ta voix.", style: "grand" },
 *
 *  Styles : "grand" (titre dans le texte), "cri" (majuscules drôles),
 *           "main" (écriture manuscrite).
 * ─────────────────────────────────────────────────────────────
 */

export type Paragraphe =
  | string
  | { texte: string; style: "grand" | "cri" | "main" };

export type VideoId = "voix" | "sevenHills" | "cafeCoreen" | "myka";
export type PhotoId = "concours";

/** Fond du chapitre */
export type Ambiance = "ivoire" | "rose" | "nuit" | "froid";

/** Dessin formé par le fil rouge en ouverture du chapitre */
export type Dessin =
  | "boucle" | "voix" | "collines" | "noeud" | "ruban"
  | "paralleles" | "tasse" | "rompu" | "renoue" | "coeur";

/** Mise en page du chapitre (voir components/chapters/) */
export type MiseEnPage =
  | "scrapbook" | "video" | "papiers" | "cadeau" | "lettre" | "silence" | "oui";

export type Chapitre = {
  id: string;
  date?: string;
  titre: string;
  /** Nom court affiché dans la barre de navigation */
  court?: string;
  ambiance: Ambiance;
  dessin: Dessin;
  miseEnPage: MiseEnPage;
  texte: Paragraphe[];
  video?: VideoId;
  photo?: PhotoId;
  /** Deuxième lettre, qui s'ouvre après la vidéo */
  lettre?: Paragraphe[];
};

/* ───────────── LE CADENAS ───────────── */

export const cadenas = {
  /** Code attendu, au format JJ-MM-AAAA */
  code: "05-10-2002",
  titre: "Notre petite histoire",
  texte: [
    "Ce petit endroit est exclusivement dédié à Annick.",
    "Si tu n'es pas Annick, fiche le camp 😂",
    "Mais si c'est toi, mon bébé… entre notre date. ❤️",
  ],
  libelleChamp: "Notre date (JJ-MM-AAAA)",
  bouton: "Déverrouiller ❤️",
  incomplet: "Il manque des chiffres : le jour, le mois, puis l'année. 😌",
  erreurs: [
    "Raté ! Annick le saurait, elle. 🤨",
    "Toujours pas… Le cadenas commence à te regarder bizarrement. 😂",
    "Non plus. Si tu n'es pas Annick, la sortie est par là. 👉",
    "Mon bébé, si c'est vraiment toi… concentre-toi un peu. 😭😂",
  ],
};

export const accueil = {
  message: "Enfin te voilà, mon bébé. J'ai quelques souvenirs à te faire revivre…",
  avecMusique: "Commencer en musique",
  sansMusique: "Commencer sans musique",
};

/* ───────────── LES CHAPITRES ───────────── */

export const chapitres: Chapitre[] = [
  {
    id: "et-puis-toi",
    date: "15 août 2026",
    titre: "Et puis, il y a eu toi…",
    ambiance: "ivoire",
    dessin: "boucle",
    miseEnPage: "scrapbook",
    texte: [
      { texte: "C'est ce jour-là qu'on s'est rencontrés.", style: "grand" },
      "Petit rappel : c'est toi qui m'as dragué hein… 😂😂",
      "Bon, soyons honnêtes, je dois aussi remercier mon pote. Je ne le remercierai jamais assez de s'être fait recaler par toi.",
      "Finalement, son échec aura été l'une de mes plus belles chances. 😂❤️",
      "Et dire qu'à ce moment-là, on ne savait même pas tout ce qui nous attendait…",
    ],
  },
  {
    id: "sa-voix",
    titre: "Avant même de te rencontrer… 🎶",
    court: "Sa voix",
    ambiance: "rose",
    dessin: "voix",
    miseEnPage: "video",
    video: "voix",
    texte: [
      "Tu sais ce qui m'a d'abord donné envie de m'intéresser à toi ?",
      { texte: "Ta voix.", style: "grand" },
      "Mon bébé, cette voix… 🥹",
      "Pour quelqu'un qui aime autant la musique que moi, c'était presque injuste. J'étais comblé. Mes oreilles avaient trouvé leur petit paradis. 😂❤️",
      "Je pouvais t'écouter parler et ne pas forcément me rendre compte du temps qui passait.",
      "Et dire que je ne savais pas encore que cette jolie voix allait prendre une place aussi particulière dans ma vie.",
    ],
  },
  {
    id: "seven-hills",
    date: "3 septembre 2026",
    titre: "Seven Hills — Notre première rencontre en vrai",
    court: "Seven Hills",
    ambiance: "ivoire",
    dessin: "collines",
    miseEnPage: "video",
    video: "sevenHills",
    texte: [
      "Cette fois, ce n'était plus derrière un écran. On s'est enfin vus pour la première fois !",
      "Et heureusement que j'ai gardé une vidéo de ce moment, parce que franchement…",
      { texte: "MON BÉBÉ, POURQUOI TU ES TOUJOURS AUSSI AIGRIE ? 😭😂", style: "cri" },
      "On dirait que je t'avais convoquée au tribunal au lieu de t'inviter à me voir.",
      "Mais bon, même avec ton petit visage boudeur, tu étais magnifique.",
      "Et moi, j'étais simplement heureux de te voir. ❤️",
    ],
    lettre: [
      { texte: "Mais tu sais quoi, mon bébé ?", style: "main" },
      "Quand je t'ai rencontrée ce jour-là, j'ai su que j'allais tomber amoureux de toi.",
      "C'est un peu comme lorsqu'on découvre une musique pour la première fois. On ne sait pas encore pourquoi, on ne connaît même pas toutes les paroles, mais quelque chose nous dit immédiatement qu'elle va devenir notre préférée.",
      "Celle qu'on remettra encore et encore, même après des centaines d'écoutes.",
      "Eh bien, c'est un peu ce qui m'est arrivé avec toi.",
      "Je ne savais pas encore quelle serait la suite de notre histoire, mais j'avais déjà envie de découvrir tous les chapitres. ❤️",
    ],
  },
  {
    id: "moments-sombres",
    titre: "Nos moments sombres",
    ambiance: "nuit",
    dessin: "noeud",
    miseEnPage: "papiers",
    texte: [
      "Après Seven Hills, tout n'a pas été rose.",
      "On s'est énormément disputés. On a connu des moments sombres, des incompréhensions et des moments où tout semblait nous éloigner.",
      { texte: "Mais malgré tout, on finissait toujours par se retrouver.", style: "grand" },
      "Peut-être parce que je n'arrivais tout simplement pas à imaginer te laisser sortir de ma vie.",
      "Avec tout le respect, madame… tu as pris une sacrée place dans mon cœur. 😂❤️",
    ],
  },
  {
    id: "ton-concours",
    titre: "Ton concours 🎁",
    ambiance: "rose",
    dessin: "ruban",
    miseEnPage: "cadeau",
    photo: "concours",
    texte: [
      "Tu te souviens de ce petit cadeau que je t'ai offert lorsque tu as réussi ton concours ?",
      "Je crois que j'étais presque aussi heureux que toi ! 😂",
      "Mais je dois avouer quelque chose : je suis particulièrement fier de moi pour ce cadeau.",
      "Pas forcément pour le cadeau lui-même, mais surtout parce que le petit mot qui l'accompagnait t'a plu.",
      "J'espère que tu as compris à travers ce geste à quel point tes réussites comptent pour moi.",
      "J'aime te voir avancer, réussir et réaliser tes objectifs.",
      { texte: "Et je compte bien continuer à être ton supporter numéro un. ❤️", style: "main" },
    ],
  },
  {
    id: "notre-anniversaire",
    titre: "Notre anniversaire",
    ambiance: "froid",
    dessin: "paralleles",
    miseEnPage: "lettre",
    texte: [
      "On a fini par célébrer notre anniversaire, mais la vérité, c'est qu'on était en froid.",
      "Ce n'était probablement pas la manière dont j'aurais voulu vivre ce moment avec toi.",
      "Si je pouvais revenir en arrière et changer certaines choses, je le ferais sans hésiter.",
      "J'aurais aimé qu'on puisse profiter pleinement de cette journée, sans distance, sans froid entre nous.",
      "Mais même dans ces circonstances, cette date reste un souvenir important pour moi.",
      { texte: "Parce que c'était notre moment. ❤️", style: "main" },
    ],
  },
  {
    id: "cafe-coreen",
    date: "2 novembre 2026",
    titre: "Le café coréen 🇰🇷",
    ambiance: "ivoire",
    dessin: "tasse",
    miseEnPage: "video",
    video: "cafeCoreen",
    texte: [
      "Tu te souviens de notre sortie au café coréen ?",
      "J'ai même gardé une vidéo de ce moment.",
      "Bon, premièrement, il faut qu'on parle de cette nourriture…",
      { texte: "ON N'A PAS AIMÉ ÇA ! 😭😂", style: "cri" },
      "Mais finalement, ce n'est pas vraiment ce qu'on a mangé que je retiens de cette journée.",
      "On a parlé. Vraiment parlé. De choses tellement profondes, de sujets qui nous ont permis de nous découvrir encore un peu plus.",
      "Et moi, pendant ce temps-là, je m'enfonçais encore davantage dans la bouteille. 😂❤️",
      "Parce qu'à force de te découvrir, je tombais encore un peu plus amoureux de toi.",
      { texte: "Et franchement, je crois que je n'avais aucune envie de remonter à la surface.", style: "main" },
    ],
  },
  {
    id: "une-semaine-sans-toi",
    titre: "Une semaine sans toi",
    ambiance: "nuit",
    dessin: "rompu",
    miseEnPage: "silence",
    texte: [
      "Après le café coréen, on s'est encore éloignés.",
      "On a passé environ une semaine sans se parler.",
      "Je crois sincèrement que c'était l'une des semaines les plus douloureuses de mon année.",
      "C'est étrange comme l'absence d'une personne peut prendre autant de place.",
      "Les journées continuent, les choses suivent leur cours, mais il y a quelque chose qui manque.",
      { texte: "Et toi, tu me manquais.", style: "grand" },
      "Je ne sais pas si tu as vécu cette semaine de la même manière, mais moi, je sais ce qu'elle m'a fait ressentir.",
    ],
  },
  {
    id: "le-myka",
    date: "5 décembre 2026",
    titre: "Le Myka ❤️",
    ambiance: "rose",
    dessin: "renoue",
    miseEnPage: "video",
    video: "myka",
    texte: [
      { texte: "Et puis, on s'est retrouvés.", style: "grand" },
      "Le 5 décembre, au Myka.",
      "Je me souviens surtout de cette joie qu'on avait à se revoir.",
      "Malgré tout ce qui s'était passé, malgré la distance et cette semaine sans nouvelles, on était contents d'être là, ensemble.",
    ],
  },
  {
    id: "une-nouvelle-chance",
    date: "8 décembre 2026",
    titre: "Une nouvelle chance",
    ambiance: "ivoire",
    dessin: "coeur",
    miseEnPage: "oui",
    texte: [
      "Et trois jours plus tard…",
      { texte: "Tu as accepté de nous donner une chance.", style: "grand" },
      "Je ne sais pas si tu imagines à quel point ce petit oui comptait pour moi.",
      "Ce n'était pas simplement le retour à ce qu'on avait connu. C'était la possibilité de construire quelque chose de nouveau, avec tout ce qu'on avait appris en chemin.",
      { texte: "Merci de m'avoir laissé cette possibilité, mon bébé. ❤️", style: "main" },
    ],
  },
];

/* ───────────── LA CONCLUSION ───────────── */

export const conclusion = {
  id: "ma-plus-belle-rencontre",
  titre: "Ma plus belle rencontre",
  texte: [
    { texte: "Annick, tu as été ma plus belle rencontre de cette année.", style: "grand" },
    "Avec nos rires, nos disputes, nos silences, nos retrouvailles et tous ces petits moments qui ont fini par devenir de grands souvenirs, je ne regrette pas de t'avoir rencontrée.",
    "Je ne remercierai jamais assez mon pote de s'être fait recaler par toi. 😂",
    "Il ne sait probablement pas à quel point son échec a été une réussite pour moi.",
    "Et si cette année m'a offert beaucoup de choses, je crois que l'une des plus belles reste de t'avoir trouvée sur mon chemin.",
    "Merci d'avoir fait partie de mon 2026, mon bébé.",
  ] as Paragraphe[],
  signature: "Je t'aime. ❤️",
};

/* ───────────── L'ÉNIGME ───────────── */

export const enigme = {
  id: "une-derniere-chose",
  titre: "Une dernière chose",
  texte: [
    "Bon… maintenant que tu as parcouru tous ces souvenirs, il me reste une dernière chose à te faire découvrir.",
    "Reprends la petite carte que je t'ai donnée.",
    "Regarde les premières lettres de chacune des 13 phrases.",
  ],
  question: "Tu as trouvé mon dernier message ? ❤️",
  /** Les 13 lettres attendues, sans espace, accent ni apostrophe */
  lettres: "JETAIMEANNICK",
  /** Comment le message s'affiche une fois trouvé */
  revelation: ["Je t'aime", "Annick"],
  libelleChamp: "Écris les 13 lettres dans l'ordre",
  erreur: "Presque… Relis bien la première lettre de chaque phrase. 😌",
  aide: "Donne-moi une lettre",
  relire: "Relire notre histoire",
};
