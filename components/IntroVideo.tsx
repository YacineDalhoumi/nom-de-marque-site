"use client";

/**
 * Vidéo d'ouverture plein écran, en haut de la page.
 * Quand on fait défiler vers le bas, la vidéo se met en pause et reste
 * figée en haut de l'écran ; le site remonte par-dessus comme un rideau.
 * Réglages (activation, fréquence, fichiers) : bloc `intro` de site.config.ts.
 *
 * Le script `introBootScript` (lib/intro.ts, inséré par app/layout.tsx) décide avant tout
 * affichage si l'intro doit être sautée : déjà vue pendant la visite,
 * mouvements réduits demandés, robot d'indexation… Il ajoute alors la
 * classe `intro-done` à <html>, ce qui masque l'intro sans clignotement.
 */
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/site.config";
import { INTRO_SEEN_KEY } from "@/lib/intro";
import { PlayIcon, SoundOffIcon, SoundOnIcon } from "./Icons";

/** Au-delà de cette part de l'écran défilée, la vidéo se fige. */
const FREEZE_AT = 0.06;

export function IntroVideo() {
  const { intro, name } = siteConfig;
  const pathname = usePathname();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [firstPath] = useState(pathname);
  const [muted, setMuted] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const [progress, setProgress] = useState(0);

  // L'intro n'appartient qu'à la première page vue : on la retire dès qu'on change de page
  const gone = pathname !== firstPath;

  useEffect(() => {
    if (gone || document.documentElement.classList.contains("intro-done")) return;
    const v = videoRef.current;
    if (!v) return;

    // Mémorise qu'elle a été vue (utile seulement avec frequency: "session")
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      /* stockage indisponible */
    }

    const frozen = () => window.scrollY > window.innerHeight * FREEZE_AT;
    if (v.paused && !v.ended && !frozen()) {
      v.muted = true;
      v.play().catch(() => setBlocked(true));
    }

    // Défilement : on fige la vidéo, et on la relance si l'on revient tout en haut
    const onScroll = () => {
      if (frozen()) {
        if (!v.paused) v.pause();
      } else if (window.scrollY <= 2 && v.paused) {
        if (v.ended) v.currentTime = 0; // terminée : on la relance depuis le début
        v.play().catch(() => {});
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [gone]);

  useEffect(() => {
    if (gone) document.documentElement.classList.add("intro-done");
  }, [gone]);

  if (gone) return null;

  function toggleSound() {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  }

  function playManually() {
    videoRef.current
      ?.play()
      .then(() => setBlocked(false))
      .catch(() => {});
  }

  function enterSite() {
    const h = sectionRef.current?.offsetHeight ?? window.innerHeight;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: h, behavior: smooth ? "smooth" : "auto" });
  }

  return (
    <section
      id="intro"
      ref={sectionRef}
      aria-label={`Bienvenue chez ${name}`}
      className="sticky top-0 z-0 h-[100svh] shrink-0 overflow-hidden bg-ink text-cream"
    >
      {/* Fond flou (visible sur écran large, autour de la vidéo portrait) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={intro.poster} alt="" aria-hidden="true" loading="lazy" className="intro-backdrop" />

      <video
        id="intro-video"
        ref={videoRef}
        className="intro-video"
        src={intro.video}
        poster={intro.poster}
        muted
        playsInline
        preload="none"
        onPlaying={() => setBlocked(false)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration) setProgress(v.currentTime / v.duration);
        }}
        onEnded={() => setProgress(1)}
        aria-hidden="true"
      />

      {/* Dégradés pour la lisibilité des textes */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/50 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink/70 to-transparent" />

      {/* Haut : son · logo */}
      <div className="absolute inset-x-0 top-0 grid grid-cols-[1fr_auto_1fr] items-center px-5 pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-8">
        <div>
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={!muted}
            aria-label={muted ? "Activer le son" : "Couper le son"}
            className="-ml-2 p-2 transition-opacity hover:opacity-70"
          >
            {muted ? <SoundOffIcon width={22} height={22} /> : <SoundOnIcon width={22} height={22} />}
          </button>
        </div>
        <p className="font-serif text-[1.05rem] font-medium uppercase leading-none tracking-logo sm:text-[1.2rem]">
          <span className="pl-[0.32em]">{name}</span>
        </p>
        <div />
      </div>

      {/* Lecture automatique refusée (ex. iPhone en mode économie d'énergie) */}
      {blocked && (
        <button
          type="button"
          onClick={playManually}
          aria-label="Lancer la vidéo"
          className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cream/70 bg-ink/30 backdrop-blur-sm transition-colors hover:bg-ink/50"
        >
          <PlayIcon width={28} height={28} />
        </button>
      )}

      {/* Bas : entrer + progression + invitation à défiler */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-6 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <button type="button" onClick={enterSite} className="btn btn-light">
          Entrer sur le site
        </button>
        <div className="h-px w-full max-w-xs bg-cream/25" aria-hidden="true">
          <div
            className="h-full bg-cream transition-[width] duration-300 ease-linear"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <span aria-hidden="true" className="intro-scroll-cue block h-8 w-px bg-cream/60" />
      </div>
    </section>
  );
}
