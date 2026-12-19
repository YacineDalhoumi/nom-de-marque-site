"use client";

import { useState, type FormEvent } from "react";

const subjects = [
  "Une question sur un produit",
  "Ma commande",
  "Un échange ou un retour",
  "Presse et partenariats",
  "Autre",
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
    }).catch(() => null);
    if (res?.ok) {
      setStatus("done");
      return;
    }
    const data = await res?.json().catch(() => ({}));
    setMessage(data?.message ?? "Votre message n'a pas pu être envoyé. Réessayez dans un instant.");
    setStatus("error");
  }

  if (status === "done") {
    return (
      <div role="status" className="py-10">
        <p className="font-serif text-3xl">Merci pour votre message.</p>
        <p className="mt-3 text-muted">L&apos;un de nous vous répond sous 48 heures ouvrées.</p>
      </div>
    );
  }

  const label = "eyebrow block text-muted";
  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Nom
          </label>
          <input id="name" name="name" required autoComplete="name" className="field" />
        </div>
        <div>
          <label htmlFor="email" className={label}>
            E-mail
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className="field" />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className={label}>
          Sujet
        </label>
        <select id="subject" name="subject" className="field cursor-pointer" defaultValue={subjects[0]}>
          {subjects.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className={label}>
          Message
        </label>
        <textarea id="message" name="message" required rows={6} className="field resize-y" />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <p className="text-xs leading-relaxed text-muted">
        Vos informations servent uniquement à vous répondre. Voir notre politique de confidentialité.
      </p>
      {status === "error" && (
        <p role="alert" className="text-sm text-accent">
          {message}
        </p>
      )}
      <button type="submit" disabled={status === "loading"} className="btn btn-dark w-full sm:w-auto">
        {status === "loading" ? "Envoi…" : "Envoyer"}
      </button>
    </form>
  );
}
