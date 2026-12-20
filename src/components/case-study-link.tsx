"use client";

import Link, { useLinkStatus } from "next/link";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";

function NavigationFeedback({ message }: { message: string }) {
  const { pending } = useLinkStatus();
  if (!pending) return null;
  return createPortal(
    <div className="case-navigation-overlay">
      <div className="case-navigation-status" role="status"><span className="case-loading-spinner" aria-hidden="true" />{message}</div>
    </div>,
    document.body,
  );
}

type NavigationLinkProps = { href: string; className?: string; children: ReactNode };

/** Keep native links and Next's prefetching; feedback follows actual router state. */
function LoadingLink({ href, className, children, message }: NavigationLinkProps & { message: string }) {
  return <Link href={href} className={className} prefetch={true}>{children}<NavigationFeedback message={message} /></Link>;
}

export function CaseStudyLink(props: NavigationLinkProps) {
  return <LoadingLink {...props} message="Opening case study..." />;
}

export function PortfolioLink(props: NavigationLinkProps) {
  return <LoadingLink {...props} message="Opening portfolio..." />;
}
