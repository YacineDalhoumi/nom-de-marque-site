import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/site.config";
import { getAllImages, getCategoryLabel, getProduct, getRelatedProducts, products } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { ProductColorGallery, ProductColorProvider } from "@/components/ProductColor";
import { ProductPurchase } from "@/components/ProductPurchase";
import { Accordion } from "@/components/Accordion";
import { SizeGuide } from "@/components/SizeGuide";
import { ProductGrid } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { PromoNote } from "@/components/PromoNote";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/produit/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const title = `${product.type} ${product.name}`;
  return {
    title,
    description: `${product.shortDescription} ${product.composition}. ${formatPrice(product.price)}.`,
    alternates: { canonical: `/produit/${product.slug}` },
    openGraph: {
      title: `${title} — ${siteConfig.name}`,
      description: product.shortDescription,
      images: [{ url: product.images[0], width: 1200, height: 1500, alt: title }],
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/produit/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const title = `${product.type} ${product.name}`;
  const related = getRelatedProducts(product);
  const allSoldOut = product.sizes.every((s) => product.soldOutSizes?.includes(s));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: title,
          description: product.description,
          image: getAllImages(product).map((i) => `${siteConfig.url}${i}`),
          brand: { "@type": "Brand", name: siteConfig.name },
          material: product.composition,
          color: product.colors.map((c) => c.name).join(", "),
          offers: {
            "@type": "Offer",
            price: product.price,
            priceCurrency: "EUR",
            availability: allSoldOut ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
            url: `${siteConfig.url}/produit/${product.slug}`,
          },
        }}
      />

      <ProductColorProvider product={product}>
        <div className="md:container-page md:grid md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12 md:pt-8 lg:gap-20">
          <ProductColorGallery product={product} title={title} />

          <div className="px-5 sm:px-8 md:px-0">
            <div className="py-8 md:sticky md:top-28 md:py-4">
              <nav aria-label="Fil d'Ariane" className="mb-6 text-xs text-muted">
                <ol className="flex flex-wrap gap-2">
                  <li>
                    <Link href="/boutique" className="hover:text-ink">
                      Boutique
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link href={`/boutique?categorie=${product.category}`} className="hover:text-ink">
                      {getCategoryLabel(product.category)}
                    </Link>
                  </li>
                </ol>
              </nav>

              <p className="eyebrow text-muted">{product.type}</p>
              <h1 className="mt-2 text-5xl lg:text-6xl">{product.name}</h1>
              <p className="mt-4 text-lg tabular-nums">{formatPrice(product.price)}</p>
              <PromoNote price={product.price} />
              <p className="mt-5 max-w-md leading-relaxed text-muted">{product.shortDescription}</p>

              <div className="mt-8">
                <ProductPurchase product={product} />
              </div>

              <ul className="mt-6 space-y-1 text-xs text-muted">
                <li>
                  Livraison offerte dès {siteConfig.shipping.freeFrom} €, en {siteConfig.shipping.delay}
                </li>
                <li>Retours gratuits sous {siteConfig.shipping.returnDays} jours</li>
              </ul>

              <div className="mt-10 border-t border-stone/50">
                <Accordion title="Description" defaultOpen>
                  <p>{product.description}</p>
                  <ul className="mt-4 list-disc space-y-1 pl-5">
                    {product.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </Accordion>
                <Accordion title="Matières & entretien">
                  <p>
                    <strong className="font-medium">Composition :</strong> {product.composition}
                  </p>
                  <p className="mt-2">
                    <strong className="font-medium">Entretien :</strong> {product.care}
                  </p>
                </Accordion>
                <Accordion title="Coupe & guide des tailles" id="guide-des-tailles">
                  <p className="mb-4">{product.fit}</p>
                  <SizeGuide type={product.sizeGuide} />
                </Accordion>
                <Accordion title="Livraison & retours">
                  <p>
                    Livraison en France métropolitaine en {siteConfig.shipping.delay} :{" "}
                    {siteConfig.shipping.standardPrice} €, offerte dès {siteConfig.shipping.freeFrom} € d&apos;achat.
                  </p>
                  <p className="mt-2">
                    Vous disposez de {siteConfig.shipping.returnDays} jours pour nous retourner une pièce, gratuitement.
                    Le remboursement intervient sous 14 jours après réception.{" "}
                    <Link href="/cgv#livraison" className="underline underline-offset-4">
                      En savoir plus
                    </Link>
                  </p>
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </ProductColorProvider>

      {related.length > 0 && (
        <section className="container-page py-20 sm:py-28">
          <Reveal>
            <h2 className="mb-10 text-center text-4xl sm:text-5xl">Vous aimerez aussi</h2>
            <ProductGrid products={related} />
          </Reveal>
        </section>
      )}
    </>
  );
}
