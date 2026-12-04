/**
 * Contact form handler → emails the inquiry to your inbox via Cloudflare Email.
 *
 * Protection, in order:
 *  1. Honeypot field (bots fill hidden inputs) → silently "succeed".
 *  2. Cloudflare Turnstile token verified server-side.
 *  3. Field validation + length limits; plain-text email only (no HTML injection),
 *     header values stripped of line breaks.
 *  4. The email binding can only send to ONE fixed address (wrangler.jsonc),
 *     so the form can't be used to email anyone else.
 *
 * Responds with JSON when the browser asks for it (the normal JS path),
 * otherwise redirects to /contact/thanks or /contact/error (no-JS fallback).
 */
import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";

export const prerender = false;

const LIMITS = { name: 120, company: 160, email: 254, phone: 40, services: 300, timeline: 60, budget: 60, message: 5000 } as const;
type Field = keyof typeof LIMITS;

const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;

/** No line breaks allowed in anything that ends up in an email header. */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

class FormError extends Error {}

async function verifyTurnstile(token: string, secret: string, ip: string | null): Promise<{ ok: boolean; codes: string[] }> {
  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  if (!res.ok) return { ok: false, codes: [`http-${res.status}`] };
  const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
  return { ok: data.success === true, codes: data["error-codes"] ?? [] };
}

export const POST: APIRoute = async ({ request, redirect }) => {
  const wantsJson = (request.headers.get("accept") ?? "").includes("application/json");
  const reply = (ok: boolean, error?: string, status = ok ? 200 : 400) =>
    wantsJson
      ? new Response(JSON.stringify(ok ? { ok } : { ok, error }), {
          status,
          headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
        })
      : redirect(ok ? "/contact/thanks" : "/contact/error", 303);

  // Typed from wrangler.jsonc by `wrangler types` (worker-configuration.d.ts).
  // Secrets can still be missing at runtime, so they're checked below.
  const e = env;

  try {
    let form: FormData;
    try {
      form = await request.formData();
    } catch {
      throw new FormError("The form couldn’t be read.");
    }

    // 1. Honeypot — pretend it worked so bots learn nothing.
    if (String(form.get("company_website") ?? "").trim()) return reply(true);

    // 2. Turnstile
    const secret = e.TURNSTILE_SECRET_KEY;
    if (!secret) {
      console.error("Contact form: TURNSTILE_SECRET_KEY is not set");
      return reply(false, "The form is temporarily unavailable.", 503);
    }
    const token = String(form.get("cf-turnstile-response") ?? "");
    if (!token) throw new FormError("Please complete the spam check.");
    const check = await verifyTurnstile(token, secret, request.headers.get("CF-Connecting-IP"));
    if (!check.ok) {
      // "invalid-input-secret" = TURNSTILE_SECRET_KEY doesn't belong to the widget;
      // "invalid-input-response" / "timeout-or-duplicate" = bad or reused token.
      console.warn("Contact form: Turnstile rejected", check.codes.join(",") || "no error codes");
      throw new FormError("The spam check failed — please try again.");
    }

    // 3. Validate
    const read = (key: Field) => {
      const raw = key === "services" ? form.getAll("services").map(String).join(", ") : String(form.get(key) ?? "");
      const value = raw.trim();
      if (value.length > LIMITS[key]) throw new FormError(`The ${key} field is too long.`);
      return value;
    };
    const data = Object.fromEntries((Object.keys(LIMITS) as Field[]).map((k) => [k, read(k)])) as Record<Field, string>;

    if (!data.name) throw new FormError("Please add your name.");
    if (!EMAIL_RE.test(data.email)) throw new FormError("Please check your email address.");

    // 4. Send
    const mailer = e.CONTACT_EMAIL;
    const from = e.CONTACT_FROM_ADDRESS;
    const to = e.CONTACT_TO_ADDRESS;
    if (!mailer || !from || !to) {
      console.error("Contact form: CONTACT_EMAIL binding, CONTACT_FROM_ADDRESS or CONTACT_TO_ADDRESS missing");
      return reply(false, "The form is temporarily unavailable.", 503);
    }

    const who = oneLine(data.company ? `${data.name} (${data.company})` : data.name);
    const text = [
      `New project inquiry from invisioncreative.io`,
      ``,
      `Name:      ${data.name}`,
      `Company:   ${data.company || "—"}`,
      `Email:     ${data.email}`,
      `Phone:     ${data.phone || "—"}`,
      `Services:  ${data.services || "—"}`,
      `Timeline:  ${data.timeline || "—"}`,
      `Budget:    ${data.budget || "—"}`,
      ``,
      `Project & location:`,
      data.message || "—",
      ``,
      `— Reply to this email to answer ${data.name} directly.`,
    ].join("\n");

    await mailer.send({
      to,
      from,
      replyTo: oneLine(data.email),
      subject: oneLine(`New inquiry: ${who}`).slice(0, 200),
      text,
    });

    return reply(true);
  } catch (err) {
    if (err instanceof FormError) {
      console.warn("Contact form: rejected —", err.message);
      return reply(false, err.message);
    }
    console.error("Contact form: send failed", err);
    return reply(false, "We couldn’t send your message.", 502);
  }
};
