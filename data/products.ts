/**
 * ─────────────────────────────────────────────────────────────
 *  CATALOGUE PRODUITS
 *  Pour ajouter un produit : copiez un bloc { … } existant,
 *  collez-le à la fin de la liste `products`, puis modifiez-le.
 *  Le `slug` doit être unique : c'est l'adresse de la page
 *  (ex. slug "armand" → /produit/armand).
 *  Les photos vont dans /public/images/products/.
 * ─────────────────────────────────────────────────────────────
 */

export type CategorySlug = "chemises" | "maille" | "pantalons" | "vestes" | "essentiels" | "accessoires";

export const categories: { slug: CategorySlug; label: string }[] = [
  { slug: "chemises", label: "Chemises" },
  { slug: "maille", label: "Maille" },
  { slug: "pantalons", label: "Pantalons" },
  { slug: "vestes", label: "Vestes" },
  { slug: "essentiels", label: "T-shirts & sweats" },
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
  /** Prénom de la pièce (chaque pièce porte le prénom d'un membre de la famille) */
  name: string;
  /** Type de vêtement, affiché avant le prénom : « Chemise oxford » */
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

const TOPS = ["XS", "S", "M", "L", "XL", "XXL"];
const BOTTOMS = ["38", "40", "42", "44", "46", "48"];

const img = (slug: string) => [
  `/images/products/${slug}-1.jpg`,
  `/images/products/${slug}-2.jpg`,
  `/images/products/${slug}-3.jpg`,
];

export const products: Product[] = [
  {
    slug: "sweat-love",
    name: "Love",
    type: "Sweat",
    category: "essentiels",
    price: 89, // ← prix provisoire, à ajuster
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
    sizes: TOPS,
    images: ["/images/products/love-noir-1.jpg", "/images/products/love-noir-2.jpg"],
    shortDescription: "Le sweat à capuche ample, avec un grand cœur d'étiquettes cousu dans le dos.",
    description:
      "Love, c'est notre première pièce, et elle parle de ce qui nous lie. Un sweat à capuche ample et doux, avec un petit carré brodé d'un cœur sur la poitrine. Dans le dos, des dizaines d'étiquettes cousues main dessinent un grand cœur, comme des mots qu'on se laisse entre cousins.",
    composition: "70 % coton, 30 % polyester",
    details: [
      "Capuche doublée, poche kangourou",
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
    slug: "armand",
    name: "Armand",
    type: "Chemise oxford",
    category: "chemises",
    price: 89,
    colors: [
      { name: "Blanc", hex: "#F2EFE8" },
      { name: "Bleu ciel", hex: "#B9CCDD" },
    ],
    sizes: TOPS,
    images: img("armand"),
    shortDescription: "La chemise de tous les jours, en oxford de coton épais.",
    description:
      "Armand, c'est la chemise que notre grand-père portait le dimanche comme le lundi. Un oxford de coton au tombé franc, un col boutonné qui tient sans raideur, une coupe droite qui se porte rentrée ou non. Elle se patine joliment au fil des lavages.",
    composition: "100 % coton oxford, 140 g/m²",
    details: [
      "Col boutonné, pied de col souple",
      "Boutons en nacre véritable",
      "Pli creux et patte de suspension au dos",
      "Confectionnée au Portugal",
    ],
    fit: "Coupe droite. Prenez votre taille habituelle.",
    care: "Lavage en machine à 30 °C, repassage à température moyenne.",
    sizeGuide: "hauts",
    featured: true,
  },
  {
    slug: "lucien",
    name: "Lucien",
    type: "Pull col rond",
    category: "maille",
    price: 129,
    colors: [
      { name: "Marine", hex: "#1F2838" },
      { name: "Écru", hex: "#EAE3D2" },
      { name: "Vert sapin", hex: "#2C4236" },
    ],
    sizes: TOPS,
    soldOutSizes: ["XS"],
    images: img("lucien"),
    shortDescription: "Un pull en laine mérinos, doux, chaud et sans manières.",
    description:
      "Lucien est notre pull d'hiver par excellence. Tricoté en jauge 12 dans une laine mérinos extra-fine, il est assez fin pour se glisser sous une veste et assez chaud pour s'en passer. Ses bords côtes resserrés gardent leur forme saison après saison.",
    composition: "100 % laine mérinos extra-fine, certifiée sans mulesing",
    details: [
      "Tricot jauge 12, finitions remaillées",
      "Bords côtes 2×2 aux poignets et à la taille",
      "Laine filée en Italie",
      "Tricoté au Portugal",
    ],
    fit: "Coupe classique, légèrement près du corps. Prenez votre taille habituelle.",
    care: "Lavage à la main ou programme laine à 30 °C, séchage à plat.",
    sizeGuide: "hauts",
    featured: true,
    isNew: true,
  },
  {
    slug: "marcel",
    name: "Marcel",
    type: "Chino",
    category: "pantalons",
    price: 99,
    colors: [
      { name: "Beige", hex: "#CDBB9A" },
      { name: "Marine", hex: "#232D3D" },
      { name: "Olive", hex: "#5E5D45" },
    ],
    sizes: BOTTOMS,
    images: img("marcel"),
    shortDescription: "Le chino droit en sergé de coton, ni trop large ni trop ajusté.",
    description:
      "Marcel est le pantalon qu'on ne remarque pas, parce qu'il va avec tout. Un sergé de coton dense, légèrement stretch pour le confort, une taille mi-haute et une jambe droite qui tombe juste sur la chaussure.",
    composition: "98 % coton, 2 % élasthanne, sergé 280 g/m²",
    details: [
      "Taille mi-haute, fermeture par braguette zippée",
      "Poches italiennes et poches passepoilées au dos",
      "Ourlet de 4 cm, facile à reprendre",
      "Confectionné au Portugal",
    ],
    fit: "Coupe droite. Si vous hésitez entre deux tailles, prenez la plus petite.",
    care: "Lavage en machine à 30 °C, sur l'envers.",
    sizeGuide: "bas",
    featured: true,
  },
  {
    slug: "jules",
    name: "Jules",
    type: "Polo en maille",
    category: "maille",
    price: 95,
    colors: [
      { name: "Écru", hex: "#E9E1CF" },
      { name: "Marine", hex: "#1F2838" },
      { name: "Terre", hex: "#8A5A44" },
    ],
    sizes: TOPS,
    images: img("jules"),
    shortDescription: "Un polo en maille de coton, à porter seul ou sous une veste.",
    description:
      "Jules a le col d'un polo et l'allure d'un pull fin. Sa maille de coton mercerisé lui donne un léger brillant et une tenue impeccable, du printemps aux premières fraîcheurs.",
    composition: "100 % coton mercerisé",
    details: [
      "Col polo tricoté, patte trois boutons",
      "Maille jersey fine, bords côtes",
      "Boutons en corozo",
      "Tricoté au Portugal",
    ],
    fit: "Coupe classique. Prenez votre taille habituelle.",
    care: "Lavage en machine à 30 °C, programme délicat, séchage à plat.",
    sizeGuide: "hauts",
    isNew: true,
  },
  {
    slug: "emile",
    name: "Émile",
    type: "Veste de travail",
    category: "vestes",
    price: 179,
    colors: [
      { name: "Bleu de travail", hex: "#2D3E57" },
      { name: "Écru", hex: "#E4DCC8" },
    ],
    sizes: TOPS,
    images: img("emile"),
    shortDescription: "La veste d'atelier réinterprétée, en moleskine de coton.",
    description:
      "Émile s'inspire des vestes d'atelier de nos arrière-grands-parents. Une moleskine de coton dense et douce, trois poches plaquées, des boutons en métal brut. Elle s'assouplit et prend votre forme avec le temps : c'est une veste qui se mérite et qui se garde.",
    composition: "100 % coton, moleskine 330 g/m²",
    details: [
      "Trois poches plaquées, dont une poche poitrine",
      "Boutons en métal patiné",
      "Coutures rabattues, finitions intérieures soignées",
      "Confectionnée au Portugal",
    ],
    fit: "Coupe droite, légèrement ample pour se porter sur un pull.",
    care: "Lavage en machine à 30 °C, sur l'envers. Ne pas sécher en machine.",
    sizeGuide: "hauts",
    featured: true,
  },
  {
    slug: "paul",
    name: "Paul",
    type: "T-shirt épais",
    category: "essentiels",
    price: 45,
    colors: [
      { name: "Blanc", hex: "#F2EFE8" },
      { name: "Écru", hex: "#E9E1CF" },
      { name: "Marine", hex: "#1F2838" },
      { name: "Noir", hex: "#1A1918" },
    ],
    sizes: TOPS,
    images: img("paul"),
    shortDescription: "Un t-shirt en jersey épais qui garde sa forme.",
    description:
      "Paul est notre t-shirt de base, et c'est justement pour ça qu'on l'a voulu irréprochable : un jersey de coton biologique de 240 g/m², un col côtelé qui ne se détend pas, une coupe légèrement structurée.",
    composition: "100 % coton biologique, jersey 240 g/m²",
    details: [
      "Col en bord côte resserré",
      "Coutures d'épaule renforcées",
      "Coton certifié GOTS",
      "Confectionné au Portugal",
    ],
    fit: "Coupe droite, légèrement ample. Prenez votre taille habituelle.",
    care: "Lavage en machine à 30 °C, sur l'envers.",
    sizeGuide: "hauts",
  },
  {
    slug: "leon",
    name: "Léon",
    type: "Cardigan",
    category: "maille",
    price: 149,
    colors: [
      { name: "Gris chiné", hex: "#8E8B86" },
      { name: "Camel", hex: "#B58C5E" },
    ],
    sizes: TOPS,
    images: img("leon"),
    shortDescription: "Le cardigan en laine d'agneau, enveloppant et sobre.",
    description:
      "Léon est la pièce qu'on emprunte et qu'on ne rend pas. Une laine d'agneau gonflante, une maille côtelée généreuse, cinq boutons et deux poches plaquées. Il se porte sur une chemise comme sur un t-shirt.",
    composition: "100 % laine d'agneau",
    details: [
      "Maille côtes anglaises",
      "Cinq boutons en corozo, deux poches plaquées",
      "Laine filée en Écosse",
      "Tricoté au Portugal",
    ],
    fit: "Coupe confortable. Prenez votre taille habituelle.",
    care: "Lavage à la main à froid, séchage à plat.",
    sizeGuide: "hauts",
    isNew: true,
  },
  {
    slug: "baptiste",
    name: "Baptiste",
    type: "Chemise en lin",
    category: "chemises",
    price: 95,
    colors: [
      { name: "Blanc", hex: "#F2EFE8" },
      { name: "Sable", hex: "#D9CBB2" },
      { name: "Bleu", hex: "#8FA6BD" },
    ],
    sizes: TOPS,
    soldOutSizes: ["XXL"],
    images: img("baptiste"),
    shortDescription: "Une chemise en lin lavé, légère et naturellement froissée.",
    description:
      "Baptiste est née des étés passés ensemble chez nos grands-parents. Un lin lavé, souple dès le premier jour, un col classique et des manches qui se retroussent sans façon. Le froissé fait partie de son charme.",
    composition: "100 % lin européen lavé",
    details: [
      "Col classique, boutons en nacre",
      "Poche poitrine",
      "Lin cultivé en Normandie",
      "Confectionnée au Portugal",
    ],
    fit: "Coupe droite, légèrement ample.",
    care: "Lavage en machine à 30 °C. Repassage facultatif.",
    sizeGuide: "hauts",
  },
  {
    slug: "henri",
    name: "Henri",
    type: "Sweat col rond",
    category: "essentiels",
    price: 89,
    colors: [
      { name: "Gris chiné", hex: "#A8A6A1" },
      { name: "Marine", hex: "#1F2838" },
      { name: "Vert sapin", hex: "#2C4236" },
    ],
    sizes: TOPS,
    images: img("henri"),
    shortDescription: "Le sweat en molleton épais, pour le week-end et au-delà.",
    description:
      "Henri, c'est le sweat des dimanches en famille. Un molleton gratté de 400 g/m², chaud et souple, des empiècements côtelés et une coupe nette qui le rend présentable en toutes circonstances.",
    composition: "100 % coton biologique, molleton gratté 400 g/m²",
    details: [
      "Empiècement en V sous le col",
      "Bords côtes épais aux poignets et à la taille",
      "Coton certifié GOTS",
      "Confectionné au Portugal",
    ],
    fit: "Coupe droite. Prenez votre taille habituelle.",
    care: "Lavage en machine à 30 °C, sur l'envers.",
    sizeGuide: "hauts",
  },
  {
    slug: "gustave",
    name: "Gustave",
    type: "Pantalon en flanelle",
    category: "pantalons",
    price: 139,
    colors: [
      { name: "Anthracite", hex: "#4A4A4C" },
      { name: "Brun", hex: "#5B4636" },
    ],
    sizes: BOTTOMS,
    images: img("gustave"),
    shortDescription: "Un pantalon à pinces en flanelle de laine, pour l'hiver.",
    description:
      "Gustave a l'élégance discrète des pantalons de costume, sans la raideur. Une flanelle de laine tissée en Italie, une pince simple, une jambe légèrement fuselée. Il habille un pull comme une chemise.",
    composition: "90 % laine, 10 % cachemire, flanelle 320 g/m²",
    details: [
      "Pince simple, taille haute",
      "Pattes de serrage latérales",
      "Tissu tissé en Italie",
      "Confectionné au Portugal",
    ],
    fit: "Coupe droite, légèrement fuselée. Prenez votre taille habituelle.",
    care: "Nettoyage à sec recommandé.",
    sizeGuide: "bas",
  },
  {
    slug: "victor",
    name: "Victor",
    type: "Surchemise",
    category: "vestes",
    price: 119,
    colors: [
      { name: "Tabac", hex: "#6D4C35" },
      { name: "Vert sapin", hex: "#2C4236" },
    ],
    sizes: TOPS,
    images: img("victor"),
    shortDescription: "Entre la chemise et la veste, en flanelle de coton brossé.",
    description:
      "Victor se porte comme une veste légère en mi-saison et comme une chemise chaude en hiver. Une flanelle de coton épaisse et brossée, deux poches à rabat et des boutons pression.",
    composition: "100 % coton, flanelle brossée 300 g/m²",
    details: [
      "Deux poches poitrine à rabat",
      "Boutons pression en métal",
      "Empiècement dos",
      "Confectionnée au Portugal",
    ],
    fit: "Coupe droite, à porter ouverte sur un t-shirt ou un pull.",
    care: "Lavage en machine à 30 °C.",
    sizeGuide: "hauts",
  },
  {
    slug: "simone",
    name: "Simone",
    type: "Écharpe en laine",
    category: "accessoires",
    price: 69,
    colors: [
      { name: "Camel", hex: "#B58C5E" },
      { name: "Bordeaux", hex: "#6B2B32" },
      { name: "Gris chiné", hex: "#8E8B86" },
    ],
    sizes: ["Taille unique"],
    images: img("simone"),
    shortDescription: "Une écharpe en laine d'agneau, longue et généreuse.",
    description:
      "Simone porte le prénom de notre grand-mère, qui en tricotait une pour chacun de ses petits-enfants chaque hiver. La nôtre est tissée dans une laine d'agneau très douce et finie par de courtes franges.",
    composition: "100 % laine d'agneau",
    details: ["Dimensions : 180 × 30 cm", "Franges de 5 cm", "Tissée en Écosse"],
    fit: "Taille unique.",
    care: "Lavage à la main à froid, séchage à plat.",
    sizeGuide: "unique",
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

export function getCategoryLabel(slug: CategorySlug) {
  return categories.find((c) => c.slug === slug)?.label ?? slug;
}
