import { site } from "@/site.config";
import { parseTime } from "@/lib/format";

/**
 * TEXTES DE LA PAGE D'ACCUEIL
 * Modifiez librement les phrases entre guillemets.
 * Les horaires viennent de site.config.js.
 */

export const homeMeta = {
  title: "Accueil",
  description: site.description,
};

const first = site.services[0];
const firstTime = parseTime(first?.start);

/**
 * Animation 3D de l'accueil : la croix se déplace d'un chapitre à l'autre.
 * x : gauche (-) / droite (+)   y : bas (-) / haut (+)
 * ry : rotation (3.14 = un demi-tour)   s : taille
 * Il faut autant de lignes que de chapitres ci-dessous.
 */
export const homePoses = [
  { x: 1.9, y: 0, rx: 0.04, ry: -0.5, s: 1 },
  { x: -1.9, y: 0, rx: -0.05, ry: Math.PI * 0.8, s: 1.05 },
  { x: 1.9, y: 0, rx: 0.05, ry: Math.PI * 1.5, s: 1.05 },
  { x: 0, y: 1.1, rx: 0, ry: Math.PI * 2, s: 0.55 },
];

/**
 * Chapitres affichés pendant le défilement.
 * side : "left" | "right" | "center"  (côté du texte)
 * figure : grand chiffre animé  { type: "count", to } ou { type: "time", h, m }
 */
export const homeChapters = [
  {
    level: 1,
    side: "left",
    title: "Venez comme vous êtes.",
    text: site.tagline,
    actions: [
      { label: "Prendre rendez-vous", href: "/rendez-vous", primary: true },
      { label: "Voir les horaires", href: "#horaires" },
    ],
  },
  {
    side: "right",
    figure: { type: "count", to: site.services.length },
    caption: "rendez-vous chaque semaine",
    text: "Prière, enseignement et célébration : choisissez le moment qui vous convient.",
  },
  {
    side: "left",
    figure: { type: "time", h: firstTime.h, m: firstTime.m },
    caption: first
      ? `${first.name}, chaque ${first.day.toLowerCase()}.`
      : "Notre culte principal.",
    text: "Venez seul ou en famille. Vous serez accueilli à la porte.",
  },
  {
    side: "center",
    title: "Une question, un besoin de prière ?",
    text: "Laissez-nous un message ou prenez rendez-vous avec un responsable.",
    actions: [
      { label: "Écrire à l’église", href: "/rendez-vous", primary: true },
    ],
  },
];

export const homeSchedule = {
  title: "Nos rendez-vous de la semaine",
  text: "Toutes les réunions sont ouvertes à tous. Arrivez quand vous voulez, nous gardons une place pour vous.",
};

export const homeTeaser = {
  title: "Une famille qui vous attend",
  text: "Notre église est un lieu où l’on prie, où l’on apprend et où l’on se soutient. Découvrez notre histoire, ce que nous croyons et les personnes qui vous accueilleront.",
  link: { label: "En savoir plus sur nous", href: "/a-propos" },
  imageAlt: "L’assemblée réunie pendant le culte",
};

export const homeCta = {
  title: "Un besoin de prière, une question ?",
  text: "Écrivez-nous, nous reviendrons vers vous.",
  button: { label: "Écrire à l’église", href: "/rendez-vous" },
};
