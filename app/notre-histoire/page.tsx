import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/site.config";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Notre histoire",
  description: `${siteConfig.name} est une marque de streetwear fondée par des cousins : l'esprit de famille, porté au quotidien.`,
  alternates: { canonical: "/notre-histoire" },
};

const values = [
  {
    title: "L'esprit de famille",
    text: "Chaque pièce est pensée à plusieurs. Si elle ne plaît pas à tous les cousins, elle ne sort pas.",
  },
  {
    title: "Le détail qui compte",
    text: "Un patch, une étiquette, une coupe : nos pièces restent simples, mais elles ont toujours quelque chose à raconter.",
  },
  {
    title: "Prendre notre temps",
    text: "Peu de pièces, sorties une à une. On préfère un sweat qu'on porte tout l'hiver à dix qu'on oublie.",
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
        commencer par leurs sweats.
      </PageHeader>

      <Reveal className="relative aspect-[4/3] w-full overflow-hidden bg-sand sm:aspect-[16/7]">
        <Image
          src="/images/editorial/histoire-bandeau.jpg"
          alt="Le Sweat Love porté en noir et en blanc"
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
            Nous avons grandi ensemble, entre les étés chez nos grands-parents et les sorties entre cousins. Les plus
            jeunes héritaient des sweats des plus grands, les baskets passaient de l&apos;un à l&apos;autre, et chacun
            finissait par piquer le style de l&apos;autre.
          </p>
          <p>
            Nous avons toujours aimé les mêmes vêtements : amples, confortables, avec un détail qui raconte quelque
            chose. Comme nous ne trouvions pas exactement ce que nous cherchions, nous avons décidé de le faire.
          </p>
          <p>
            En {siteConfig.foundedYear}, {siteConfig.name} est née : une marque de streetwear, pensée en famille, sans
            oublier d&apos;où nous venons.
          </p>
        </Reveal>
      </section>

      {/* ── Nos valeurs ────────────────────────────────── */}
      <section className="container-page grid gap-12 py-20 sm:py-28 md:grid-cols-2 md:gap-20">
        <Reveal className="relative hidden aspect-[4/5] overflow-hidden bg-sand md:block">
          <Image
            src="/images/editorial/histoire-valeurs.jpg"
            alt="Le Sweat Love blanc de dos, avec son grand cœur d'étiquettes cousues"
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
            Grandir à notre rythme, rester indépendants, garder un lien direct avec vous. Et dans vingt ans, que nos
            pièces se portent encore.
          </p>
          <Link href="/boutique" className="btn btn-light mt-12">
            Découvrir la collection
          </Link>
        </Reveal>
      </section>
    </>
  );
}
