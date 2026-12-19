"use client";

import Image from "next/image";
import { useRef, useState } from "react";

/**
 * Mobile : photos qui défilent au doigt, avec compteur.
 * Ordinateur : photos empilées, la colonne d'informations reste visible.
 */
export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLUListElement>(null);

  function onScroll() {
    const el = track.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }

  function goTo(i: number) {
    track.current?.scrollTo({ left: i * (track.current?.clientWidth ?? 0), behavior: "smooth" });
  }

  return (
    <div className="relative">
      <ul
        ref={track}
        onScroll={onScroll}
        aria-label="Photos du produit"
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] md:block md:space-y-3 md:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, i) => (
          <li key={src} className="relative aspect-[4/5] w-full shrink-0 snap-center bg-sand">
            <Image
              src={src}
              alt={i === 0 ? alt : `${alt}, vue ${i + 1}`}
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              preload={i === 0}
              fetchPriority={i === 0 ? "high" : undefined}
              className="object-cover"
            />
          </li>
        ))}
      </ul>

      {images.length > 1 && (
        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 md:hidden">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Voir la photo ${i + 1} sur ${images.length}`}
              aria-current={index === i}
              className={`h-[3px] transition-all duration-500 ${index === i ? "w-8 bg-ink" : "w-4 bg-ink/30"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
