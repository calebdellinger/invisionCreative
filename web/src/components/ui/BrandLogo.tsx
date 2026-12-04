/**
 * Renders both logo files; CSS tokens (--logo-on-dark / --logo-on-light in
 * globals.css) decide which one shows, so it's correct before hydration and
 * inside `.theme-dark` sections.
 */
export function BrandLogo({ className = "", alt = "" }: { className?: string; alt?: string }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo_white.svg" alt={alt} className={className} style={{ display: "var(--logo-on-dark)" }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/logo_dark.svg"
        alt={alt}
        className={className}
        style={{ display: "var(--logo-on-light)" }}
      />
    </>
  );
}
