import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

/** Client portal auth (Supabase session refresh + redirects). */
export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: ["/portal/:path*"],
};
