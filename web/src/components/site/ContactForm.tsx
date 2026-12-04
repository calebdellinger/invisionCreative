"use client";

import { useState } from "react";

/**
 * Netlify Forms submission. Netlify detects the form from the static
 * blueprint in /public/__forms.html (field names must match), and we POST
 * to that file as url-encoded data. Notifications: Netlify → Site → Forms.
 */
const FORM_NAME = "project-inquiry";

const SERVICES = ["Photography", "Video", "Drone & 3D scanning", "AI integrations", "Social add-on"];
const TIMELINES = ["Within 2 weeks", "This month", "1–3 months", "Just planning"];
const BUDGETS = ["Under $2,500", "$2,500–$7,500", "$7,500–$20,000", "$20,000+", "Not sure yet"];

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 w-full rounded-sm border border-line bg-ink-high px-4 py-3 text-bone placeholder:text-subtle focus:border-brand focus:outline-none";
const labelCls = "label text-[11px] text-muted";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    // Multiple checkboxes → one readable field
    const services = data.getAll("services").join(", ");
    data.delete("services");
    data.set("services", services);

    setStatus("sending");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-brand/50 bg-ink-raised p-10" role="status">
        <p className="label text-brand-bright">Received</p>
        <p className="font-display mt-4 text-3xl font-bold uppercase text-bone">Thanks — we’re on it.</p>
        <p className="mt-4 text-muted">You’ll hear back within one business day with next steps and a few questions about the site.</p>
      </div>
    );
  }

  return (
    <form name={FORM_NAME} onSubmit={onSubmit} className="space-y-6 border border-line bg-ink-raised p-6 sm:p-10">
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <p className="hidden">
        <label>
          Don’t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className={labelCls}>Name *</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className={labelCls}>Company</span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
        <label className="block">
          <span className={labelCls}>Email *</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="block">
          <span className={labelCls}>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" className={field} />
        </label>
      </div>

      <fieldset>
        <legend className={labelCls}>What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <label key={s} className="cursor-pointer">
              <input type="checkbox" name="services" value={s} className="peer sr-only" />
              <span className="inline-block rounded-sm border border-line px-3.5 py-2 text-sm text-muted transition-colors peer-checked:border-brand peer-checked:bg-brand/15 peer-checked:text-bone peer-focus-visible:outline peer-focus-visible:outline-brand-bright">
                {s}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className={labelCls}>Timeline</span>
          <select name="timeline" defaultValue="" className={field}>
            <option value="" disabled>
              Select…
            </option>
            {TIMELINES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={labelCls}>Budget</span>
          <select name="budget" defaultValue="" className={field}>
            <option value="" disabled>
              Select…
            </option>
            {BUDGETS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className={labelCls}>Project & location</span>
        <textarea
          name="message"
          rows={5}
          placeholder="What are you building, where, and what phase is it in?"
          className={field}
        />
      </label>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-sm bg-brand px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand-bright disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send inquiry"}
        </button>
        {status === "error" && (
          <p className="text-sm text-red-300" role="alert">
            Something went wrong. Email us directly instead.
          </p>
        )}
      </div>
    </form>
  );
}
