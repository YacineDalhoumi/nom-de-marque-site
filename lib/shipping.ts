import { siteConfig } from "@/site.config";

/** Frais de livraison selon le sous-total (règles dans site.config.ts) */
export function shippingCost(subtotal: number) {
  if (subtotal <= 0) return 0;
  return subtotal >= siteConfig.shipping.freeFrom ? 0 : siteConfig.shipping.standardPrice;
}
