import type { MetadataRoute } from "next";
import { siteConfig } from "@/site.config";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/boutique", "/notre-histoire", "/contact", "/mentions-legales", "/cgv", "/confidentialite"];
  return [
    ...pages.map((p) => ({
      url: `${siteConfig.url}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : p === "/boutique" ? 0.9 : 0.5,
    })),
    ...products.map((p) => ({
      url: `${siteConfig.url}/produit/${p.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: [`${siteConfig.url}${p.images[0]}`],
    })),
  ];
}
