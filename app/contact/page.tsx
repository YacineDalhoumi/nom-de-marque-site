import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { SocialLinks } from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "Contact",
  description: `Une question sur une taille, une commande ou un échange ? Écrivez à ${siteConfig.name}, nous vous répondons sous 48 heures.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Écrivez-nous">
        Une question sur une taille, une commande, un échange ? Nous lisons chaque message et vous répondons nous-mêmes,
        sous 48 heures ouvrées.
      </PageHeader>

      <div className="container-page grid gap-16 pb-28 md:grid-cols-[1fr_1.6fr] md:gap-24">
        <aside className="space-y-10 text-[0.95rem]">
          <div>
            <h2 className="eyebrow mb-3 font-sans text-muted">Par e-mail</h2>
            <a href={`mailto:${siteConfig.contact.email}`} className="link-underline font-serif text-2xl">
              {siteConfig.contact.email}
            </a>
          </div>
          <div>
            <h2 className="eyebrow mb-3 font-sans text-muted">Par téléphone</h2>
            <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="link-underline">
              {siteConfig.contact.phone}
            </a>
            <p className="mt-1 text-sm text-muted">{siteConfig.contact.hours}</p>
          </div>
          <div>
            <h2 className="eyebrow mb-3 font-sans text-muted">Notre adresse</h2>
            <address className="not-italic">{siteConfig.contact.address}</address>
          </div>
          <div>
            <h2 className="eyebrow mb-4 font-sans text-muted">Suivez-nous</h2>
            <SocialLinks withLabels className="flex-col items-start gap-3" />
          </div>
        </aside>

        <ContactForm />
      </div>
    </>
  );
}
