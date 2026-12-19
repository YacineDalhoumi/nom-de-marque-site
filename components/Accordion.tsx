import type { ReactNode } from "react";

/** Volet dépliable, sans JavaScript (balise <details>). */
export function Accordion({
  title,
  children,
  defaultOpen = false,
  id,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  id?: string;
}) {
  return (
    <details id={id} open={defaultOpen} className="group border-b border-stone/50">
      <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-[0.72rem] uppercase tracking-label [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden="true" className="relative h-3 w-3">
          <span className="absolute left-0 top-1/2 h-px w-3 bg-current" />
          <span className="absolute left-1/2 top-0 h-3 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
        </span>
      </summary>
      <div className="pb-6 text-[0.92rem] leading-relaxed text-ink/80">{children}</div>
    </details>
  );
}
