import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/site.config";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Notre histoire",
  description: `${siteConfig.name} est une maison fondée par des cousins : une histoire de transmission, d'esprit de famille et de vêtements faits pour durer.`,
  alternates: { canonical: "/notre-histoire" },
};

/** Les cousins : remplacez prénoms, rôles, citations et photos. */
const cousins = [
  {
    name: "[Prénom]",
    role: "Le dessin et les matières",
    quote: "Je dessine des vêtements que j'aurais aimé trouver dans l'armoire de mon grand-père.",
    image: "/images/editorial/cousin-1.jpg",
  },
  {
    name: "[Prénom]",
    role: "Les ateliers",
    quote: "Je passe mes semaines au Portugal, entre les métiers à tricoter et les tables de coupe.",
    image: "/images/editorial/cousin-2.jpg",
  },
  {
    name: "[Prénom]",
    role: "La maison et vous",
    quote: "Je réponds à chacun de vos messages comme on répond à une lettre de famille.",
    image: "/images/editorial/cousin-3.jpg",
  },
  {
    name: "[Prénom]",
    role: "Les comptes et la logistique",
    quote: "Quelqu'un devait bien vérifier que tout arrive à l'heure. C'est moi.",
    image: "/images/editorial/cousin-4.jpg",
  },
];

const values = [
  {
    title: "La transmission",
    text: "Nous faisons des vêtements qu'on garde longtemps et qu'on finit par donner. C'est notre manière de mesurer la qualité.",
  },
  {
    title: "Le juste nécessaire",
    text: "Une collection courte, renouvelée lentement. Pas de soldes permanentes, pas de nouveautés chaque semaine : des pièces justes, au juste prix.",
  },
  {
    title: "Le savoir-faire",
    text: "Des matières naturelles choisies une à une, et des ateliers familiaux au Portugal avec qui nous travaillons main dans la main.",
  },
  {
    title: "La proximité",
    text: "Derrière chaque commande, il y a l'un de nous. On vous répond, on vous conseille, on reprend ce qui ne vous va pas.",
  },
];

export default function StoryPage() {
  return (
    <>
      <PageHeader eyebrow="Notre histoire" title="Une affaire de famille">
        {siteConfig.name} est née autour d&apos;une grande table de famille, entre cousins qui partageaient déjà tout, à
        commencer par leurs pulls.
      </PageHeader>

      <Reveal className="relative aspect-[4/3] w-full overflow-hidden bg-sand sm:aspect-[16/7]">
        <Image
          src="/images/editorial/atelier.jpg"
          alt="Bobines de fil de laine dans les couleurs de la collection"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
      </Reveal>

      {/* ── La famille ─────────────────────────────────── */}
      <section className="container-page grid gap-10 py-20 sm:py-28 md:grid-cols-[1fr_1.3fr] md:gap-20">
        <Reveal>
          <p className="eyebrow mb-5 text-muted">La famille</p>
          <h2 className="text-4xl sm:text-5xl">Des cousins, une maison</h2>
        </Reveal>
        <Reveal delay={150} className="space-y-5 leading-relaxed text-ink/80">
          <p>
            Nous avons grandi ensemble, l&apos;été, dans la maison de nos grands-parents. Les plus jeunes héritaient des
            pulls des plus grands, les chemises passaient d&apos;un cousin à l&apos;autre, et la veste de travail de
            notre arrière-grand-père a fini par faire le tour de toute la famille.
          </p>
          <p>
            Ces vêtements-là avaient une chose en commun : ils étaient faits pour durer. Simples, bien coupés, dans de
            belles matières. Des années plus tard, nous ne trouvions plus d&apos;équivalent sans tomber dans le luxe ou
            dans la mode jetable.
          </p>
          <p>
            En {siteConfig.foundedYear}, nous avons décidé de les faire nous-mêmes. Chaque pièce porte le prénom de
            l&apos;un des nôtres : Armand, Lucien, Simone… C&apos;est notre façon de rappeler d&apos;où nous venons.
          </p>
        </Reveal>
      </section>

      {/* ── Les cousins ────────────────────────────────── */}
      <section className="bg-sand py-20 sm:py-28">
        <div className="container-page">
          <Reveal className="mb-14 text-center">
            <p className="eyebrow mb-5 text-muted">Les fondateurs</p>
            <h2 className="text-4xl sm:text-5xl">Les cousins</h2>
          </Reveal>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
            {cousins.map((c, i) => (
              <Reveal as="li" key={c.image} delay={i * 100}>
                <div className="relative aspect-[4/5] overflow-hidden bg-cream">
                  <Image
                    src={c.image}
                    alt={`Portrait de ${c.name}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-5 text-2xl">{c.name}</h3>
                <p className="eyebrow mt-1 text-muted">{c.role}</p>
                <p className="mt-3 font-serif text-lg italic leading-snug text-ink/80">« {c.quote} »</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Nos valeurs ────────────────────────────────── */}
      <section className="container-page grid gap-12 py-20 sm:py-28 md:grid-cols-2 md:gap-20">
        <Reveal className="relative hidden aspect-[4/5] overflow-hidden bg-sand md:block">
          <Image
            src="/images/editorial/valeurs.jpg"
            alt="Chemise bleu ciel posée sur un chino beige"
            fill
            sizes="50vw"
            className="object-cover"
          />
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow mb-5 text-muted">Nos valeurs</p>
            <h2 className="text-4xl sm:text-5xl">Ce qui nous tient à cœur</h2>
          </Reveal>
          <ol className="mt-10 border-t border-stone/50">
            {values.map((v, i) => (
              <Reveal
                as="li"
                key={v.title}
                delay={i * 80}
                className="grid grid-cols-[3rem_1fr] border-b border-stone/50 py-7"
              >
                <span className="font-serif text-lg text-muted">0{i + 1}</span>
                <div>
                  <h3 className="text-2xl sm:text-3xl">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Notre vision ───────────────────────────────── */}
      <section className="bg-accent text-cream">
        <Reveal className="container-page mx-auto max-w-4xl py-24 text-center sm:py-32">
          <p className="eyebrow mb-8 text-cream/60">Notre vision</p>
          <blockquote className="font-serif text-3xl italic leading-snug sm:text-5xl">
            « Faire des vêtements que nos enfants auront envie de nous emprunter. »
          </blockquote>
          <p className="mx-auto mt-8 max-w-xl leading-relaxed text-cream/75">
            Grandir lentement, rester indépendants, garder un lien direct avec les ateliers et avec vous. Et dans vingt
            ans, que nos pièces se transmettent encore.
          </p>
          <Link href="/boutique" className="btn btn-light mt-12">
            Découvrir la collection
          </Link>
        </Reveal>
      </section>
    </>
  );
}
