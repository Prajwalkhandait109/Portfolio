import Link from "next/link";
import { profile } from "@/content/profile";
import { navigation } from "@/content/site";
import { getResume } from "@/lib/resume";
import { MobileNav } from "./mobile-nav";
import { Monogram } from "./monogram";

type SiteHeaderProps = {
  /** Show the name beside the monogram. Off on the homepage, where the name is the page heading. */
  showName?: boolean;
};

export function SiteHeader({ showName = false }: SiteHeaderProps) {
  const resume = getResume();
  const items = navigation.map((item) => ({ label: item.label, href: `/#${item.id}` }));

  return (
    <header className="no-print sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur-sm">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={`${profile.name}, home`}
          className="-ml-1.5 flex min-h-11 min-w-11 items-center gap-3 px-1.5"
        >
          <Monogram className="size-8 flex-none" />
          {showName ? <span className="text-sm font-semibold tracking-tight">{profile.name}</span> : null}
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="-mr-3.5 flex items-center">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-11 items-center px-3.5 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {resume ? (
              <li>
                <a
                  href={resume.href}
                  className="flex min-h-11 items-center gap-1.5 px-3.5 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
                >
                  Resume{" "}
                  <span className="caption">PDF</span>
                </a>
              </li>
            ) : null}
          </ul>
        </nav>

        <MobileNav items={items} resumeHref={resume?.href ?? null} />
      </div>
    </header>
  );
}
