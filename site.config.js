/**
 * ============================================================
 *  CONFIGURATION DU SITE  —  le fichier à modifier en premier
 * ============================================================
 * Tout ce qui change d'une église à l'autre est ici :
 * nom, téléphones, adresse, horaires, réseaux sociaux, modèles 3D.
 * Les textes de chaque page sont dans le dossier /content.
 *
 * Tout ce qui est marqué « À MODIFIER » contient une valeur d'exemple.
 */

export const site = {
  /* ---------- Identité ---------- */
  name: "Nom de l’Église", // À MODIFIER
  shortName: "Nom de l’Église", // À MODIFIER — affiché dans l'en-tête (version courte)
  city: "Abidjan", // À MODIFIER
  tagline: "Une église ouverte à tous, à Abidjan.", // À MODIFIER
  description:
    "Retrouvez les horaires des cultes, découvrez notre église et prenez rendez-vous avec un responsable.", // À MODIFIER

  /** Adresse publique du site (sans « / » final). Sert au sitemap et au référencement. */
  url: "https://www.votre-domaine.ci", // À MODIFIER

  /* ---------- Contact ---------- */
  phones: [
    { label: "Secrétariat", value: "+225 00 00 00 00 00" }, // À MODIFIER
    { label: "Pasteur", value: "+225 00 00 00 00 00" }, // À MODIFIER (supprimez la ligne si inutile)
  ],

  /**
   * Numéro WhatsApp qui reçoit les formulaires.
   * Chiffres uniquement, avec l'indicatif pays, sans « + » ni espaces.
   * Exemple Côte d'Ivoire : 2250700000000
   */
  whatsapp: "2250000000000", // À MODIFIER
  email: "", // Optionnel

  /* ---------- Localisation ---------- */
  address: {
    lines: ["Rue ou quartier", "Commune, Abidjan"], // À MODIFIER
    country: "Côte d’Ivoire",
    /** Texte cherché sur Google Maps. Le plus précis possible. */
    mapQuery: "Nom de l’Église, Abidjan, Côte d’Ivoire", // À MODIFIER
    /** Optionnel : coordonnées GPS (clic droit sur Google Maps > copier). Plus fiable que le texte. */
    lat: null,
    lng: null,
    /** Optionnel : lien « Intégrer une carte » de Google Maps (src de l'iframe). */
    embedUrl: "",
  },

  /* ---------- Réseaux sociaux (laissez "" pour masquer) ---------- */
  social: {
    facebook: "",
    youtube: "",
    instagram: "",
    tiktok: "",
  },

  /* ---------- Horaires (page d'accueil + pied de page) ---------- */
  // Format de l'heure : "HH:MM" en 24 h. Ajoutez ou supprimez des lignes librement.
  // Le premier élément est mis en avant dans l'animation de l'accueil.
  services: [
    {
      day: "Dimanche",
      start: "08:30",
      end: "11:30",
      name: "Culte de célébration",
      note: "Ouvert à tous.",
    }, // À MODIFIER
    {
      day: "Mercredi",
      start: "18:00",
      end: "19:30",
      name: "Étude biblique",
      note: "",
    }, // À MODIFIER
    {
      day: "Vendredi",
      start: "19:00",
      end: "21:00",
      name: "Soirée de prière",
      note: "",
    }, // À MODIFIER
  ],

  /* ---------- Menu ---------- */
  nav: [
    { label: "Accueil", href: "/" },
    { label: "À propos", href: "/a-propos" },
    { label: "Rendez-vous", href: "/rendez-vous", cta: true },
  ],

  /* ---------- Images (dans /public/images) ----------
   * Mettez vos fichiers dans public/images puis écrivez le chemin ici,
   * par exemple "/images/accueil.jpg". Laissez "" pour afficher un cadre vide.
   */
  images: {
    homeTeaser: "/images/together.png",
    leaders: ["/images/leader (1).png",
              "/images/leader (2).png",
              "/images/leader (3).png",
    ], // voir content/about.js pour les photos des responsables
  },

  /* ---------- Modèles 3D ----------
   * Par défaut, les objets 3D sont générés par le code (aucun fichier à fournir).
   * Pour utiliser vos propres modèles, déposez des fichiers .glb dans /public/models
   * et indiquez le chemin ici. Laissez "" pour garder l'objet par défaut.
   *   cross  : accueil
   *   chain  : à propos
   *   book   : rendez-vous
   *   candle : demande (prière)
   */
  models: {
    cross: "", // ex. "/models/croix.glb"
    chain: "",
    book: "",
    candle: "",
  },
};
