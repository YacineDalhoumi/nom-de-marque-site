/**
 * POST /api/checkout
 * Reçoit le panier, revérifie produits et prix côté serveur, puis
 * crée une session Stripe Checkout si STRIPE_SECRET_KEY est définie.
 * Sans clé : renvoie un message « paiement bientôt disponible ».
 */
import { getProduct } from "@/data/products";
import { shippingCost } from "@/lib/shipping";
import { discountedPrice, isPromoActive } from "@/lib/promo";
import { siteConfig } from "@/site.config";

type IncomingItem = { slug: string; size: string; color: string; quantity: number };

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const incoming: IncomingItem[] = Array.isArray(body?.items) ? body.items : [];

  // 1. Validation : on ne fait jamais confiance aux prix envoyés par le navigateur
  const lines = incoming.flatMap((i) => {
    const product = getProduct(String(i.slug));
    const quantity = Math.max(1, Math.min(10, Math.floor(Number(i.quantity) || 0)));
    if (!product) return [];
    if (!product.sizes.includes(i.size) || product.soldOutSizes?.includes(i.size)) return [];
    if (!product.colors.some((c) => c.name === i.color)) return [];
    return [{ product, size: i.size, color: i.color, quantity }];
  });

  if (lines.length === 0) {
    const message =
      incoming.length > 0
        ? "Les articles de votre panier ne sont plus disponibles dans cette taille ou ce coloris."
        : "Votre panier est vide.";
    return Response.json({ message }, { status: 400 });
  }

  // Promotion en cours : la remise est appliquée sur le prix de chaque article
  const promoActive = isPromoActive();
  const unitPrice = (price: number) => discountedPrice(price, promoActive);
  const subtotal = lines.reduce((s, l) => s + unitPrice(l.product.price) * l.quantity, 0);
  const shipping = shippingCost(subtotal);

  // 2. Paiement pas encore branché
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return Response.json(
      {
        message:
          "Le paiement en ligne ouvre très bientôt. En attendant, écrivez-nous et nous préparerons votre commande avec plaisir.",
      },
      { status: 501 },
    );
  }

  // 3. Stripe Checkout (API REST, sans dépendance supplémentaire)
  const origin = request.headers.get("origin") ?? siteConfig.url;
  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("locale", "fr");
  params.set("success_url", `${origin}/panier/merci?session_id={CHECKOUT_SESSION_ID}`);
  params.set("cancel_url", `${origin}/panier`);
  params.set("shipping_address_collection[allowed_countries][0]", "FR");
  params.set("shipping_address_collection[allowed_countries][1]", "BE");
  params.set("shipping_address_collection[allowed_countries][2]", "LU");
  params.set("shipping_address_collection[allowed_countries][3]", "CH");
  params.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
  params.set(
    "shipping_options[0][shipping_rate_data][display_name]",
    shipping === 0 ? "Livraison offerte" : "Livraison standard",
  );
  params.set("shipping_options[0][shipping_rate_data][fixed_amount][amount]", String(Math.round(shipping * 100)));
  params.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", "eur");

  lines.forEach((l, i) => {
    const p = `line_items[${i}]`;
    params.set(`${p}[quantity]`, String(l.quantity));
    params.set(`${p}[price_data][currency]`, "eur");
    params.set(`${p}[price_data][unit_amount]`, String(Math.round(unitPrice(l.product.price) * 100)));
    params.set(`${p}[price_data][product_data][name]`, `${l.product.type} ${l.product.name}`);
    params.set(
      `${p}[price_data][product_data][description]`,
      `${l.color} · Taille ${l.size}${promoActive ? ` · ${siteConfig.promo.name} −${siteConfig.promo.percent} %` : ""}`,
    );
    params.set(`${p}[price_data][product_data][images][0]`, `${origin}${l.product.images[0]}`);
  });

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params,
  });
  const session = await res.json();

  if (!res.ok) {
    console.error("[checkout] Stripe :", session?.error?.message);
    return Response.json({ message: "Le paiement n'a pas pu démarrer. Réessayez dans un instant." }, { status: 502 });
  }

  return Response.json({ url: session.url });
}
