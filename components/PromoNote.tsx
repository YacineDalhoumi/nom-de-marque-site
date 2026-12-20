"use client";

import { siteConfig } from "@/site.config";
import { formatPrice } from "@/lib/format";
import { discountedPrice } from "@/lib/promo";
import { usePromoActive } from "@/lib/use-promo";

/** Sous le prix de la fiche produit : rappel de l'offre en cours. */
export function PromoNote({ price }: { price: number }) {
  const active = usePromoActive();
  if (!active) return null;
  return (
    <p className="mt-2 text-sm text-accent">
      {siteConfig.promo.name} : {formatPrice(discountedPrice(price, true))} au panier (−{siteConfig.promo.percent} %)
    </p>
  );
}
