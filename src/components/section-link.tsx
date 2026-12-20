"use client";

import Link from "next/link";
import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

let stopActiveTravel: (() => void) | undefined;

/** Same-page navigation with a bounded, interruptible easing curve. */
function travelTo(target: HTMLElement, href: string) {
  stopActiveTravel?.();
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const start = window.scrollY;
  const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 88;
  const end = Math.max(0, Math.min(start + target.getBoundingClientRect().top - inset, document.documentElement.scrollHeight - innerHeight));
  const distance = end - start;
  const duration = Math.min(1100, Math.max(550, Math.abs(distance) * .22));
  let frame = 0;
  let finished = false;
  const startedAt = performance.now();

  if (window.location.href !== href) window.history.pushState(null, "", href);

  const stop = () => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(frame);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("pointerdown", stop);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("popstate", stop);
    window.removeEventListener("resize", stop);
    motion.removeEventListener("change", onMotion);
    if (stopActiveTravel === stop) stopActiveTravel = undefined;
  };
  const arrive = () => {
    window.scrollTo({ top: end, behavior: "instant" });
    const heading = target.querySelector<HTMLElement>("h2, h1") ?? target;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    stop();
  };
  function onKey(event: KeyboardEvent) {
    if (["Escape", "Tab", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) stop();
  }
  function onMotion() { if (motion.matches) arrive(); }
  const tick = (now: number) => {
    if (!target.isConnected) { stop(); return; }
    const progress = Math.min(1, (now - startedAt) / duration);
    const eased = progress < .5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
    window.scrollTo({ top: start + distance * eased, behavior: "instant" });
    if (progress < 1) frame = requestAnimationFrame(tick);
    else arrive();
  };

  stopActiveTravel = stop;
  if (motion.matches || Math.abs(distance) < 2) { arrive(); return stop; }
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("pointerdown", stop, { passive: true });
  window.addEventListener("keydown", onKey);
  window.addEventListener("popstate", stop);
  window.addEventListener("resize", stop);
  motion.addEventListener("change", onMotion);
  frame = requestAnimationFrame(tick);
  return stop;
}

export function SectionLink({ href, className, active, onSelect, children }: {
  href: string;
  className?: string;
  active?: boolean;
  onSelect?: () => void;
  children: ReactNode;
}) {
  const cancel = useRef<(() => void) | undefined>(undefined);
  useEffect(() => () => cancel.current?.(), []);
  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const destination = new URL(event.currentTarget.href);
    const target = destination.hash ? document.getElementById(decodeURIComponent(destination.hash.slice(1))) : null;
    onSelect?.();
    if (destination.origin !== location.origin || destination.pathname !== location.pathname || !target) return;
    event.preventDefault();
    cancel.current = travelTo(target, destination.href);
  }
  return <Link href={href} className={className} aria-current={active ? "location" : undefined} onClick={onClick}>{children}</Link>;
}
