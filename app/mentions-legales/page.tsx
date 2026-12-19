import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Mentions légales",
  alternates: { canonical: "/mentions-legales" },
};

export default function LegalNoticePage() {
  const { legal, contact } = siteConfig;
  return (
    <LegalPage title="Mentions légales" updated="[date]">
      <h2>Éditeur du site</h2>
      <p>
        Le site {siteConfig.url.replace("https://", "")} est édité par {legal.company}, société par actions simplifiée
        au capital de {legal.capital}, immatriculée au {legal.rcs}, SIRET {legal.siret}, numéro de TVA
        intracommunautaire {legal.vat}.
      </p>
      <p>
        Siège social : {contact.address}
        <br />
        E-mail : {contact.email} · Téléphone : {contact.phone}
      </p>
      <p>Directeur de la publication : {legal.director}.</p>

      <h2>Hébergement</h2>
      <p>{legal.host}.</p>

      <h2>Propriété intellectuelle</h2>
      <p>
        L&apos;ensemble des contenus de ce site (textes, photographies, logos, dessins) est la propriété de{" "}
        {legal.company} ou de ses partenaires. Toute reproduction, totale ou partielle, sans autorisation écrite
        préalable est interdite.
      </p>

      <h2>Données personnelles</h2>
      <p>
        Le traitement de vos données personnelles est décrit dans notre{" "}
        <a href="/confidentialite">politique de confidentialité</a>.
      </p>

      <h2>Crédits</h2>
      <p>Photographies : [nom du ou de la photographe]. Conception du site : [à compléter].</p>
    </LegalPage>
  );
}
