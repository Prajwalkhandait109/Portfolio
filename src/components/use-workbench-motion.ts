"use client";

import { useEffect, useRef } from "react";

/** Owns the scene's animation and releases every listener/tween on navigation. */
export function useWorkbenchMotion() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    let cancelled = false;
    let dispose = () => {};
    void import("gsap").then(({ gsap }) => {
      if (cancelled || !root.current) return;
      const figure = root.current;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const stage = figure.querySelector<HTMLDivElement>(".bench-stage")!;
        const select = gsap.utils.selector(figure);
        let inView = false;
        const timeline = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.5, defaults: { ease: "power2.inOut" } });
        timeline
          .set(select(".bench-code-reveal"), { attr: { width: 0 } })
          .set(select(".bench-cursor, .bench-complete"), { opacity: 0 })
          .set(select(".bench-signal"), { opacity: 0, strokeDashoffset: 178 })
          .set(select(".bench-halo"), { opacity: 0, scale: .5, transformOrigin: "50% 50%" })
          .fromTo(select(".bench-prompt"), { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: .6 }, .2)
          .to(select(".bench-notebook"), { y: -8, duration: .65 }, 0)
          .to(select(".bench-idea"), { y: -16, rotation: 5, transformOrigin: "50% 50%", duration: 1.2 }, 0)
          .to(select(".bench-notebook"), { y: 0, duration: .65 }, .7)
          .set(select(".bench-thinking, .bench-generating"), { opacity: 1 }, .8)
          .fromTo(select(".bench-thinking circle"), { opacity: .25 }, { opacity: 1, stagger: .18, duration: .25, repeat: 2, yoyo: true }, .8)
          .set(select(".bench-thinking"), { opacity: 0 }, 2);
        let at = 2;
        figure.querySelectorAll<SVGRectElement>(".bench-code-reveal").forEach((line, index) => {
          const width = Number(line.dataset.width);
          const characters = Number(line.dataset.characters);
          const duration = characters * .045;
          timeline
            .set(select(".bench-cursor"), { x: 0, y: 65 + index * 18, opacity: 1 }, at)
            .to(line, { attr: { width }, duration, ease: `steps(${characters})` }, at)
            .to(select(".bench-cursor"), { x: width + 3, duration, ease: `steps(${characters})` }, at);
          at += duration + .22;
        });
        timeline
          .set(select(".bench-generating"), { opacity: 0 }, at)
          .set(select(".bench-complete"), { opacity: 1 }, at)
          .to(select(".bench-cursor"), { opacity: .1, duration: .5, repeat: 3, yoyo: true }, at)
          .set(select(".bench-signal"), { opacity: 1 }, at)
          .to(select(".bench-signal"), { strokeDashoffset: 0, duration: 1.5, ease: "none" }, at)
          .to(select(".bench-halo"), { opacity: .85, scale: 1, duration: .4 }, at + 1.4)
          .to(select(".bench-halo"), { opacity: 0, scale: 2.5, duration: 1.2 }, at + 1.8)
          .to(select(".bench-led"), { fill: "#ffffff", duration: .3, repeat: 1, yoyo: true }, at + 1.4)
          .to(select(".bench-idea"), { y: 0, rotation: 0, duration: 1.4 }, at + 1.6)
          .to(select(".bench-signal"), { opacity: 0, duration: .3 }, at + 1.9);
        timeline.timeScale(2.5);
        const tiltX = gsap.quickTo(stage, "rotationX", { duration: .7, ease: "power2.out" });
        const tiltY = gsap.quickTo(stage, "rotationY", { duration: .7, ease: "power2.out" });
        const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
        const allowed = () => !document.hidden && inView;
        const resetTilt = () => { if (allowed()) { tiltX(0); tiltY(0); } };
        const sync = () => {
          timeline.paused(!allowed());
          if (!allowed()) {
            tiltX.tween.pause(); tiltY.tween.pause();
            gsap.set(stage, { rotationX: 0, rotationY: 0 });
          }
        };
        const move = (event: PointerEvent) => {
          if (!allowed() || !pointer.matches || event.pointerType !== "mouse") return;
          const bounds = figure.getBoundingClientRect();
          tiltY(((event.clientX - bounds.left) / bounds.width - .5) * 8);
          tiltX(((event.clientY - bounds.top) / bounds.height - .5) * -6);
        };
        const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); }, { threshold: .15 });
        observer.observe(figure);
        document.addEventListener("visibilitychange", sync);
        stage.addEventListener("pointermove", move);
        stage.addEventListener("pointerleave", resetTilt);
        sync();
        return () => {
          observer.disconnect();
          document.removeEventListener("visibilitychange", sync);
          stage.removeEventListener("pointermove", move);
          stage.removeEventListener("pointerleave", resetTilt);
        };
      }, figure);
      dispose = () => media.revert();
    }).catch(() => { /* Keep the static illustration when motion cannot load. */ });
    return () => { cancelled = true; dispose(); };
  }, []);
  return { root };
}
