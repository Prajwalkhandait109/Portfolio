"use client";

import Link, { useLinkStatus } from "next/link";
import type { ReactNode } from "react";

function NavigationFeedback() {
  const { pending } = useLinkStatus();
  if (!pending) return null;
  return <span className="case-navigation-status" role="status"><span className="case-loading-spinner" aria-hidden="true" />Opening case study...</span>;
}

/** Keep native links and Next's prefetching; feedback follows actual router state. */
export function CaseStudyLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return <Link href={href} className={className} prefetch={true}>{children}<NavigationFeedback /></Link>;
}
