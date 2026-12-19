import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";

/** Carte produit : la 2e photo apparaît en fondu au survol. */
export function ProductCard({ product, preload = false }: { product: Product; preload?: boolean }) {
  const [main, hover] = product.images;
  const sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw";
  return (
    <article className="group">
      <Link href={`/produit/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-sand">
          <Image
            src={main}
            alt={`${product.type} ${product.name}, coloris ${product.colors[0]?.name.toLowerCase()}`}
            fill
            sizes={sizes}
            preload={preload}
            className="object-cover transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.02]"
          />
          {hover && (
            <Image
              src={hover}
              alt=""
              fill
              sizes={sizes}
              className="object-cover opacity-0 transition-opacity duration-700 ease-soft group-hover:opacity-100"
            />
          )}
          {product.isNew && (
            <span className="absolute left-3 top-3 bg-cream/90 px-2 py-1 text-[0.6rem] uppercase tracking-label">
              Nouveau
            </span>
          )}
        </div>
        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl leading-tight sm:text-[1.35rem]">{product.name}</h3>
            <p className="mt-1 text-[0.8rem] text-muted">{product.type}</p>
          </div>
          <p className="text-sm tabular-nums">{formatPrice(product.price)}</p>
        </div>
        {product.colors.length > 1 && (
          <ul className="mt-3 flex gap-1.5" aria-label={`${product.colors.length} coloris`}>
            {product.colors.map((c) => (
              <li
                key={c.name}
                title={c.name}
                className="h-2.5 w-2.5 rounded-full ring-1 ring-ink/15"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </ul>
        )}
      </Link>
    </article>
  );
}

export function ProductGrid({ products, preloadFirst = 0 }: { products: Product[]; preloadFirst?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-y-14">
      {products.map((p, i) => (
        <li key={p.slug}>
          <ProductCard product={p} preload={i < preloadFirst} />
        </li>
      ))}
    </ul>
  );
}
