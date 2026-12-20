import { siteConfig } from "@/site.config";

const { promo } = siteConfig;

/** La promotion est-elle en cours ? (activée dans site.config.ts et date de fin non dépassée) */
export function isPromoActive(now = Date.now()) {
  return promo.enabled && now <= new Date(promo.endsAt).getTime();
}

/** Prix unitaire remisé, arrondi au centime (utilisé pour le paiement) */
export function discountedPrice(price: number, active = isPromoActive()) {
  return active ? Math.round(price * (100 - promo.percent)) / 100 : price;
}

/** Remise totale sur des lignes de panier, calculée article par article comme au paiement */
export function promoDiscount(lines: { price: number; quantity: number }[], active = isPromoActive()) {
  const cents = lines.reduce(
    (s, l) => s + Math.round((l.price - discountedPrice(l.price, active)) * 100) * l.quantity,
    0,
  );
  return cents / 100;
}
