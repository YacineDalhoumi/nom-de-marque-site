"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { getColorImages, type Product } from "@/data/products";
import { ProductGallery } from "@/components/ProductGallery";

/**
 * Coloris choisi sur la page produit, partagé entre la galerie (à gauche)
 * et le bloc d'achat (à droite) : choisir « Blanc » affiche les photos blanches.
 */
const ColorContext = createContext<{ color: string; setColor: (c: string) => void } | null>(null);

export function ProductColorProvider({ product, children }: { product: Product; children: ReactNode }) {
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  return <ColorContext.Provider value={{ color, setColor }}>{children}</ColorContext.Provider>;
}

export function useProductColor() {
  const ctx = useContext(ColorContext);
  if (!ctx) throw new Error("useProductColor doit être utilisé dans <ProductColorProvider>");
  return ctx;
}

export function ProductColorGallery({ product, title }: { product: Product; title: string }) {
  const { color } = useProductColor();
  return (
    <ProductGallery
      key={color}
      images={getColorImages(product, color)}
      alt={`${title}, coloris ${color.toLowerCase()}`}
    />
  );
}
