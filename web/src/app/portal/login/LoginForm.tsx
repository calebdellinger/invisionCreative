"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      // Successful login
      const from = searchParams.get("from");
      router.push(from && from.startsWith("/portal") ? from : "/portal");
      router.refresh();
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleLogin} className="space-y-5 rounded-2xl border border-line bg-ink/80 p-8 shadow-[0_8px_30px_rgb(0,0,0,0.02)] backdrop-blur-md">
      <div className="space-y-1">
        <label className="text-xs font-bold uppercase tracking-wider text-muted" htmlFor="email">
          Email Address
        </label>
        <input
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@company.com"
          className="w-full rounded-xl border border-line bg-ink-high px-4 py-3 text-sm text-bone placeholder-subtle outline-none transition-all focus:border-[var(--brand-creative)] focus:bg-ink-high focus:ring-2 focus:ring-[var(--brand-creative)]/15"
          required
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs font-bold uppercase tracking-wider text-muted" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          type="password"
          name="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full rounded-xl border border-line bg-ink-high px-4 py-3 text-sm text-bone placeholder-subtle outline-none transition-all focus:border-[var(--brand-creative)] focus:bg-ink-high focus:ring-2 focus:ring-[var(--brand-creative)]/15"
          required
        />
      </div>

      {error && (
        <div className="rounded-lg bg-red-500/10 p-3 text-xs text-red-300 font-medium">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="relative w-full rounded-xl bg-brand py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-brand-bright active:scale-[0.98] disabled:opacity-75 flex items-center justify-center cursor-pointer"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Signing In...
          </span>
        ) : (
          "Sign In"
        )}
      </button>
    </form>
  );
}
