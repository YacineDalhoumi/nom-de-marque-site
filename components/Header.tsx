"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/site.config";
import { useCart } from "@/lib/cart";
import { BagIcon, CloseIcon, MenuIcon } from "./Icons";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

export function Header() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Ferme le menu à chaque changement de page
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const cartLabel = ready && count > 0 ? `Panier, ${count} article${count > 1 ? "s" : ""}` : "Panier";

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-cream/95 backdrop-blur-sm transition-[border-color] duration-500 ${
          scrolled ? "border-b border-stone/40" : "border-b border-transparent"
        }`}
      >
        <div className="container-page grid h-16 grid-cols-[1fr_auto_1fr] items-center sm:h-20">
          {/* Gauche : menu mobile / navigation bureau */}
          <div className="flex items-center">
            <button
              type="button"
              className="-ml-2 p-2 md:hidden"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label="Ouvrir le menu"
            >
              <MenuIcon width={22} height={22} />
            </button>
            <nav aria-label="Navigation principale" className="hidden md:block">
              <ul className="flex gap-8 text-[0.72rem] uppercase tracking-label">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="link-underline"
                      aria-current={isActive(item.href) ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <Logo />

          <div className="flex justify-end">
            <Link href="/panier" aria-label={cartLabel} className="-mr-2 flex items-center gap-2 p-2">
              <span className="hidden text-[0.72rem] uppercase tracking-label md:inline">Panier</span>
              <span className="relative">
                <BagIcon width={22} height={22} />
                {ready && count > 0 && (
                  <span className="absolute -right-1.5 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[0.6rem] font-medium text-cream">
                    {count}
                  </span>
                )}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Menu plein écran (mobile) — hors du <header> : son flou d'arrière-plan
          casserait le positionnement « fixed » */}
      <div
        id="menu-mobile"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-50 flex h-dvh flex-col bg-cream transition-opacity duration-500 ease-soft md:hidden ${
          open ? "opacity-100" : "pointer-events-none invisible opacity-0"
        }`}
      >
        <div className="container-page grid h-16 grid-cols-[1fr_auto_1fr] items-center">
          <button type="button" className="-ml-2 w-fit p-2" onClick={() => setOpen(false)} aria-label="Fermer le menu">
            <CloseIcon width={22} height={22} />
          </button>
          <Logo />
        </div>
        <nav aria-label="Menu mobile" className="container-page flex flex-1 flex-col justify-center">
          <ul className="space-y-6">
            {[{ label: "Accueil", href: "/" }, ...siteConfig.nav, { label: "Panier", href: "/panier" }].map(
              (item, i) => (
                <li
                  key={item.href}
                  className={`transition-all duration-700 ease-soft ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                  style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
                >
                  <Link href={item.href} className="font-serif text-4xl" onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="container-page flex items-center justify-between border-t border-stone/40 py-6 text-sm text-muted">
          <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
          <SocialLinks />
        </div>
      </div>
    </>
  );
}
