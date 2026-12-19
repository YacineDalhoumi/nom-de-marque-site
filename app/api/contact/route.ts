import { forwardForm, isEmail, clean } from "@/lib/forms";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  if (clean(body.website)) return Response.json({ ok: true }); // champ piège anti-robots
  const name = clean(body.name, 120);
  const subject = clean(body.subject, 120);
  const message = clean(body.message, 5000);
  if (!name || !message || !isEmail(body.email)) {
    return Response.json({ message: "Merci de renseigner votre nom, votre e-mail et votre message." }, { status: 400 });
  }
  const ok = await forwardForm("contact", { name, email: body.email, subject, message });
  return ok
    ? Response.json({ ok: true })
    : Response.json(
        { message: "Votre message n'a pas pu être envoyé. Écrivez-nous directement par e-mail." },
        { status: 502 },
      );
}
