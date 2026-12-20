"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import { useCart } from "@/lib/cart";
import { useProductColor } from "@/components/ProductColor";

/** Choix du coloris et de la taille + bouton « Ajouter au panier ». */
export function ProductPurchase({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { color, setColor } = useProductColor();
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);

  function onAdd() {
    if (!size) {
      setError(true);
      return;
    }
    addItem({ slug: product.slug, size, color });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function openSizeGuide() {
    const el = document.getElementById("guide-des-tailles") as HTMLDetailsElement | null;
    if (el) {
      el.open = true;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  return (
    <div className="space-y-8">
      {/* Coloris */}
      <fieldset>
        <legend className="mb-3 text-[0.72rem] uppercase tracking-label">
          Coloris <span className="ml-1 normal-case tracking-normal text-muted">{color}</span>
        </legend>
        <div className="flex flex-wrap gap-3">
          {product.colors.map((c) => (
            <label key={c.name} className="cursor-pointer" title={c.name}>
              <input
                type="radio"
                name="couleur"
                value={c.name}
                checked={color === c.name}
                onChange={() => setColor(c.name)}
                className="peer sr-only"
              />
              <span
                className="block h-8 w-8 rounded-full ring-1 ring-ink/15 ring-offset-[3px] ring-offset-cream transition-shadow peer-checked:ring-ink peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-4"
                style={{ backgroundColor: c.hex }}
              />
              <span className="sr-only">{c.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Taille */}
      <fieldset>
        <div className="mb-3 flex items-center justify-between">
          <legend className="text-[0.72rem] uppercase tracking-label">Taille</legend>
          {product.sizeGuide !== "unique" && (
            <button type="button" onClick={openSizeGuide} className="text-xs text-muted underline underline-offset-4">
              Guide des tailles
            </button>
          )}
        </div>
        <div className="grid grid-cols-6 gap-1.5">
          {product.sizes.map((s) => {
            const soldOut = product.soldOutSizes?.includes(s);
            return (
              <label key={s} className={product.sizes.length === 1 ? "col-span-6" : ""}>
                <input
                  type="radio"
                  name="taille"
                  value={s}
                  disabled={soldOut}
                  checked={size === s}
                  onChange={() => {
                    setSize(s);
                    setError(false);
                  }}
                  className="peer sr-only"
                />
                <span
                  className={`flex h-11 items-center justify-center border text-[0.8rem] transition-colors peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 ${
                    soldOut
                      ? "cursor-not-allowed border-stone/30 text-muted/60 line-through"
                      : "cursor-pointer border-stone/60 hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-cream"
                  }`}
                >
                  {s}
                </span>
                {soldOut && <span className="sr-only">(épuisée)</span>}
              </label>
            );
          })}
        </div>
        {error && (
          <p role="alert" className="mt-3 text-sm text-accent">
            Choisissez une taille pour continuer.
          </p>
        )}
      </fieldset>

      <button type="button" onClick={onAdd} className="btn btn-dark w-full" aria-live="polite">
        {added ? "Ajouté au panier ✓" : "Ajouter au panier"}
      </button>
    </div>
  );
}
