"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { getActiveCategories, products, type CategorySlug } from "@/data/products";
import { ProductGrid } from "./ProductCard";
import { CloseIcon, PlusIcon, MinusIcon } from "./Icons";

const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL", "38", "40", "42", "44", "46", "48", "Taille unique"];
const SORTS = {
  "": "Sélection",
  "prix-asc": "Prix croissant",
  "prix-desc": "Prix décroissant",
  nouveautes: "Nouveautés",
} as const;
type SortKey = keyof typeof SORTS;

// Toutes les tailles et couleurs disponibles dans le catalogue
const allSizes = [...new Set(products.flatMap((p) => p.sizes))].sort(
  (a, b) => (SIZE_ORDER.indexOf(a) + 1 || 99) - (SIZE_ORDER.indexOf(b) + 1 || 99),
);
const allColors = [...new Map(products.flatMap((p) => p.colors).map((c) => [c.name, c])).values()];

const chip =
  "min-h-10 border px-4 text-[0.72rem] uppercase tracking-[0.12em] transition-colors duration-300 whitespace-nowrap";
const chipOn = "border-ink bg-ink text-cream";
const chipOff = "border-stone/60 hover:border-ink";

export function ShopView() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [panelOpen, setPanelOpen] = useState(false);

  const category = params.get("categorie") as CategorySlug | null;
  const size = params.get("taille");
  const color = params.get("couleur");
  const sort = (params.get("tri") ?? "") as SortKey;

  function setParam(key: string, value: string | null) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const filtered = useMemo(() => {
    const list = products.filter(
      (p) =>
        (!category || p.category === category) &&
        (!size || (p.sizes.includes(size) && !p.soldOutSizes?.includes(size))) &&
        (!color || p.colors.some((c) => c.name === color)),
    );
    if (sort === "prix-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "prix-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sort === "nouveautes") return [...list].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    return list;
  }, [category, size, color, sort]);

  const activeExtra = [size, color].filter(Boolean).length;

  return (
    <div className="container-page pb-24">
      {/* Catégories : défilement horizontal sur mobile */}
      <nav aria-label="Catégories" className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <ul className="flex gap-2 sm:flex-wrap sm:justify-center">
          <li>
            <button
              type="button"
              aria-pressed={!category}
              onClick={() => setParam("categorie", null)}
              className={`${chip} ${!category ? chipOn : chipOff}`}
            >
              Tout voir
            </button>
          </li>
          {getActiveCategories().map((c) => (
            <li key={c.slug}>
              <button
                type="button"
                aria-pressed={category === c.slug}
                onClick={() => setParam("categorie", category === c.slug ? null : c.slug)}
                className={`${chip} ${category === c.slug ? chipOn : chipOff}`}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Barre : filtres / nombre / tri */}
      <div className="mt-8 flex items-center justify-between gap-4 border-y border-stone/40 py-3 text-[0.72rem] uppercase tracking-label">
        <button
          type="button"
          onClick={() => setPanelOpen((o) => !o)}
          aria-expanded={panelOpen}
          aria-controls="filtres"
          className="flex items-center gap-2 py-2"
        >
          {panelOpen ? <MinusIcon width={14} height={14} /> : <PlusIcon width={14} height={14} />}
          Filtres{activeExtra > 0 && ` (${activeExtra})`}
        </button>
        <p className="hidden text-muted sm:block" aria-live="polite">
          {filtered.length} pièce{filtered.length > 1 ? "s" : ""}
        </p>
        <label className="flex items-center gap-2">
          <span className="sr-only sm:not-sr-only text-muted">Trier</span>
          <select
            value={sort}
            onChange={(e) => setParam("tri", e.target.value || null)}
            className="cursor-pointer bg-transparent py-2 pr-1 text-[0.72rem] uppercase tracking-label focus:outline-none"
          >
            {Object.entries(SORTS).map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Panneau tailles + couleurs */}
      <div
        id="filtres"
        hidden={!panelOpen}
        className="animate-fade-in grid gap-8 border-b border-stone/40 py-8 md:grid-cols-2"
      >
        <fieldset>
          <legend className="eyebrow mb-4 text-muted">Taille</legend>
          <div className="flex flex-wrap gap-2">
            {allSizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                onClick={() => setParam("taille", size === s ? null : s)}
                className={`${chip} min-w-12 px-3 ${size === s ? chipOn : chipOff}`}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="eyebrow mb-4 text-muted">Couleur</legend>
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            {allColors.map((c) => (
              <button
                key={c.name}
                type="button"
                aria-pressed={color === c.name}
                onClick={() => setParam("couleur", color === c.name ? null : c.name)}
                className={`flex items-center gap-2 text-sm transition-opacity ${
                  color && color !== c.name ? "opacity-50 hover:opacity-100" : ""
                }`}
              >
                <span
                  className={`h-5 w-5 rounded-full ring-offset-2 ring-offset-cream ${
                    color === c.name ? "ring-1 ring-ink" : "ring-1 ring-ink/15"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
                <span className={color === c.name ? "underline underline-offset-4" : ""}>{c.name}</span>
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {activeExtra > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
          {[size && { k: "taille", v: size }, color && { k: "couleur", v: color }]
            .filter((x): x is { k: string; v: string } => !!x)
            .map((f) => (
              <button
                key={f.k}
                type="button"
                onClick={() => setParam(f.k, null)}
                className="flex items-center gap-2 bg-sand px-3 py-1.5"
                aria-label={`Retirer le filtre ${f.k} ${f.v}`}
              >
                {f.v} <CloseIcon width={12} height={12} />
              </button>
            ))}
        </div>
      )}

      <p className="mt-6 text-[0.72rem] uppercase tracking-label text-muted sm:hidden" aria-hidden="true">
        {filtered.length} pièce{filtered.length > 1 ? "s" : ""}
      </p>

      <div className="mt-8 sm:mt-12">
        {filtered.length > 0 ? (
          <ProductGrid products={filtered} preloadFirst={2} />
        ) : (
          <div className="py-24 text-center">
            <p className="font-serif text-3xl">Aucune pièce ne correspond.</p>
            <button
              type="button"
              onClick={() => router.replace(pathname, { scroll: false })}
              className="btn btn-outline mt-8"
            >
              Effacer les filtres
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
