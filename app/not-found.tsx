import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow mb-4 text-muted">Erreur 404</p>
      <h1 className="text-5xl sm:text-6xl">Cette page s&apos;est égarée</h1>
      <p className="mt-5 max-w-md text-muted">
        Elle a peut-être été déplacée, ou n&apos;a jamais existé. La collection, elle, vous attend.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link href="/boutique" className="btn btn-dark">
          Voir la boutique
        </Link>
        <Link href="/" className="btn btn-outline">
          Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  );
}
