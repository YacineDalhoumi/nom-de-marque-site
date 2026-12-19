import { forwardForm, isEmail, clean } from "@/lib/forms";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  if (clean(body.website)) return Response.json({ ok: true }); // champ piège anti-robots
  if (!isEmail(body.email)) {
    return Response.json({ message: "Cette adresse e-mail ne semble pas valide." }, { status: 400 });
  }
  const ok = await forwardForm("newsletter", { email: body.email });
  return ok
    ? Response.json({ ok: true })
    : Response.json({ message: "Une erreur est survenue. Réessayez dans un instant." }, { status: 502 });
}
