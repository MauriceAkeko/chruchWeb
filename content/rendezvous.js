import { site } from "@/site.config";

/**
 * TEXTES ET CHOIX DES FORMULAIRES
 * Les listes « subjects », « slots » et « types » alimentent les menus déroulants.
 */

export const rdvMeta = {
  title: "Rendez-vous et demandes",
  description: `Prenez rendez-vous avec un responsable de ${site.name} ou envoyez-nous une demande de prière ou d’information.`,
};

export const rdvModes = {
  rdv: {
    tab: "Prendre rendez-vous",
    title: "Rencontrer un responsable",
    intro:
      "Choisissez un motif, une date et un créneau. Nous vous confirmons le rendez-vous par téléphone.",
    submit: "Envoyer ma demande de rendez-vous",
    subjects: [
      "Entretien pastoral",
      "Conseil de couple ou de famille",
      "Préparation au mariage",
      "Baptême",
      "Autre sujet",
    ],
    slots: ["Matin", "Après-midi", "Soir"],
  },
  demande: {
    tab: "Faire une demande",
    title: "Nous écrire",
    intro:
      "Une prière, une question, une demande de visite : écrivez-nous en quelques lignes.",
    submit: "Envoyer ma demande",
    types: [
      "Demande de prière",
      "Demande d’information",
      "Demande de visite",
      "Témoignage",
      "Autre demande",
    ],
  },
};

export const rdvSent = {
  title: "Votre message est prêt.",
  text: "WhatsApp s’est ouvert avec votre message. Appuyez sur « Envoyer » dans WhatsApp pour le transmettre à l’église.",
  reopen: "Rouvrir WhatsApp",
  again: "Faire une autre demande",
};
