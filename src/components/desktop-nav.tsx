"use client";

import { SectionLink } from "./section-link";
import { navigation } from "@/content/site";
import { useActiveSection } from "./use-active-section";

export function DesktopNav({ resumeHref }: { resumeHref: string | null }) {
  const active = useActiveSection();
  return <nav aria-label="Primary" className="hidden md:block"><ul className="flex items-center">
    {navigation.map(item => <li key={item.id}><SectionLink href={`/portfolio/#${item.id}`} className="header-nav-link" active={active === item.id}>{item.label}</SectionLink></li>)}
    {resumeHref ? <li className="ml-3"><a href={resumeHref} className="button button-primary">Resume <span className="caption text-current">PDF</span></a></li> : null}
  </ul></nav>;
}
