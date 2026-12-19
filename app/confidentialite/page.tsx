import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  alternates: { canonical: "/confidentialite" },
};

export default function PrivacyPage() {
  const { legal, contact } = siteConfig;
  return (
    <LegalPage title="Politique de confidentialité" updated="[date]">
      <p>
        Chez {siteConfig.name}, nous collectons le moins de données possible, et seulement ce qui nous sert à vous
        servir. Cette page explique lesquelles, pourquoi, et comment exercer vos droits.
      </p>

      <h2>Responsable du traitement</h2>
      <p>
        {legal.company}, {contact.address}. Contact : {contact.email}.
      </p>

      <h2>Données collectées</h2>
      <ul>
        <li>
          <strong>Commandes</strong> : nom, adresse de livraison, e-mail, téléphone, contenu de la commande. Base légale
          : exécution du contrat. Conservation : [10 ans pour les obligations comptables].
        </li>
        <li>
          <strong>Formulaire de contact</strong> : nom, e-mail, message. Base légale : intérêt légitime à vous répondre.
          Conservation : [3 ans].
        </li>
        <li>
          <strong>Lettre d&apos;information</strong> : e-mail. Base légale : votre consentement, retirable à tout moment
          par le lien de désinscription. Conservation : jusqu&apos;à désinscription.
        </li>
        <li>
          <strong>Panier</strong> : le contenu de votre panier est enregistré uniquement dans votre navigateur (stockage
          local) et ne nous est pas transmis avant la commande.
        </li>
      </ul>

      <h2>Destinataires</h2>
      <p>
        Vos données ne sont jamais vendues. Elles sont transmises uniquement à nos prestataires, pour ce qui les
        concerne : paiement [Stripe], hébergement [Vercel], expédition [transporteur], envoi d&apos;e-mails [outil
        d&apos;e-mailing].
      </p>

      <h2>Cookies</h2>
      <p>
        Ce site n&apos;utilise pas de cookies publicitaires. [Si vous ajoutez un outil de mesure d&apos;audience ou des
        pixels publicitaires, ajoutez ici leur description et un bandeau de consentement.]
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, d&apos;opposition, de
        limitation et de portabilité de vos données. Pour les exercer, écrivez-nous à {contact.email}. Vous pouvez
        également adresser une réclamation à la CNIL (www.cnil.fr).
      </p>
    </LegalPage>
  );
}
