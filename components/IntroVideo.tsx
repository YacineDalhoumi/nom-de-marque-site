"use client";

/**
 * Vidéo d'ouverture plein écran, jouée avant d'entrer sur le site.
 * Réglages (activation, fréquence, fichiers) : bloc `intro` de site.config.ts.
 *
 * Le script `introBootScript` (lib/intro.ts, inséré par app/layout.tsx) décide avant tout
 * affichage si l'intro doit être sautée : déjà vue pendant la visite,
 * mouvements réduits demandés, robot d'indexation… Il ajoute alors la
 * classe `intro-done` à <html>, ce qui masque l'intro sans clignotement.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/site.config";
import { INTRO_SEEN_KEY as SEEN_KEY } from "@/lib/intro";
import { PlayIcon, SoundOffIcon, SoundOnIcon } from "./Icons";

const FADE_MS = 900;

export function IntroVideo() {
  const { intro, name } = siteConfig;
  const videoRef = useRef<HTMLVideoElement>(null);
  const enterRef = useRef<HTMLButtonElement>(null);
  const [phase, setPhase] = useState<"show" | "leaving" | "gone">("show");
  const [muted, setMuted] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const [progress, setProgress] = useState(0);

  const leave = useCallback(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* stockage indisponible */
    }
    setPhase("leaving");
    setTimeout(() => {
      videoRef.current?.pause();
      document.documentElement.classList.add("intro-done");
      setPhase("gone");
    }, FADE_MS);
  }, []);

  useEffect(() => {
    if (document.documentElement.classList.contains("intro-done")) return;
    const v = videoRef.current;
    if (!v) return;
    if (v.ended) {
      leave();
      return;
    }
    if (v.paused) {
      v.muted = true;
      v.play().catch(() => setBlocked(true));
    }
    enterRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && leave();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [leave]);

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
      .catch(() => leave());
  }

  if (phase === "gone") return null;

  return (
    <div
      id="intro"
      role="dialog"
      aria-modal="true"
      aria-label={`Bienvenue chez ${name}`}
      className={`fixed inset-0 z-[100] overflow-hidden bg-ink text-cream transition-opacity ease-soft ${
        phase === "leaving" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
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
        onEnded={leave}
        onPlaying={() => setBlocked(false)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration) setProgress(v.currentTime / v.duration);
        }}
        aria-hidden="true"
      />

      {/* Dégradés pour la lisibilité des textes */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/50 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink/70 to-transparent" />

      {/* Haut : son · logo · passer */}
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
        <div className="flex justify-end">
          <button
            type="button"
            onClick={leave}
            className="-mr-2 p-2 text-[0.7rem] uppercase tracking-label transition-opacity hover:opacity-70"
          >
            Passer
          </button>
        </div>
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

      {/* Bas : entrer + progression */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-7 px-5 pb-[max(2rem,env(safe-area-inset-bottom))]">
        <button ref={enterRef} type="button" onClick={leave} className="btn btn-light">
          Entrer sur le site
        </button>
        <div className="h-px w-full max-w-xs bg-cream/25" aria-hidden="true">
          <div
            className="h-full bg-cream transition-[width] duration-300 ease-linear"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
