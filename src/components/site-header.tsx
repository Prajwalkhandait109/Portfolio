import { ThemeToggle } from "./theme-toggle";
import Link from "next/link";
import { profile } from "@/content/profile";
import { navigation } from "@/content/site";
import { getResume } from "@/lib/resume";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";
import { Monogram } from "./monogram";

type SiteHeaderProps = {
  /** Show the name beside the monogram. Off on the homepage, where the name is the page heading. */
  showName?: boolean;
};

export function SiteHeader({ showName = false }: SiteHeaderProps) {
  const resume = getResume();
  const items = navigation.map((item) => ({ label: item.label, href: `/portfolio/#${item.id}` }));

  return (
    <header className="no-print sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur-sm">
      <div className="shell flex h-16 items-center justify-between gap-4 md:h-20">
        <Link
          href="/"
          aria-label={`${profile.name}, home`}
          className="-ml-1.5 flex min-h-11 min-w-11 items-center gap-3 px-1.5"
        >
          <Monogram className="size-8 flex-none" />
          {showName ? <span className="brand-name">{profile.name}</span> : null}
        </Link>

        <div className="site-header-actions"><DesktopNav resumeHref={resume?.href ?? null} />

        <ThemeToggle />
        <MobileNav items={items} resumeHref={resume?.href ?? null} /></div>
      </div>
    </header>
  );
}
