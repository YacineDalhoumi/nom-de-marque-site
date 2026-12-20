"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/site.config";
import { useCart } from "@/lib/cart";
import { startCheckout } from "@/lib/checkout";
import { formatPrice } from "@/lib/format";
import { getColorImages } from "@/data/products";
import { MinusIcon, PlusIcon } from "./Icons";

export function CartView() {
  const { lines, count, subtotal, discount, shipping, total, ready, updateQuantity, removeItem } = useCart();
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  async function onCheckout() {
    setPending(true);
    setNotice(null);
    const result = await startCheckout(lines);
    if (result.ok) {
      window.location.href = result.url;
      return;
    }
    setNotice(result.message);
    setPending(false);
  }

  if (!ready) {
    return <div className="container-page min-h-[40vh]" aria-busy="true" />;
  }

  if (lines.length === 0) {
    return (
      <div className="container-page pb-28 text-center">
        <p className="text-muted">Votre panier est vide pour le moment.</p>
        <Link href="/boutique" className="btn btn-dark mt-8">
          Découvrir la collection
        </Link>
      </div>
    );
  }

  const remaining = siteConfig.shipping.freeFrom - (subtotal - discount);

  return (
    <div className="container-page grid gap-12 pb-28 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-20">
      <section aria-label="Articles">
        <p className="mb-6 text-[0.72rem] uppercase tracking-label text-muted">
          {count} article{count > 1 ? "s" : ""}
        </p>
        <ul className="border-t border-stone/50">
          {lines.map((l) => {
            const name = `${l.product.type} ${l.product.name}`;
            return (
              <li key={l.key} className="flex gap-4 border-b border-stone/50 py-6 sm:gap-6">
                <Link
                  href={`/produit/${l.product.slug}`}
                  className="relative aspect-[4/5] w-24 shrink-0 bg-sand sm:w-32"
                >
                  <Image
                    src={getColorImages(l.product, l.color)[0]}
                    alt={name}
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-serif text-xl leading-tight sm:text-2xl">
                        <Link href={`/produit/${l.product.slug}`}>{l.product.name}</Link>
                      </h2>
                      <p className="mt-1 text-[0.8rem] text-muted">{l.product.type}</p>
                      <p className="mt-2 text-[0.8rem] text-muted">
                        {l.color} · Taille {l.size}
                      </p>
                    </div>
                    <p className="text-sm tabular-nums">{formatPrice(l.lineTotal)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex items-center border border-stone/60">
                      <button
                        type="button"
                        onClick={() => updateQuantity(l.key, l.quantity - 1)}
                        className="flex h-9 w-9 items-center justify-center hover:bg-sand"
                        aria-label={`Retirer un ${name}`}
                      >
                        <MinusIcon width={14} height={14} />
                      </button>
                      <span className="w-8 text-center text-sm tabular-nums" aria-label={`Quantité : ${l.quantity}`}>
                        {l.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(l.key, l.quantity + 1)}
                        disabled={l.quantity >= 10}
                        className="flex h-9 w-9 items-center justify-center hover:bg-sand disabled:opacity-30"
                        aria-label={`Ajouter un ${name}`}
                      >
                        <PlusIcon width={14} height={14} />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(l.key)}
                      className="text-xs text-muted underline underline-offset-4 hover:text-ink"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <Link href="/boutique" className="link-underline mt-8 inline-block text-[0.72rem] uppercase tracking-label">
          Continuer mes achats
        </Link>
      </section>

      <aside aria-label="Récapitulatif" className="h-fit bg-sand/60 p-6 sm:p-8 lg:sticky lg:top-28">
        <h2 className="text-3xl">Récapitulatif</h2>
        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt>Sous-total</dt>
            <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-accent">
              <dt>
                {siteConfig.promo.name} (−{siteConfig.promo.percent} %)
              </dt>
              <dd className="tabular-nums">−{formatPrice(discount)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt>Livraison</dt>
            <dd className="tabular-nums">{shipping === 0 ? "Offerte" : formatPrice(shipping)}</dd>
          </div>
          <div className="flex justify-between border-t border-stone/60 pt-4 text-base font-medium">
            <dt>Total TTC</dt>
            <dd className="tabular-nums">{formatPrice(total)}</dd>
          </div>
        </dl>

        {remaining > 0 && (
          <p className="mt-5 text-xs leading-relaxed text-muted">
            Plus que {formatPrice(remaining)} pour profiter de la livraison offerte.
          </p>
        )}

        <button type="button" onClick={onCheckout} disabled={pending} className="btn btn-dark mt-8 w-full">
          {pending ? "Un instant…" : "Passer commande"}
        </button>

        {notice && (
          <div role="status" className="mt-5 border-l-2 border-accent pl-4 text-sm leading-relaxed">
            <p>{notice}</p>
            <a href={`mailto:${siteConfig.contact.email}`} className="mt-2 inline-block underline underline-offset-4">
              {siteConfig.contact.email}
            </a>
          </div>
        )}

        <ul className="mt-8 space-y-1.5 text-xs text-muted">
          <li>Paiement sécurisé</li>
          <li>Livraison en {siteConfig.shipping.delay}</li>
          <li>Retours gratuits sous {siteConfig.shipping.returnDays} jours</li>
        </ul>
      </aside>
    </div>
  );
}
