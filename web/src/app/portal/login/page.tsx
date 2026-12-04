import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "./LoginForm";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";

export const metadata: Metadata = {
  title: "Client Portal Sign In | Invision Creative",
  description: "Securely sign in to access and download your photography, video, and 3D digital assets.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-ink flex flex-col justify-between py-12 px-6 lg:px-8">
      {/* Top Header branding */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex justify-between items-center">
        <Link href="/" className="group flex items-center gap-2">
          <BrandLogo alt="Invision Creative" className="h-10 w-auto object-contain transition-transform group-hover:scale-102" />
        </Link>
        <Link href="/" className="text-xs font-bold uppercase tracking-wider text-muted hover:text-bone transition-colors">
          Back to site
        </Link>
      </div>

      {/* Main card section */}
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3">
            <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-[var(--brand-creative)]">
              Secure Delivery
            </span>
            <div className="h-px w-8 bg-line-strong" />
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-subtle">
              Client Area
            </span>
          </div>

          <h2 className="mt-4 font-serif text-3xl tracking-tight text-bone uppercase">
            Access Assets
          </h2>
          <p className="mt-2 text-xs text-muted max-w-xs mx-auto">
            Log in to view and download your media packages in full resolution.
          </p>
        </div>

        <Suspense fallback={
          <div className="flex justify-center py-12 bg-ink-raised rounded-2xl border border-line shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
            <div className="flex items-center gap-2 text-muted text-xs font-semibold uppercase tracking-wider">
              <svg className="animate-spin h-4 w-4 text-[var(--brand-creative)]" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Initializing...
            </div>
          </div>
        }>
          <LoginForm />
        </Suspense>
      </div>

      {/* Footer copyright */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center mt-12">
        <p className="text-[10px] text-subtle font-medium">
          © {new Date().getFullYear()} Invision Creative. Shared assets portal.
        </p>
      </div>
    </div>
  );
}
