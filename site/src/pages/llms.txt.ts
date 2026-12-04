/**
 * /llms.txt — a plain-text summary of the site for AI assistants and answer
 * engines (ChatGPT, Perplexity, Claude, Google AI Overviews). Built from the
 * same data as the pages, so it never drifts out of date.
 * Format: https://llmstxt.org
 */
import type { APIRoute } from "astro";
import { PROCESS, SERVICES, SITE } from "../data/site";
import { STATES, stateHref } from "../data/locations";

export const GET: APIRoute = () => {
  const abs = (p: string) => new URL(p, SITE.url).href;
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description} Serving contractors in ${STATES.map((s) => s.name).join(", ")}.`,
    "",
    `${SITE.name} photographs and films construction projects for contractors, builders and trades: progress, crews, equipment, demolition, roofing and finished work. Photo and video are captured in the same site visit and delivered to a private, password-protected client gallery. Social media (vertical edits, captions and posting) is offered only as an add-on to a photo or video package — never on its own.`,
    "",
    "## Services",
    "",
    ...SERVICES.map((s) => `- [${s.title}](${abs(s.href)}): ${s.blurb}`),
    `- [Social media add-on](${abs("/services/social-media")}): Vertical edits, captions and scheduled posting from your own footage — only with a photo or video package.`,
    "",
    "## Service areas",
    "",
    ...STATES.map((s) => `- [${s.name}](${abs(stateHref(s))}): ${s.cities.map((c) => c.name).join(", ")}.`),
    "",
    "## How it works",
    "",
    ...PROCESS.map((p) => `${p.step}. ${p.title} — ${p.body}`),
    "",
    "## Contact",
    "",
    `- [Book a site visit](${abs("/contact")})`,
    `- Email: ${SITE.email}`,
    ...(SITE.phone ? [`- Phone: ${SITE.phone}`] : []),
    "",
    "## Optional",
    "",
    `- [About](${abs("/about")})`,
    `- [All locations](${abs("/locations")})`,
    `- [Privacy policy](${abs("/privacy")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
