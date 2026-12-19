import Link from "next/link";
import type { CSSProperties } from "react";
import { siteConfig } from "@/site.config";

/**
 * Le logo (fichier défini dans site.config.ts → logo.src), affiché en masque :
 * il prend la couleur du texte autour (classe text-…), noir ou crème selon le fond.
 * Donnez-lui une hauteur avec une classe (ex. h-10) : la largeur suit.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  const { src, ratio } = siteConfig.logo;
  const style = {
    aspectRatio: ratio,
    WebkitMaskImage: `url(${src})`,
    maskImage: `url(${src})`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
  } as CSSProperties;
  return (
    <span
      role="img"
      aria-label={siteConfig.name}
      className={`inline-block w-auto bg-current align-middle ${className}`}
      style={style}
    />
  );
}

/** Logo cliquable, qui ramène à l'accueil. */
export function Logo({ className = "h-10 sm:h-12" }: { className?: string }) {
  return (
    <Link href="/" aria-label={`${siteConfig.name}, retour à l'accueil`} className="block">
      <LogoMark className={className} />
    </Link>
  );
}
