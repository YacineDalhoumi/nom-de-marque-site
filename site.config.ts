/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURATION DE LA MARQUE
 *  Tout ce qui définit l'identité du site se change ici :
 *  nom, slogan, couleurs, polices, réseaux sociaux, livraison…
 * ─────────────────────────────────────────────────────────────
 */
import { Cormorant_Garamond, Manrope } from "next/font/google";

/* ── 1. Polices ───────────────────────────────────────────────
 * Pour changer de police : remplacez le nom importé ci-dessus
 * (ex. `Playfair_Display` à la place de `Cormorant_Garamond`)
 * et dans l'appel ci-dessous. Liste : https://fonts.google.com
 * Gardez les options `variable` telles quelles.
 */
export const serifFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const sansFont = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

/* ── 2. Identité, couleurs, contenu ─────────────────────────── */
export const siteConfig = {
  /** Nom de la marque (titres d'onglets, SEO, mentions légales…) */
  name: "Maison Saint-Louis Paris",
  /**
   * Logo : fichier SVG dans /public/brand/. Il est affiché en « masque » :
   * sa couleur s'adapte au fond (noir sur clair, crème sur la vidéo et le pied de page).
   * `ratio` = largeur ÷ hauteur du logo (à ajuster si vous changez de fichier).
   */
  logo: { src: "/brand/logo.svg", ratio: 4531 / 1371 },
  /** Initiales de l'icône d'onglet */
  monogram: "SL",
  /** Slogan affiché sur la grande image d'accueil */
  slogan: "Des vêtements qu'on se transmet.",
  /** Phrase courte sous le slogan */
  tagline: "Prêt-à-porter classique, pensé en famille et fait pour durer.",
  /** Description utilisée par Google et les réseaux sociaux */
  description:
    "Maison de prêt-à-porter fondée par une famille de cousins. Chemises, maille, pantalons et vestes classiques, sobres et durables.",
  /** Adresse du site une fois en ligne (sans « / » final) */
  url: "https://www.maisonsaintlouis.fr", // adresse provisoire, à confirmer
  /** Année de création, affichée dans « Notre histoire » et le pied de page */
  foundedYear: 2026,
  locale: "fr_FR",

  /**
   * Palette. Chaque couleur est utilisée partout via Tailwind :
   * bg-cream, bg-sand, text-ink, text-accent, etc.
   */
  colors: {
    cream: "#F6F3EE", // fond principal (blanc cassé)
    sand: "#E6DDCE", // blocs secondaires (beige / sable)
    stone: "#B9AD99", // bordures, traits fins
    ink: "#151413", // texte et boutons (noir profond)
    muted: "#625C55", // texte secondaire
    accent: "#24382E", // couleur d'accent discrète (vert sapin)
    // Variante bleu marine : accent: "#1E2A3A",
  },

  contact: {
    email: "bonjour@maisonsaintlouis.fr", // à confirmer
    phone: "+33 1 23 45 67 89",
    address: "12 rue de la Maison, 75003 Paris",
    hours: "Du lundi au vendredi, de 9 h 30 à 18 h",
  },

  social: {
    instagram: "https://www.instagram.com/maisonsaintlouis", // à vérifier
    tiktok: "https://www.tiktok.com/@maisonsaintlouis", // à vérifier
  },

  /** Règles de livraison affichées et appliquées dans le panier */
  shipping: {
    currency: "EUR",
    standardPrice: 6, // en euros
    freeFrom: 150, // livraison offerte à partir de ce montant
    delay: "2 à 4 jours ouvrés",
    returnDays: 30,
  },

  /** Société éditrice (pages légales) : à compléter */
  legal: {
    company: "Maison Saint-Louis SAS", // raison sociale à confirmer
    capital: "[capital social] €",
    rcs: "RCS Paris [numéro]",
    siret: "[SIRET]",
    vat: "FR[numéro de TVA]",
    director: "[Prénom Nom], président",
    host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
  },

  /**
   * Promotion affichée dans le bandeau du haut et appliquée automatiquement
   * au panier et au paiement. Elle s'arrête toute seule à la date `endsAt`.
   * Pour la couper avant : enabled: false.
   */
  promo: {
    enabled: true,
    percent: 10,
    /** Nom affiché dans le panier */
    name: "Offre de lancement",
    /** Texte du bandeau */
    banner: "Offre de lancement : −10 % sur tout le site jusqu'au 31 décembre",
    /** Fin de l'offre (heure de Paris) */
    endsAt: "2026-12-31T23:59:59+01:00",
  },

  /** Menu principal */
  nav: [
    { label: "Boutique", href: "/boutique" },
    { label: "Notre histoire", href: "/notre-histoire" },
    { label: "Contact", href: "/contact" },
  ],

  /**
   * Vidéo d'ouverture, affichée avant d'entrer sur le site.
   * Pour la changer : remplacez public/video/intro.mp4 (format portrait
   * conseillé, moins de 3 Mo) et intro-poster.jpg (sa première image).
   */
  intro: {
    enabled: true, // false pour la désactiver
    video: "/video/intro.mp4",
    poster: "/video/intro-poster.jpg",
    /** "session" : une fois par visite · "always" : à chaque chargement de page */
    frequency: "always" as "session" | "always",
    /** true : seulement quand on arrive par la page d'accueil */
    homeOnly: false,
  },
} as const;

export type SiteConfig = typeof siteConfig;
