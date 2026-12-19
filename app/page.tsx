import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { getFeaturedProducts } from "@/data/products";
import { ProductGrid } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ArrowIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const collectionLinks = [
  { label: "Chemises", href: "/boutique?categorie=chemises" },
  { label: "Maille", href: "/boutique?categorie=maille" },
  { label: "Pantalons", href: "/boutique?categorie=pantalons" },
  { label: "Vestes", href: "/boutique?categorie=vestes" },
];

const promises = [
  { title: "Des matières naturelles", text: "Laine mérinos, coton biologique, lin européen : choisies pour durer." },
  { title: "Fabriqué au Portugal", text: "Dans des ateliers familiaux que nous connaissons par leur prénom." },
  {
    title: `Retours sous ${siteConfig.shipping.returnDays} jours`,
    text: `Livraison offerte dès ${siteConfig.shipping.freeFrom} €, retours simples et gratuits.`,
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts();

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
        <Image
          src="/images/editorial/hero.jpg"
          alt="Veste de travail écrue et pull marine posés à plat"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="animate-hero object-cover object-[88%_50%] md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent md:bg-gradient-to-r md:from-ink/50 md:via-ink/10" />
        <div className="container-page relative flex h-full flex-col justify-end pb-14 text-cream sm:pb-20">
          <p className="eyebrow animate-fade-in mb-5 text-cream/80">Collection Hiver {siteConfig.foundedYear}</p>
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
            src="/images/editorial/collection.jpg"
            alt="Pile de pulls pliés dans les couleurs de la collection"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </Reveal>
        <Reveal delay={150} className="md:max-w-md">
          <p className="eyebrow mb-5 text-muted">La collection</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl">Les pièces de toujours</h2>
          <p className="mt-6 leading-relaxed text-muted">
            Une chemise qu&apos;on reprend chaque matin, un pull qu&apos;on prête à son frère, un pantalon qui va avec
            tout. Notre collection est courte, et c&apos;est voulu : nous préférons quelques pièces justes à une
            garde-robe de passage.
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
              Nous sommes cousins. Nous avons grandi dans la même maison de vacances, porté les pulls des aînés et
              hérité des vestes de nos grands-pères. {siteConfig.name} est née de cette idée simple : faire des
              vêtements assez bien pensés pour qu&apos;on ait envie de se les transmettre.
            </p>
            <p className="mt-6 font-serif text-2xl italic leading-snug text-accent">
              « Chaque pièce porte le prénom de l&apos;un des nôtres. »
            </p>
            <Link href="/notre-histoire" className="btn btn-outline mt-10">
              Lire notre histoire
            </Link>
          </Reveal>
          <Reveal delay={150} className="relative order-1 aspect-[4/5] overflow-hidden md:order-2">
            <Image
              src="/images/editorial/histoire.jpg"
              alt="Quatre vêtements suspendus côte à côte sur un portant"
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
            Une lettre par mois, pas davantage : les nouvelles pièces, les coulisses des ateliers et quelques histoires
            de famille.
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
