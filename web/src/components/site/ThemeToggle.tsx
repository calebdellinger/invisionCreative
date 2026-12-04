"use client";

import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";
export const THEME_STORAGE_KEY = "ic-theme";

const THEME_COLORS: Record<Theme, string> = { dark: "#0b0b0a", light: "#ffffff" };

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

/** Re-render whenever <html data-theme> changes (this tab or another switch). */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-transition");
  if (theme === "light") root.dataset.theme = "light";
  else delete root.dataset.theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* storage blocked — the choice just won't persist */
  }
  window.setTimeout(() => root.classList.remove("theme-transition"), 350);
}

/**
 * Light/dark switch. The knob position and icon are driven by CSS off
 * <html data-theme>, so there's no flash or hydration mismatch; React only
 * needs the value for aria-checked and the tooltip.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore<Theme>(subscribe, readTheme, () => "dark");

  const toggle = () => applyTheme(readTheme() === "light" ? "dark" : "light");

  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === "light"}
      aria-label="Light mode"
      title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      onClick={toggle}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border border-line-strong bg-ink-high p-0.5 transition-colors hover:border-bone/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright ${className}`}
    >
      <span className="theme-switch-knob flex h-[1.375rem] w-[1.375rem] items-center justify-center rounded-full bg-bone text-ink shadow-sm transition-transform duration-300">
        {/* Moon (dark mode) */}
        <svg viewBox="0 0 16 16" className="theme-icon-moon h-3 w-3" fill="currentColor" aria-hidden>
          <path d="M13.5 9.6A5.75 5.75 0 0 1 6.4 2.5a5.75 5.75 0 1 0 7.1 7.1Z" />
        </svg>
        {/* Sun (light mode) */}
        <svg viewBox="0 0 16 16" className="theme-icon-sun h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <circle cx="8" cy="8" r="2.75" fill="currentColor" stroke="none" />
          <path d="M8 1.25v1.5M8 13.25v1.5M1.25 8h1.5M13.25 8h1.5M3.2 3.2l1.06 1.06M11.74 11.74l1.06 1.06M3.2 12.8l1.06-1.06M11.74 4.26l1.06-1.06" strokeLinecap="round" />
        </svg>
      </span>
    </button>
  );
}
