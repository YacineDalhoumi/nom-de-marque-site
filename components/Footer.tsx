import Link from "next/link";
import { siteConfig } from "@/site.config";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

const columns = [
  {
    title: "La maison",
    links: [
      { label: "Notre histoire", href: "/notre-histoire" },
      { label: "Boutique", href: "/boutique" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Aide",
    links: [
      { label: "Livraison & retours", href: "/cgv#livraison" },
      { label: "Panier", href: "/panier" },
      { label: "Nous écrire", href: `mailto:${siteConfig.contact.email}` },
    ],
  },
  {
    title: "Informations",
    links: [
      { label: "Mentions légales", href: "/mentions-legales" },
      { label: "Conditions générales de vente", href: "/cgv" },
      { label: "Confidentialité", href: "/confidentialite" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-cream">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)] md:py-20">
        <div className="space-y-6">
          <Logo className="h-14" />
          <p className="max-w-xs text-sm leading-relaxed text-cream/60">
            Une maison de famille depuis {siteConfig.foundedYear}. {siteConfig.tagline}
          </p>
          <SocialLinks />
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="eyebrow mb-5 font-sans text-cream/50">{col.title}</h2>
            <ul className="space-y-3 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="container-page flex flex-col gap-2 border-t border-cream/10 py-6 text-xs text-cream/50 sm:flex-row sm:justify-between">
        <p>
          © {siteConfig.foundedYear} {siteConfig.name}. Tous droits réservés.
        </p>
        <p>
          Livraison offerte dès {siteConfig.shipping.freeFrom} € · Retours sous {siteConfig.shipping.returnDays} jours
        </p>
      </div>
    </footer>
  );
}
