# NOM DE MARQUE — site e-commerce

Site de prêt-à-porter classique, construit avec **Next.js 16** (App Router), **Tailwind CSS 4** et **TypeScript**.
Mobile d'abord, pages générées à l'avance (très rapides), SEO de base et accessibilité intégrés.

---

## 1. Lancer le site en local

Prérequis : [Node.js](https://nodejs.org) version 20.9 ou plus récente.

```bash
npm install        # une seule fois : installe les dépendances
npm run dev        # lance le site sur http://localhost:3000
```

Le site se recharge tout seul à chaque modification de fichier.
Pour tester la version de production : `npm run build` puis `npm start`.

---

## 2. Changer le nom, le slogan, les couleurs, les polices

**Tout est dans un seul fichier : `site.config.ts`** (à la racine).

| Je veux changer… | Où, dans `site.config.ts` |
| --- | --- |
| Le nom de la marque | `name: "NOM DE MARQUE"` |
| Le slogan / la phrase d'accroche | `slogan` et `tagline` |
| Les couleurs | bloc `colors` (cream, sand, ink, accent…) |
| Les polices | les deux appels `Cormorant_Garamond(...)` et `Manrope(...)` en haut du fichier |
| L'e-mail, le téléphone, l'adresse | bloc `contact` |
| Instagram, TikTok | bloc `social` |
| Prix et seuil de livraison offerte | bloc `shipping` |
| Les infos légales (SIRET, etc.) | bloc `legal` |
| L'adresse du site (pour Google) | `url` |

Le nom se met à jour partout : logo, onglets, pages légales, données Google, image de partage, icône d'onglet.

**Changer de police** : remplacez par exemple `Cormorant_Garamond` par `Playfair_Display` (dans l'`import` et dans
l'appel), en gardant `variable: "--font-serif"`. Les noms disponibles sont ceux de
[Google Fonts](https://fonts.google.com), avec des `_` à la place des espaces.

**Remplacer le logo texte par un vrai logo** : modifiez `components/Logo.tsx` (une balise `<Image src="/logo.svg" …/>`
à la place du texte). Pour l'icône d'onglet, déposez `app/icon.png` et supprimez `app/icon.tsx`.

### Vidéo d'ouverture

À l'arrivée sur le site, une vidéo plein écran se lance en haut de la page (sans le son, obligatoire pour la
lecture automatique sur téléphone ; une icône permet de l'activer). Dès que le visiteur fait défiler vers le bas, la
vidéo **se met en pause et reste figée en haut**, et le site remonte par-dessus comme un rideau. En revenant tout en
haut, la lecture reprend (depuis le début si elle était terminée). Le bouton « Entrer sur le site » fait défiler jusqu'au site. Sur ordinateur, la vidéo
portrait est centrée sur un fond flou. Elle disparaît dès qu'on change de page.

Réglages dans le bloc `intro` de `site.config.ts` :

- `enabled: false` pour la désactiver ;
- `frequency` : `"always"` (à chaque chargement de page, réglage actuel) ou `"session"` (une fois par visite) ;
- `homeOnly: true` pour ne la montrer qu'aux visiteurs qui arrivent par l'accueil (pas par un lien produit).

Pour changer de vidéo, remplacez `public/video/intro.mp4` (portrait, H.264, idéalement moins de 3 Mo) et
`public/video/intro-poster.jpg` (sa première image, affichée pendant le chargement). Pour compresser une vidéo :
`ffmpeg -i ma-video.mp4 -vf scale=720:-2 -c:v libx264 -crf 30 -c:a aac -b:a 80k -movflags +faststart intro.mp4`.

La vidéo est automatiquement sautée pour les robots de Google et pour les personnes qui ont demandé à leur téléphone
de réduire les animations.

---

## 3. Ajouter ou modifier un produit

Les produits sont dans **`data/products.ts`**.

1. Copiez un bloc `{ slug: "...", ... },` existant et collez-le à la fin de la liste `products`.
2. Changez au minimum :
   - `slug` : identifiant unique, en minuscules sans accents ni espaces (ex. `"chemise-rayee"`). Il devient l'adresse
     `/produit/chemise-rayee`.
   - `name` (prénom de la pièce), `type` (« Chemise oxford »), `category`, `price`.
   - `colors` (nom + code couleur hexadécimal pour la pastille), `sizes`.
   - `shortDescription`, `description`, `composition`, `details`, `fit`, `care`.
   - `sizeGuide` : `"hauts"`, `"bas"` ou `"unique"`.
3. Optionnel : `featured: true` (affiché sur l'accueil, 4 maximum), `isNew: true` (badge « Nouveau »),
   `soldOutSizes: ["XS"]` (tailles barrées).
4. Photos : déposez-les dans `public/images/products/` et indiquez leurs chemins dans `images`, par exemple
   `images: ["/images/products/chemise-rayee-1.jpg", "/images/products/chemise-rayee-2.jpg"]`.
   La 1re photo est la principale, **la 2e apparaît au survol** sur la boutique.

Le produit apparaît automatiquement dans la boutique, les filtres, le plan du site et Google.
Catégories : liste `categories` en haut du même fichier. Guide des tailles : `components/SizeGuide.tsx`.

### Remplacer les images provisoires

Les images actuelles sont des dessins provisoires. Pour mettre vos photos, **remplacez simplement les fichiers en
gardant le même nom** :

- `public/images/products/<slug>-1.jpg`, `-2.jpg`, `-3.jpg` : photos produits, **format portrait 4:5**
  (ex. 1600 × 2000 px).
- `public/images/editorial/` : `hero.jpg` (image d'ouverture, paysage, ex. 2400 × 1600), `collection.jpg`,
  `histoire.jpg`, `valeurs.jpg` (portrait 4:5), `atelier.jpg` (paysage), `cousin-1.jpg` à `cousin-4.jpg` (portraits 4:5).

Pas besoin de compresser vos photos : Next.js les redimensionne et les convertit (AVIF/WebP) automatiquement.
Envoyez-les en JPG de bonne qualité, idéalement moins de 3 Mo chacune.
Si une image ne change pas en local après remplacement, supprimez le dossier `.next/cache/images` et relancez.

`npm run placeholders` régénère les images provisoires manquantes (utile si vous ajoutez un produit sans photo).

---

## 4. Mettre le site en ligne (Vercel)

1. Créez un compte sur [github.com](https://github.com) et un dépôt (privé) ; envoyez-y ce dossier :
   ```bash
   git remote add origin https://github.com/<votre-compte>/<votre-depot>.git
   git push -u origin main
   ```
2. Sur [vercel.com](https://vercel.com), connectez-vous avec GitHub → **Add New… → Project** → choisissez le dépôt →
   **Deploy**. Aucun réglage n'est nécessaire, Vercel reconnaît Next.js.
3. Le site est en ligne en une minute sur une adresse `*.vercel.app`. Ensuite, **chaque `git push` met le site à jour**.
4. Nom de domaine : dans Vercel → **Settings → Domains**, ajoutez votre domaine et suivez les instructions DNS.
   Pensez à mettre la même adresse dans `url` de `site.config.ts`.

---

## 5. Paiement (Stripe ou Shopify)

Le panier fonctionne déjà dans le navigateur. Le bouton « Passer commande » appelle `lib/checkout.ts`, qui envoie le
panier à `app/api/checkout/route.ts`. Cette route **revérifie les prix côté serveur** puis :

- **sans clé Stripe** (aujourd'hui) : affiche « Le paiement en ligne ouvre très bientôt » avec votre e-mail ;
- **avec Stripe** : ajoutez la variable `STRIPE_SECRET_KEY` (Dashboard Stripe → Développeurs → Clés API) dans Vercel
  → Settings → Environment Variables. Le client est alors redirigé vers la page de paiement Stripe, puis revient sur
  `/panier/merci`. Faites d'abord vos essais avec une clé `sk_test_…`.
- **avec Shopify** : remplacez le contenu de `app/api/checkout/route.ts` par un appel à l'API Storefront (mutation
  `cartCreate`) qui renvoie `checkoutUrl`. Le reste du site ne change pas. Si vous passez à Shopify pour le catalogue,
  seul `data/products.ts` sera à remplacer par une lecture de l'API.

Le stock n'est pas géré : utilisez `soldOutSizes` pour barrer une taille.

---

## 6. Formulaires (contact et newsletter)

Les formulaires envoient les données à `app/api/contact` et `app/api/newsletter`. Ajoutez la variable
`FORMS_WEBHOOK_URL` (l'adresse d'un webhook n8n, Make ou Zapier) : chaque envoi y sera transmis en JSON
(`type: "contact"` ou `"newsletter"`), et vous pourrez le rediriger vers votre boîte mail, Brevo, Mailchimp, un Google
Sheet… Sans cette variable, les envois sont seulement visibles dans les logs Vercel.

---

## 7. À faire avant l'ouverture

- [ ] Choisir le nom et compléter `site.config.ts` (nom, url, contact, bloc `legal`).
- [ ] Remplacer les images provisoires par vos photos.
- [ ] Réexporter la vidéo d'ouverture **sans le filigrane Creatify** et remplacer `public/video/intro.mp4`.
- [ ] Compléter les prénoms et citations des cousins (`app/notre-histoire/page.tsx`, tableau `cousins`).
- [ ] Faire relire les pages légales (`app/mentions-legales`, `app/cgv`, `app/confidentialite`), compléter les `[ ]`.
- [ ] Brancher Stripe et le webhook des formulaires.
- [ ] Déclarer le site dans [Google Search Console](https://search.google.com/search-console) avec `/sitemap.xml`.

---

## Structure du projet

```
site.config.ts           Identité de la marque (nom, slogan, couleurs, polices, contact…)
data/products.ts         Catalogue produits et catégories
app/                     Pages (une page = un dossier avec page.tsx)
  page.tsx               Accueil
  boutique/              Boutique + filtres
  produit/[slug]/        Fiche produit
  notre-histoire/        Notre histoire
  contact/               Contact
  panier/                Panier (+ merci/ après paiement)
  mentions-legales/ cgv/ confidentialite/
  api/                   checkout, contact, newsletter (côté serveur)
  sitemap.ts robots.ts   SEO
  icon.tsx opengraph-image.tsx   Icône d'onglet et image de partage, générées depuis le nom
components/              Briques d'interface (en-tête, pied de page, carte produit…)
lib/                     Panier, paiement, formulaires, formats
public/images/           Photos
scripts/                 Générateur d'images provisoires
```
