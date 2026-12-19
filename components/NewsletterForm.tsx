"use client";

import { useState, type FormEvent } from "react";
import { ArrowIcon } from "./Icons";

export function NewsletterForm({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("loading");
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form)),
    }).catch(() => null);
    if (res?.ok) {
      setStatus("done");
    } else {
      const data = await res?.json().catch(() => ({}));
      setMessage(data?.message ?? "Une erreur est survenue. Réessayez dans un instant.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p role="status" className="font-serif text-2xl italic">
        Merci, à très vite dans votre boîte aux lettres.
      </p>
    );
  }

  const border = tone === "dark" ? "border-ink" : "border-cream/60";
  return (
    <form onSubmit={onSubmit} className="w-full" noValidate={false}>
      <div className={`flex items-center border-b ${border}`}>
        <label htmlFor={`newsletter-${tone}`} className="sr-only">
          Votre adresse e-mail
        </label>
        <input
          id={`newsletter-${tone}`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Votre adresse e-mail"
          className="min-w-0 flex-1 bg-transparent py-3 text-base placeholder:text-current/50 focus:outline-none"
        />
        {/* champ invisible anti-robots */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button
          type="submit"
          disabled={status === "loading"}
          className="flex items-center gap-2 py-3 pl-4 text-[0.7rem] uppercase tracking-label transition-opacity hover:opacity-60 disabled:opacity-40"
        >
          S&apos;inscrire <ArrowIcon width={16} height={16} />
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="mt-3 text-sm">
          {message}
        </p>
      )}
    </form>
  );
}
