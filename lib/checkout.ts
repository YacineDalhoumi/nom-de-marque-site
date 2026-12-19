/**
 * ─────────────────────────────────────────────────────────────
 *  PAIEMENT : point d'entrée unique
 *
 *  Le bouton « Passer commande » du panier appelle startCheckout().
 *  Cette fonction envoie le contenu du panier à /api/checkout
 *  (app/api/checkout/route.ts), qui :
 *    - revérifie les produits et les prix côté serveur,
 *    - crée une session de paiement Stripe Checkout si la variable
 *      d'environnement STRIPE_SECRET_KEY est définie,
 *    - renvoie l'adresse de la page de paiement.
 *
 *  ▸ Stripe : il suffit d'ajouter STRIPE_SECRET_KEY (voir README).
 *  ▸ Shopify : remplacez le contenu de app/api/checkout/route.ts par
 *    un appel à l'API Storefront (mutation `cartCreate`) et renvoyez
 *    `cart.checkoutUrl`. Ce fichier-ci n'a pas besoin de changer.
 * ─────────────────────────────────────────────────────────────
 */
import type { CartItem } from "@/lib/cart";

export type CheckoutResult = { ok: true; url: string } | { ok: false; message: string };

export async function startCheckout(items: CartItem[]): Promise<CheckoutResult> {
  try {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map(({ slug, size, color, quantity }) => ({ slug, size, color, quantity })),
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && typeof data.url === "string") return { ok: true, url: data.url };
    return {
      ok: false,
      message: data.message ?? "Le paiement n'a pas pu démarrer. Réessayez dans un instant.",
    };
  } catch {
    return { ok: false, message: "Connexion impossible. Vérifiez votre réseau et réessayez." };
  }
}
