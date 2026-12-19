# Site de l’église

Site Next.js (3 pages) avec animations 3D au défilement.
Pages : Accueil, À propos, Rendez-vous (deux formulaires). Pied de page commun avec téléphones, adresse, horaires et carte.

## Lancer le site

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # vérification avant mise en ligne
```

## Ce que vous modifiez (et où)

| Je veux changer…                                   | Fichier                      |
| -------------------------------------------------- | ---------------------------- |
| Nom, téléphones, WhatsApp, adresse, horaires, menu | `site.config.js`             |
| Textes de l’accueil et de ses chapitres 3D         | `content/home.js`            |
| Textes de « À propos », valeurs, responsables      | `content/about.js`           |
| Motifs, créneaux et textes des formulaires         | `content/rendezvous.js`      |
| Couleurs (règle 60 / 30 / 10)                      | haut de `app/globals.css`    |
| Adresse du site (sitemap, Google)                  | `site.config.js` → `url`     |

Tout ce qui est marqué `À MODIFIER` contient une valeur d’exemple.

## Vos images

1. Déposez vos fichiers dans `public/images/` (JPG ou WebP, 1600 px de large suffisent).
2. Écrivez le chemin dans `site.config.js` (`images.homeTeaser`) ou dans `content/about.js` (`photo: "/images/pasteur.jpg"`).
3. Tant qu’un chemin est vide, un cadre « Photo à ajouter » s’affiche.

Pour l’image de partage WhatsApp / Facebook : ajoutez `app/opengraph-image.png` (1200 × 630).

## Les objets 3D

Quatre objets sont générés par le code (aucun fichier à fournir) :
croix (accueil), chaîne (à propos), livre (rendez-vous), bougie (demande).

Pour utiliser vos propres modèles : déposez un fichier `.glb` dans `public/models/`
puis indiquez son chemin dans `site.config.js` → `models`. Il est centré et mis à l’échelle automatiquement.

Les mouvements (position, rotation, taille à chaque chapitre) se règlent dans les `...Poses`
de `content/home.js` et `content/about.js`. Une ligne par chapitre.

Légèreté : Three.js n’est téléchargé que lorsque la scène approche de l’écran, le rendu s’arrête
hors écran ou onglet caché, et l’option système « réduire les animations » est respectée.

## Formulaires

À l’envoi, le message s’ouvre dans WhatsApp, déjà rédigé, vers le numéro `whatsapp` de `site.config.js`.
La personne doit appuyer sur « Envoyer » dans WhatsApp. Aucun serveur n’est nécessaire.
Pour recevoir les demandes par e-mail ou dans un tableau, il faudra ajouter un service d’envoi.

## Référencement

- `app/sitemap.js` : liste des pages (ajoutez-y toute nouvelle page).
- `app/robots.js` : autorise Google et indique le sitemap.
- Données structurées « Church » (nom, adresse, horaires) ajoutées automatiquement depuis `site.config.js`.
