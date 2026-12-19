import type { Metadata } from "next";
import { Suspense } from "react";
import { products } from "@/data/products";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductCard";
import { ShopView } from "@/components/ShopView";

export const metadata: Metadata = {
  title: "Boutique",
  description:
    "Chemises, maille, pantalons, vestes et essentiels : toute la collection de prêt-à-porter classique, en matières naturelles.",
  alternates: { canonical: "/boutique" },
};

export default function ShopPage() {
  return (
    <>
      <PageHeader eyebrow="Collection Hiver" title="La boutique">
        Des pièces simples et bien faites, pensées pour être portées longtemps, puis transmises.
      </PageHeader>
      {/* Les filtres lisent l'adresse (?categorie=…) : en attendant, toute la collection s'affiche */}
      <Suspense
        fallback={
          <div className="container-page pb-24 pt-[7.5rem]">
            <ProductGrid products={products} preloadFirst={2} />
          </div>
        }
      >
        <ShopView />
      </Suspense>
    </>
  );
}
