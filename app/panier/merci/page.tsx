import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/site.config";
import { PageHeader } from "@/components/PageHeader";
import { ClearCart } from "@/components/ClearCart";

export const metadata: Metadata = {
  title: "Merci pour votre commande",
  robots: { index: false },
};

/** Page affichée par Stripe après un paiement réussi. */
export default function ThankYouPage() {
  return (
    <>
      <ClearCart />
      <PageHeader eyebrow="Commande confirmée" title="Merci">
        Votre commande est bien enregistrée. Vous allez recevoir un e-mail de confirmation, puis un second au moment de
        l&apos;expédition. Une question ? Écrivez-nous à{" "}
        <a href={`mailto:${siteConfig.contact.email}`} className="underline underline-offset-4">
          {siteConfig.contact.email}
        </a>
        .
      </PageHeader>
      <div className="pb-28 text-center">
        <Link href="/boutique" className="btn btn-outline">
          Retour à la boutique
        </Link>
      </div>
    </>
  );
}
