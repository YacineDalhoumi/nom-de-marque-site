import type { Metadata } from "next";
import { Suspense } from "react";
import { products } from "@/data/products";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductCard";
import { ShopView } from "@/components/ShopView";

export const metadata: Metadata = {
  title: "Boutique",
  description: "Toute la collection : sweats et pièces streetwear, pensés entre cousins.",
  alternates: { canonical: "/boutique" },
};

export default function ShopPage() {
  return (
    <>
      <PageHeader eyebrow="Première collection" title="La boutique">
        Des pièces pensées entre cousins, à porter tous les jours, puis à se passer.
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
