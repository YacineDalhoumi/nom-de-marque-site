import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description: "Conditions générales de vente, livraison, retours et remboursements.",
  alternates: { canonical: "/cgv" },
};

export default function TermsPage() {
  const { legal, contact, shipping } = siteConfig;
  return (
    <LegalPage title="Conditions générales de vente" updated="[date]">
      <h2>1. Objet</h2>
      <p>
        Les présentes conditions régissent les ventes conclues sur le site {siteConfig.url.replace("https://", "")}{" "}
        entre {legal.company} (« nous ») et toute personne physique agissant à des fins non professionnelles (« vous »).
        Passer commande implique leur acceptation sans réserve.
      </p>

      <h2>2. Produits</h2>
      <p>
        Nous décrivons et photographions nos pièces avec le plus grand soin. Les couleurs peuvent toutefois varier
        légèrement selon votre écran. Nos offres sont valables dans la limite des stocks disponibles.
      </p>

      <h2>3. Prix</h2>
      <p>
        Les prix sont indiqués en euros, toutes taxes comprises, hors frais de livraison. Les frais de livraison sont
        précisés avant la validation de la commande. Nous pouvons modifier nos prix à tout moment ; le prix facturé est
        celui affiché au moment de la commande.
      </p>

      <h2>4. Commande et paiement</h2>
      <p>
        La commande est ferme après validation du paiement. Le paiement s&apos;effectue par carte bancaire via notre
        prestataire sécurisé [Stripe / Shopify Payments]. Nous n&apos;avons jamais accès à vos coordonnées bancaires. Un
        e-mail de confirmation vous est adressé.
      </p>

      <h2 id="livraison">5. Livraison</h2>
      <p>
        Nous livrons en France métropolitaine, en Belgique, au Luxembourg et en Suisse [à adapter]. Les commandes sont
        expédiées sous 1 à 2 jours ouvrés et livrées en {shipping.delay}. La livraison coûte {shipping.standardPrice} €
        et elle est offerte dès {shipping.freeFrom} € d&apos;achat.
      </p>
      <p>
        En cas de colis endommagé, merci de formuler des réserves auprès du transporteur et de nous écrire sous 48
        heures à {contact.email}.
      </p>

      <h2 id="retours">6. Droit de rétractation, échanges et retours</h2>
      <p>
        Conformément à la loi, vous disposez de 14 jours après réception pour exercer votre droit de rétractation. Nous
        allongeons ce délai à {shipping.returnDays} jours. Les retours sont gratuits depuis la France métropolitaine.
      </p>
      <p>
        Pour retourner une pièce, écrivez-nous à {contact.email} : nous vous enverrons une étiquette de retour. Les
        articles doivent être non portés, non lavés et munis de leur étiquette. Le remboursement intervient dans les 14
        jours suivant la réception du retour, par le moyen de paiement utilisé lors de la commande.
      </p>

      <h2>7. Garanties</h2>
      <p>
        Nos produits bénéficient de la garantie légale de conformité (articles L.217-3 et suivants du Code de la
        consommation) et de la garantie des vices cachés (articles 1641 et suivants du Code civil).
      </p>

      <h2>8. Service client et médiation</h2>
      <p>
        Pour toute question ou réclamation : {contact.email}. En cas de litige non résolu, vous pouvez recourir
        gratuitement au médiateur de la consommation : [nom et coordonnées du médiateur].
      </p>

      <h2>9. Droit applicable</h2>
      <p>Les présentes conditions sont soumises au droit français.</p>
    </LegalPage>
  );
}
