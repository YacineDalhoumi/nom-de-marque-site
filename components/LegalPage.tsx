import type { ReactNode } from "react";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className="container-page pb-28 pt-12 sm:pt-20">
      <div className="mx-auto max-w-2xl">
        <p className="eyebrow mb-4 text-muted">Informations légales</p>
        <h1 className="text-5xl sm:text-6xl">{title}</h1>
        <p className="mt-4 text-sm text-muted">Dernière mise à jour : {updated}</p>
        <p className="mt-8 border-l-2 border-accent bg-sand/60 px-5 py-4 text-sm leading-relaxed">
          Texte provisoire, à compléter et à faire relire par un professionnel du droit avant la mise en ligne. Les
          passages entre crochets [ ] sont à remplacer.
        </p>
        <div className="prose-page mt-6">{children}</div>
      </div>
    </div>
  );
}
