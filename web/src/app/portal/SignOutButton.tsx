"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SignOutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  async function handleSignOut() {
    setLoading(true);
    await supabase.auth.signOut();
    router.push("/portal/login");
    router.refresh();
  }

  return (
    <button
      onClick={handleSignOut}
      disabled={loading}
      className="text-xs font-bold uppercase tracking-wider text-muted hover:text-bone transition-colors disabled:opacity-50 cursor-pointer"
    >
      {loading ? "Signing Out..." : "Sign Out"}
    </button>
  );
}
