"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/content/site";

export function useActiveSection() {
  const pathname = usePathname();
  const [section, setSection] = useState("");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = "";
      for (const item of navigation) {
        const element = document.getElementById(item.id);
        if (element && element.getBoundingClientRect().top <= 150) current = item.id;
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        current = navigation.at(-1)?.id ?? current;
      }
      setSection(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [pathname]);
  return pathname.startsWith("/work/") ? "work" : ["/", "/portfolio"].includes(pathname.replace(/\/$/, "") || "/") ? section : "";
}
