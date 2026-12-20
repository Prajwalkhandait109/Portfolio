"use client";

import Link from "next/link";
import { navigation } from "@/content/site";
import { useActiveSection } from "./use-active-section";

export function DesktopNav({ resumeHref }: { resumeHref: string | null }) {
  const active = useActiveSection();
  return <nav aria-label="Primary" className="hidden md:block"><ul className="flex items-center">
    {navigation.map(item => <li key={item.id}><Link href={`/portfolio/#${item.id}`} className="header-nav-link" aria-current={active === item.id ? "location" : undefined}>{item.label}</Link></li>)}
    {resumeHref ? <li className="ml-3"><a href={resumeHref} className="button button-primary">Resume <span className="caption text-current">PDF</span></a></li> : null}
  </ul></nav>;
}
