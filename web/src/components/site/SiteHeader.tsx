"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/data/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ThemeToggle } from "@/components/site/ThemeToggle";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Menu is "open for a given path", so navigating closes it automatically.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const solid = scrolled || open;
  // The home hero is always dark (text over video), so the transparent header
  // above it stays dark too — even in light mode.
  const overDarkHero = pathname === "/" && !solid;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${overDarkHero ? "theme-dark" : ""} ${
        solid ? "border-b border-line bg-ink/90 backdrop-blur-md" : "border-b border-transparent bg-gradient-to-b from-ink/70 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[var(--header-height)] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" className="flex items-center" aria-label="Invision Creative — home">
          <BrandLogo className="h-9 w-auto sm:h-10" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`label text-[12px] transition-colors ${
                isActive(item.href) ? "text-bone" : "text-muted hover:text-bone"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/portal" className="label text-[12px] text-subtle transition-colors hover:text-bone">
            Client login
          </Link>
          <ThemeToggle />
          <Link
            href="/contact"
            className="rounded-sm bg-brand px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-brand-bright"
          >
            Book a site visit
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
        <ThemeToggle />
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          <span className="relative block h-3 w-6" aria-hidden>
            <span className={`absolute left-0 h-px w-6 bg-bone transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-px w-6 bg-bone transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-var(--header-height))] overflow-y-auto border-t border-line bg-ink px-5 pb-10 pt-6 md:hidden"
      >
        <nav className="flex flex-col" aria-label="Mobile">
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-display flex items-baseline justify-between border-b border-line py-5 text-3xl font-bold uppercase text-bone"
            >
              {item.label}
              <span className="label text-subtle">0{i + 1}</span>
            </Link>
          ))}
          <Link href="/portal" className="label py-5 text-muted">
            Client login →
          </Link>
          <Link href="/contact" className="mt-4 rounded-sm bg-brand py-4 text-center font-semibold text-white">
            Book a site visit
          </Link>
        </nav>
      </div>
    </header>
  );
}
