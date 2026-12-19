/**
 * Transmet un formulaire (contact, newsletter) à un service externe.
 *
 * Définissez la variable d'environnement FORMS_WEBHOOK_URL avec l'adresse
 * d'un webhook (n8n, Make, Zapier, Formspree…) : chaque envoi y sera
 * transmis en JSON avec un champ `type` ("contact" ou "newsletter").
 * Sans cette variable, l'envoi est simplement affiché dans les logs.
 */
export async function forwardForm(type: "contact" | "newsletter", data: Record<string, string>) {
  const url = process.env.FORMS_WEBHOOK_URL;
  const payload = { type, ...data, receivedAt: new Date().toISOString() };
  if (!url) {
    console.info(`[${type}] FORMS_WEBHOOK_URL non définie, envoi non transmis :`, payload);
    return true;
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch (e) {
    console.error(`[${type}] échec de l'envoi au webhook`, e);
    return false;
  }
}

export const isEmail = (v: unknown): v is string =>
  typeof v === "string" && v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
