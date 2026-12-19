import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <header className="container-page pb-10 pt-12 text-center sm:pb-14 sm:pt-20">
      {eyebrow && <p className="eyebrow animate-fade-in mb-4 text-muted">{eyebrow}</p>}
      <h1 className="animate-fade-in text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
      {children && (
        <div className="animate-fade-in mx-auto mt-6 max-w-xl text-[0.95rem] leading-relaxed text-muted">
          {children}
        </div>
      )}
    </header>
  );
}
