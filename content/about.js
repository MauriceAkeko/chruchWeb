import { site } from "@/site.config";

/**
 * TEXTES DE LA PAGE « À PROPOS »
 * Les passages marqués « À VÉRIFIER » sont des textes génériques :
 * adaptez-les à la confession et à l'histoire réelles de votre église.
 */

export const aboutMeta = {
  title: "À propos",
  description: `Découvrez l’histoire, la foi et la vision de ${site.name}, ainsi que ses responsables.`,
};

/** Animation 3D : une chaîne dispersée qui se referme en cercle. */
export const aboutPoses = [
  { x: 2.3, y: 0, rx: 0.35, ry: -0.5, s: 1 },
  { x: -2.7, y: 0, rx: 0.1, ry: 0.5, s: 1 },
  { x: 2.4, y: 0, rx: -0.2, ry: 1.4, s: 1 },
  { x: 0, y: 1.1, rx: 0.05, ry: 0, s: 0.55 },
];

export const aboutChapters = [
  {
    level: 1,
    side: "left",
    title: "Une famille, pas un public.",
    text: "Découvrez qui nous sommes, ce que nous croyons et où nous allons ensemble.",
  },
  {
    side: "right",
    title: "Notre histoire",
    // À MODIFIER : racontez la naissance de l'église (année, lieu, premières personnes).
    text: "[Année] : l’église commence [dans quel lieu, avec qui]. Depuis, [ce qui a changé, ce qui a grandi]. Remplacez ce paragraphe par votre histoire.",
  },
  {
    side: "left",
    title: "Ce que nous croyons",
    // À VÉRIFIER : adaptez à votre confession de foi.
    text: "Nous croyons en un seul Dieu, Père, Fils et Saint-Esprit, à l’autorité de la Bible et au salut par la grâce, par la foi en Jésus-Christ.",
  },
  {
    side: "center",
    title: "Notre vision",
    // À VÉRIFIER : précisez la vision de votre église.
    text: "Accueillir chacun, faire grandir la foi et servir notre quartier et notre ville.",
  },
];

export const aboutValues = {
  title: "Ce qui nous tient ensemble",
  items: [
    { title: "L’accueil", text: "Chacun est le bienvenu, quel que soit son parcours." },
    { title: "La Parole", text: "La Bible guide notre enseignement et nos décisions." },
    { title: "La prière", text: "Nous prions les uns pour les autres, régulièrement." },
    { title: "Le service", text: "Chacun a sa place et un rôle à jouer dans l’église." },
  ],
};

/** Responsables. photo : chemin dans /public/images (ex. "/images/pasteur.jpg"), ou "". */
export const aboutLeaders = {
  title: "Ceux qui vous accueillent",
  items: [
    {
      name: "Nom du pasteur", // À MODIFIER
      role: "Pasteur principal", // À MODIFIER
      bio: "Quelques lignes de présentation : parcours, appel, famille.", // À MODIFIER
      photo: "",
    },
    {
      name: "Nom du responsable", // À MODIFIER
      role: "Responsable de l’accueil", // À MODIFIER
      bio: "Quelques lignes de présentation.", // À MODIFIER
      photo: "",
    },
    {
      name: "Nom du responsable", // À MODIFIER
      role: "Responsable de la jeunesse", // À MODIFIER
      bio: "Quelques lignes de présentation.", // À MODIFIER
      photo: "",
    },
  ],
};
