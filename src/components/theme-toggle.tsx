"use client";

import { useSyncExternalStore } from "react";

const key = "portfolio-theme";
let transitionTimer: ReturnType<typeof setTimeout> | undefined;
function applyTheme(sunset: boolean, animate = false) {
  const root = document.documentElement;
  clearTimeout(transitionTimer);
  if (animate) {
    root.classList.add("theme-changing");
    transitionTimer = setTimeout(() => root.classList.remove("theme-changing"), 850);
  }
  root.dataset.theme = sunset ? "sunset" : "daylight";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", sunset ? "#231f3a" : "#fff9ed");
  window.dispatchEvent(new Event("portfolio-theme-change"));
}
function savedTheme() { try { return localStorage.getItem(key); } catch { return null; } }
function subscribe(notify: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const syncSystem = () => { if (!savedTheme()) applyTheme(media.matches); };
  const syncStorage = (event: StorageEvent) => {
    if (event.key === key || event.key === null) applyTheme(savedTheme() === "sunset" || (!savedTheme() && media.matches));
  };
  window.addEventListener("portfolio-theme-change", notify);
  window.addEventListener("storage", syncStorage);
  media.addEventListener("change", syncSystem);
  return () => {
    window.removeEventListener("portfolio-theme-change", notify);
    window.removeEventListener("storage", syncStorage);
    media.removeEventListener("change", syncSystem);
  };
}

export function ThemeToggle() {
  const sunset = useSyncExternalStore(subscribe, () => document.documentElement.dataset.theme === "sunset", () => false);
  const label = sunset ? "Switch to daylight theme" : "Switch to sunset theme";
  return <button type="button" className="theme-toggle" aria-label={label} title={label} aria-pressed={sunset} onClick={() => {
    try { localStorage.setItem(key, sunset ? "daylight" : "sunset"); } catch { /* The theme still works without storage. */ }
    applyTheme(!sunset, true);
  }}>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <g className="theme-sun"><circle cx="12" cy="10" r="4" /><path d="M12 2v1M4 10H3m18 0h-1M5.6 3.6l1 1m10.8 0 1-1" /></g>
      <path d="M3 17h18M6 21h12" />
    </svg>
  </button>;
}
