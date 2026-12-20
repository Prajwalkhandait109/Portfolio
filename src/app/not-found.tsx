import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist.",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader showName />
      <main id="main" tabIndex={-1} className="shell flex-1 pt-16 pb-24 lg:pt-24">
        <p className="caption">Error 404</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.035em]">Page not found</h1>
        <p className="mt-5 max-w-[32rem] text-md text-ink-soft">
          There is nothing at this address. The homepage has my work, projects and contact details.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-8">
          <Link href="/" className="arrow-link text-base">
            <span>Go to the homepage</span>
            <ArrowRight />
          </Link>
          <Link href="/portfolio/#work" className="arrow-link text-base">
            <span>View selected work</span>
            <ArrowRight />
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
