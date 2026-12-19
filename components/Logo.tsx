import Link from "next/link";
import { siteConfig } from "@/site.config";

/** Logo texte provisoire : le nom en serif, lettres très espacées. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name}, retour à l'accueil`}
      className={`font-serif text-[1.05rem] font-medium uppercase leading-none tracking-logo sm:text-[1.2rem] ${className}`}
    >
      {/* le padding compense l'espacement après la dernière lettre */}
      <span className="pl-[0.32em]">{siteConfig.name}</span>
    </Link>
  );
}
