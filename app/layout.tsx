import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { sansFont, serifFont, siteConfig } from "@/site.config";
import { CartProvider } from "@/lib/cart";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { IntroVideo } from "@/components/IntroVideo";
import { introBootScript, introStartScript } from "@/lib/intro";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Prêt-à-porter classique, pensé en famille`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: siteConfig.colors.cream,
  width: "device-width",
  initialScale: 1,
};

// Couleurs de site.config.ts → variables CSS utilisées par Tailwind
const brandVars = Object.fromEntries(
  Object.entries(siteConfig.colors).map(([k, v]) => [`--brand-${k}`, v]),
) as CSSProperties;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${serifFont.variable} ${sansFont.variable}`}
      style={brandVars}
      suppressHydrationWarning // la classe « intro-done » est ajoutée avant React
    >
      <body className="flex min-h-dvh flex-col">
        {siteConfig.intro.enabled && (
          <>
            <script dangerouslySetInnerHTML={{ __html: introBootScript() }} />
            <IntroVideo />
            <script dangerouslySetInnerHTML={{ __html: introStartScript }} />
          </>
        )}
        <a
          href="#contenu"
          className="sr-only z-[60] bg-ink px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Aller au contenu
        </a>
        <CartProvider>
          {/* Le site, posé au-dessus de la vidéo d'ouverture : il la recouvre au défilement */}
          <div className="site-curtain relative z-10 flex flex-1 flex-col bg-cream">
            <AnnouncementBar />
            <Header />
            <main id="contenu" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
