import Image, { getImageProps } from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { getActiveCategories, getFeaturedProducts } from "@/data/products";
import { ProductGrid } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ArrowIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Liens vers les catégories qui ont des produits
const collectionLinks = getActiveCategories().map((c) => ({ label: c.label, href: `/boutique?categorie=${c.slug}` }));

const promises = [
  {
    title: `Livraison en ${siteConfig.shipping.delay}`,
    text: `Offerte dès ${siteConfig.shipping.freeFrom} € d'achat.`,
  },
  {
    title: `Retours sous ${siteConfig.shipping.returnDays} jours`,
    text: "Simples et gratuits, si la taille ne vous va pas.",
  },
  {
    title: "Une marque de famille",
    text: "Derrière chaque commande, il y a l'un de nous. On répond à tous vos messages.",
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts();

  // Image d'ouverture : deux photos côte à côte sur ordinateur, une seule en portrait sur mobile
  const heroAlt = "Le Sweat Love, porté";
  const {
    props: { srcSet: heroDesktop },
  } = getImageProps({ alt: heroAlt, fill: true, sizes: "100vw", src: "/images/editorial/ouverture-ordi.jpg" });
  const {
    props: { srcSet: heroMobile, ...heroImg },
  } = getImageProps({
    alt: heroAlt,
    fill: true,
    sizes: "100vw",
    fetchPriority: "high",
    src: "/images/editorial/ouverture-mobile.jpg",
  });

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ClothingStore",
          name: siteConfig.name,
          url: siteConfig.url,
          description: siteConfig.description,
          email: siteConfig.contact.email,
          sameAs: [siteConfig.social.instagram, siteConfig.social.tiktok],
        }}
      />

      {/* ── 1. Ouverture ─────────────────────────────────── */}
      <section className="relative h-[calc(100svh-6rem)] min-h-[560px] overflow-hidden bg-accent sm:h-[calc(100svh-7.5rem)]">
        <picture>
          <source media="(min-width: 768px)" srcSet={heroDesktop} />
          <img
            {...heroImg}
            srcSet={heroMobile}
            alt={heroAlt}
            className="animate-hero object-cover object-[50%_30%] md:object-[50%_25%]"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent md:bg-gradient-to-r md:from-ink/75 md:via-ink/30" />
        <div className="container-page relative flex h-full flex-col justify-end pb-14 text-cream sm:pb-20">
          <p className="eyebrow animate-fade-in mb-5 text-cream/80">Première collection</p>
          <h1 className="animate-fade-in max-w-3xl text-[2.9rem] leading-[1] [animation-delay:200ms] sm:text-7xl lg:text-8xl">
            {siteConfig.slogan}
          </h1>
          <p className="animate-fade-in mt-5 max-w-md text-[0.95rem] leading-relaxed text-cream/85 [animation-delay:400ms]">
            {siteConfig.tagline}
          </p>
          <div className="animate-fade-in mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 [animation-delay:600ms]">
            <Link href="/boutique" className="btn btn-light">
              Découvrir la collection
            </Link>
            <Link href="/notre-histoire" className="link-underline text-[0.72rem] uppercase tracking-label">
              Notre histoire
            </Link>
          </div>
        </div>
      </section>

      {/* ── 2. La collection ─────────────────────────────── */}
      <section className="container-page grid items-center gap-10 py-20 sm:py-28 md:grid-cols-2 md:gap-16 lg:gap-24">
        <Reveal className="relative aspect-[4/5] overflow-hidden bg-sand">
          <Image
            src="/images/editorial/accueil-collection.jpg"
            alt="Le Sweat Love blanc de dos, avec son grand cœur d'étiquettes cousues"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </Reveal>
        <Reveal delay={150} className="md:max-w-md">
          <p className="eyebrow mb-5 text-muted">La collection</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl">Tout a commencé avec un sweat</h2>
          <p className="mt-6 leading-relaxed text-muted">
            Love, notre première pièce, porte dans le dos un grand cœur d&apos;étiquettes cousues : des mots qu&apos;on
            se laisse entre cousins. Les prochaines pièces arriveront une à une, sans se presser.
          </p>
          <ul className="mt-10 border-t border-stone/50">
            {collectionLinks.map((l) => (
              <li key={l.href} className="border-b border-stone/50">
                <Link
                  href={l.href}
                  className="group flex items-center justify-between py-4 font-serif text-2xl transition-colors hover:text-accent"
                >
                  {l.label}
                  <ArrowIcon className="transition-transform duration-500 ease-soft group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ── 3. Notre histoire (court) ────────────────────── */}
      <section className="bg-sand">
        <div className="container-page grid items-center gap-10 py-20 sm:py-28 md:grid-cols-2 md:gap-16 lg:gap-24">
          <Reveal className="order-2 md:order-1 md:max-w-md md:justify-self-end">
            <p className="eyebrow mb-5 text-muted">Notre histoire</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl">Une affaire de famille</h2>
            <p className="mt-6 leading-relaxed text-ink/80">
              Nous sommes cousins. Nous avons grandi ensemble, piqué les sweats des plus grands et copié le style les
              uns des autres. {siteConfig.name} est née de cette idée simple : créer ensemble les vêtements qu&apos;on a
              envie de porter, et de se passer.
            </p>
            <p className="mt-6 font-serif text-2xl italic leading-snug text-accent">
              « Ce qu&apos;on porte ensemble, on finit par se le transmettre. »
            </p>
            <Link href="/notre-histoire" className="btn btn-outline mt-10">
              Lire notre histoire
            </Link>
          </Reveal>
          <Reveal delay={150} className="relative order-1 aspect-[4/5] overflow-hidden md:order-2">
            <Image
              src="/images/editorial/accueil-histoire.jpg"
              alt="Le Sweat Love noir, porté de face"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* ── 4. Sélection ─────────────────────────────────── */}
      <section className="container-page py-20 sm:py-28">
        <Reveal className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-4 text-muted">Sélection</p>
            <h2 className="text-4xl sm:text-5xl">Nos essentiels</h2>
          </div>
          <Link href="/boutique" className="link-underline text-[0.72rem] uppercase tracking-label">
            Voir toute la boutique
          </Link>
        </Reveal>
        <Reveal delay={100}>
          <ProductGrid products={featured} />
        </Reveal>
      </section>

      {/* ── 5. Nos engagements ───────────────────────────── */}
      <section className="border-y border-stone/40">
        <ul className="container-page grid gap-10 py-14 text-center sm:grid-cols-3 sm:gap-8">
          {promises.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 120}>
              <h3 className="font-serif text-2xl">{p.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ── 6. Newsletter ────────────────────────────────── */}
      <section className="container-page py-20 sm:py-28">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="eyebrow mb-5 text-muted">La lettre de famille</p>
          <h2 className="text-4xl sm:text-5xl">Restons en contact</h2>
          <p className="mb-10 mt-5 leading-relaxed text-muted">
            Une lettre par mois, pas davantage : les nouvelles pièces, les coulisses et quelques histoires de famille.
          </p>
          <NewsletterForm />
          <p className="mt-4 text-xs text-muted">
            Désinscription en un clic. Voir notre{" "}
            <Link href="/confidentialite" className="underline underline-offset-2">
              politique de confidentialité
            </Link>
            .
          </p>
        </Reveal>
      </section>
    </>
  );
}
