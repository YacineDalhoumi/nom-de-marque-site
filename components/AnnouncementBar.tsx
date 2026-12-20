"use client";

import { siteConfig } from "@/site.config";
import { usePromoActive } from "@/lib/use-promo";

export function AnnouncementBar() {
  const promo = usePromoActive();
  return (
    <div className="bg-accent px-4 py-2 text-center text-[0.65rem] uppercase tracking-label text-cream sm:text-[0.7rem]">
      {promo ? (
        <>
          {siteConfig.promo.banner}
          <span className="hidden lg:inline"> · Livraison offerte dès {siteConfig.shipping.freeFrom} €</span>
        </>
      ) : (
        <>
          Livraison offerte dès {siteConfig.shipping.freeFrom} € · Retours gratuits sous{" "}
          {siteConfig.shipping.returnDays} jours
        </>
      )}
    </div>
  );
}
