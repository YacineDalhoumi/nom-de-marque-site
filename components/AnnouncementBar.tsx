import { siteConfig } from "@/site.config";

export function AnnouncementBar() {
  return (
    <div className="bg-accent px-4 py-2 text-center text-[0.65rem] uppercase tracking-label text-cream sm:text-[0.7rem]">
      Livraison offerte dès {siteConfig.shipping.freeFrom} € · Retours gratuits sous {siteConfig.shipping.returnDays}{" "}
      jours
    </div>
  );
}
