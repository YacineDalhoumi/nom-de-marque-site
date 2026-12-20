import { useSyncExternalStore } from "react";
import { siteConfig } from "@/site.config";
import { isPromoActive } from "@/lib/promo";

const noop = () => () => {};

/**
 * Version React : côté serveur (pages pré-générées) on suppose l'offre active,
 * puis le navigateur vérifie la date réelle.
 */
export function usePromoActive() {
  return useSyncExternalStore(
    noop,
    () => isPromoActive(),
    () => siteConfig.promo.enabled,
  );
}
