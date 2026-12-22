/**
 * ─────────────────────────────────────────────────────────────
 *  CATALOGUE PRODUITS
 *  Pour ajouter un produit : copiez un bloc { … } existant,
 *  collez-le à la fin de la liste `products`, puis modifiez-le.
 *  Le `slug` doit être unique : c'est l'adresse de la page
 *  (ex. slug "sweat-love" → /produit/sweat-love).
 *  Les photos vont dans /public/images/products/.
 * ─────────────────────────────────────────────────────────────
 */

export type CategorySlug = "chemises" | "maille" | "pantalons" | "vestes" | "essentiels" | "ensembles" | "accessoires";

export const categories: { slug: CategorySlug; label: string }[] = [
  { slug: "chemises", label: "Chemises" },
  { slug: "maille", label: "Maille" },
  { slug: "pantalons", label: "Pantalons" },
  { slug: "vestes", label: "Vestes" },
  { slug: "essentiels", label: "T-shirts & sweats" },
  { slug: "ensembles", label: "Ensembles" },
  { slug: "accessoires", label: "Accessoires" },
];

export type ProductColor = {
  name: string;
  hex: string;
  /** Photos propres à ce coloris (facultatif) : la galerie change quand on choisit le coloris */
  images?: string[];
};

export type Product = {
  /** Identifiant unique, utilisé dans l'adresse de la page */
  slug: string;
  /** Nom de la pièce, affiché en grand : « Love » */
  name: string;
  /** Type de vêtement, affiché avant le nom : « Sweat » */
  type: string;
  category: CategorySlug;
  /** Prix TTC en euros */
  price: number;
  colors: ProductColor[];
  sizes: string[];
  /** Tailles épuisées (affichées barrées) */
  soldOutSizes?: string[];
  /** Photos : la 1re est la principale, la 2e apparaît au survol */
  images: string[];
  /** Une phrase pour la carte produit et le SEO */
  shortDescription: string;
  description: string;
  composition: string;
  details: string[];
  fit: string;
  care: string;
  /** Quel tableau du guide des tailles afficher */
  sizeGuide: "hauts" | "bas" | "unique";
  /** Mis en avant sur la page d'accueil */
  featured?: boolean;
  /** Badge « Nouveau » */
  isNew?: boolean;
};

export const products: Product[] = [
  {
    slug: "sweat-love",
    name: "Love",
    type: "Sweat",
    category: "essentiels",
    price: 79.99,
    colors: [
      {
        name: "Noir",
        hex: "#1A1918",
        images: ["/images/products/love-noir-1.jpg", "/images/products/love-noir-2.jpg"],
      },
      {
        name: "Blanc",
        hex: "#F1EDE4",
        images: ["/images/products/love-blanc-1.jpg", "/images/products/love-blanc-2.jpg"],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/products/love-noir-1.jpg", "/images/products/love-noir-2.jpg"],
    shortDescription: "Le sweat à capuche ample, avec un grand cœur d'étiquettes cousu dans le dos.",
    description:
      "Love, c'est notre première pièce, et elle parle de ce qui nous lie. Un sweat à capuche ample et doux, avec un petit carré brodé d'un cœur sur la poitrine. Dans le dos, des dizaines d'étiquettes cousues dessinent un grand cœur, comme des mots qu'on se laisse entre cousins.",
    composition: "70 % coton, 30 % polyester",
    details: [
      "Capuche, poche kangourou",
      "Patch cœur sur la poitrine",
      "Grand cœur d'étiquettes cousues dans le dos",
      "Bords côtes aux poignets et à la taille",
    ],
    fit: "Coupe ample, épaules tombantes. Prenez votre taille habituelle pour un tombé oversize, une taille en dessous pour un look plus ajusté.",
    care: "Lavage en machine à 30 °C, sur l'envers. Pas de sèche-linge, pour préserver les étiquettes cousues.",
    sizeGuide: "hauts",
    featured: true,
    isNew: true,
  },
  {
    slug: "longsleeve-arc",
    name: "Arc",
    type: "Longsleeve",
    category: "essentiels",
    price: 59.99,
    colors: [
      {
        name: "Blanc",
        hex: "#F1EFEA",
        images: ["/images/products/arc-blanc-1.jpg", "/images/products/arc-blanc-2.jpg"],
      },
      { name: "Noir", hex: "#1A1918", images: ["/images/products/arc-noir-1.jpg", "/images/products/arc-noir-2.jpg"] },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: ["/images/products/arc-blanc-1.jpg", "/images/products/arc-blanc-2.jpg"],
    shortDescription: "Le t-shirt manches longues avec l'Arc de Triomphe en relief dans le dos.",
    description:
      "Arc, c'est notre clin d'œil à Paris. Un t-shirt à manches longues, léger et souple, sobre de face avec un simple « Inspired by Paris. » sur la poitrine. Dans le dos, un grand Arc de Triomphe en relief, à l'effet bouclette, qu'on a envie de toucher.",
    composition: "95 % coton, 5 % Lycra",
    details: [
      "Col rond côtelé",
      "Manches longues, poignets côtelés",
      "Inscription « Inspired by Paris. » sur la poitrine",
      "Arc de Triomphe en relief, effet bouclette, dans le dos",
    ],
    fit: "Coupe ample, épaules tombantes. Prenez votre taille habituelle.",
    care: "Lavage en machine à 30 °C, sur l'envers. Pas de sèche-linge, ne pas repasser sur le motif.",
    sizeGuide: "hauts",
    featured: true,
    isNew: true,
  },
  {
    slug: "longsleeve-1974",
    name: "1974",
    type: "Longsleeve",
    category: "essentiels",
    price: 54.99,
    colors: [
      {
        name: "Noir",
        hex: "#1A1918",
        images: ["/images/products/1974-noir-1.jpg", "/images/products/1974-noir-2.jpg"],
      },
      {
        name: "Blanc",
        hex: "#EEEAE1",
        images: ["/images/products/1974-blanc-1.jpg", "/images/products/1974-blanc-2.jpg"],
      },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: ["/images/products/1974-noir-1.jpg", "/images/products/1974-noir-2.jpg"],
    shortDescription: "Le t-shirt manches longues avec « Paris 1974 » tagué à la bombe.",
    description:
      "1974, c'est Paris version graffiti. Un t-shirt à manches longues, léger et souple, avec « Paris 1974 » tagué en petit sur la poitrine et en grand dans le dos, coulures comprises. Simple à porter, impossible à ne pas remarquer.",
    composition: "95 % coton, 5 % Lycra",
    details: [
      "Col rond côtelé",
      "Manches longues",
      "« Paris 1974 » effet graffiti sur la poitrine",
      "Grand « Paris 1974 » effet graffiti dans le dos",
    ],
    fit: "Coupe droite, légèrement ample. Prenez votre taille habituelle.",
    care: "Lavage en machine à 30 °C, sur l'envers. Pas de sèche-linge, ne pas repasser sur l'imprimé.",
    sizeGuide: "hauts",
    featured: true,
    isNew: true,
  },
  {
    slug: "ensemble-etoile",
    name: "Étoile",
    type: "Ensemble",
    category: "ensembles",
    price: 99.99,
    colors: [
      {
        name: "Noir",
        hex: "#1A1918",
        images: [
          "/images/products/etoile-noir-1.jpg",
          "/images/products/etoile-noir-2.jpg",
          "/images/products/etoile-noir-3.jpg",
          "/images/products/etoile-noir-4.jpg",
          "/images/products/etoile-noir-5.jpg",
        ],
      },
      {
        name: "Gris",
        hex: "#CFD0CF",
        images: [
          "/images/products/etoile-gris-1.jpg",
          "/images/products/etoile-gris-2.jpg",
          "/images/products/etoile-gris-3.jpg",
          "/images/products/etoile-gris-4.jpg",
        ],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/products/etoile-noir-1.jpg", "/images/products/etoile-noir-2.jpg"],
    shortDescription: "L'ensemble haut manches longues et pantalon à bandes, avec sa double étoile en relief.",
    description:
      "Étoile, c'est l'ensemble qu'on enfile sans réfléchir et qui fait son effet. Un haut à manches longues et un pantalon droit assortis, rayés de bandes contrastées le long des bras et des jambes, avec une double étoile en relief sur la poitrine et sur la cuisse. Ensemble ou séparément, il se porte partout.",
    composition: "95 % coton, 5 % Lycra",
    details: [
      "Ensemble deux pièces : haut manches longues et pantalon",
      "Bandes contrastées le long des manches et des jambes",
      "Double étoile en relief sur la poitrine et sur la cuisse",
      "Pantalon à taille élastique avec cordon, poches latérales, jambe droite",
    ],
    fit: "Coupe ample, épaules tombantes, pantalon à jambe droite. Le haut et le pantalon sont de la même taille : prenez votre taille habituelle.",
    care: "Lavage en machine à 30 °C, sur l'envers. Pas de sèche-linge, ne pas repasser sur les étoiles.",
    sizeGuide: "hauts",
    featured: true,
    isNew: true,
  },
  {
    slug: "pull-xox",
    name: "XOX",
    type: "Pull",
    category: "maille",
    price: 74.99,
    colors: [
      { name: "Bleu", hex: "#2F6FD6", images: ["/images/products/xox-bleu-1.jpg", "/images/products/xox-bleu-2.jpg"] },
      { name: "Rose", hex: "#E7A6BA", images: ["/images/products/xox-rose-1.jpg", "/images/products/xox-rose-2.jpg"] },
      {
        name: "Beige",
        hex: "#D9CDB8",
        images: ["/images/products/xox-beige-1.jpg", "/images/products/xox-beige-2.jpg"],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/products/xox-bleu-1.jpg", "/images/products/xox-bleu-2.jpg"],
    shortDescription: "Le pull en maille duveteuse, avec un grand « XOX » tricoté sur la poitrine.",
    description:
      "XOX, c'est le pull qu'on remarque de loin. Une maille douce à poils longs, effet duveteux, et un grand « XOX » tricoté en couleur contrastée sur la poitrine. Le dos reste uni, pour laisser parler le devant.",
    composition: "50 % polyester, 50 % acrylique",
    details: [
      "Maille duveteuse à poils longs",
      "Motif « XOX » tricoté sur la poitrine, en couleur contrastée",
      "Col rond côtelé",
      "Bords côtes aux poignets et à la taille",
    ],
    fit: "Coupe ample, épaules tombantes. Prenez votre taille habituelle.",
    care: "Lavage à 30 °C, programme délicat, sur l'envers. Séchage à plat, pas de sèche-linge.",
    sizeGuide: "hauts",
    featured: true,
    isNew: true,
  },
];

/* ── Fonctions utilitaires (pas besoin de les modifier) ───────── */

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

/** Photos à afficher pour un coloris donné (photos du coloris si elles existent, sinon celles du produit). */
export function getColorImages(product: Product, colorName?: string) {
  return product.colors.find((c) => c.name === colorName)?.images ?? product.images;
}

/** Toutes les photos d'un produit, tous coloris confondus (pour le référencement). */
export function getAllImages(product: Product) {
  return [...new Set([...product.images, ...product.colors.flatMap((c) => c.images ?? [])])];
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured).slice(0, 4);
}

export function getRelatedProducts(product: Product, count = 4) {
  const sameCategory = products.filter((p) => p.slug !== product.slug && p.category === product.category);
  const others = products.filter((p) => p.slug !== product.slug && p.category !== product.category);
  return [...sameCategory, ...others].slice(0, count);
}

/** Catégories qui contiennent au moins un produit (les autres sont masquées) */
export function getActiveCategories() {
  return categories.filter((c) => products.some((p) => p.category === c.slug));
}

export function getCategoryLabel(slug: CategorySlug) {
  return categories.find((c) => c.slug === slug)?.label ?? slug;
}
