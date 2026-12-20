"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { useActiveSection } from "./use-active-section";

type MobileNavProps = {
  items: ReadonlyArray<{ label: string; href: string }>;
  resumeHref: string | null;
};

/**
 * Small-screen menu built on <details>, so it opens by touch, mouse, Enter or
 * Space before any script has loaded. The script only adds conveniences:
 * close on Escape, on an outside tap, after choosing a link, and when the
 * layout switches to the desktop navigation.
 */
export function MobileNav({ items, resumeHref }: MobileNavProps) {
  const active = useActiveSection();
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);

  const close = useCallback((returnFocus = false) => {
    const details = detailsRef.current;
    if (!details?.open) return;
    details.open = false;
    if (returnFocus) summaryRef.current?.focus();
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close(true);
    }
    function onPointerDown(event: PointerEvent) {
      if (!detailsRef.current?.contains(event.target as Node)) close();
    }
    function onBreakpoint() {
      if (desktop.matches) close();
    }
    function onFocus(event: FocusEvent) {
      if (!detailsRef.current?.contains(event.target as Node)) close();
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocus);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocus);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [close]);

  const linkClass =
    "header-nav-link mobile-nav-link flex min-h-12 items-center justify-between border-t border-rule text-md font-medium";

  return (
    <details ref={detailsRef} className="mobile-menu group md:hidden">
      <summary
        ref={summaryRef}
        className="button button-primary cursor-pointer list-none text-sm select-none [&::-webkit-details-marker]:hidden"
      >
        Menu
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M2 6.5h14"
            className="origin-center transition-transform duration-200 group-open:translate-y-[2.5px] group-open:rotate-45"
          />
          <path
            d="M2 11.5h14"
            className="origin-center transition-transform duration-200 group-open:-translate-y-[2.5px] group-open:-rotate-45"
          />
        </svg>
      </summary>

      <button type="button" tabIndex={-1} aria-label="Close navigation" className="menu-backdrop" onClick={() => close(true)} />
      <nav
        aria-label="Primary"
        className="mobile-menu-panel absolute inset-x-0 top-full border-b border-rule bg-paper shadow-[0_12px_24px_-16px_rgb(22_21_15/0.35)]"
      >
        <ul className="shell pb-3">
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={linkClass} aria-current={active === item.href.split("#")[1] ? "location" : undefined} onClick={() => close()}>
                {item.label}
              </Link>
            </li>
          ))}
          {resumeHref ? (
            <li>
              <a href={resumeHref} className="button button-primary my-3 w-full" onClick={() => close()}>
                Resume{" "}
                <span className="caption text-current">PDF</span>
              </a>
            </li>
          ) : null}
        </ul>
      </nav>
    </details>
  );
}
