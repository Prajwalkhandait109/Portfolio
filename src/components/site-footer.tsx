import { profile } from "@/content/profile";
import { ArrowUp } from "./icons";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const linkClass =
    "flex min-h-11 min-w-11 items-center text-sm font-medium text-ink-soft underline decoration-rule decoration-1 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink";

  return (
    <footer className="border-t border-ink">
      <div className="shell flex flex-col gap-x-8 gap-y-2 py-6 md:flex-row md:items-center md:justify-between">
        <p className="caption">
          © {year} {profile.name}
        </p>
        <ul className="no-print flex flex-wrap items-center gap-x-6">
          <li>
            <a href={`mailto:${profile.email}`} className={linkClass}>
              Email
            </a>
          </li>
          <li>
            <a href={profile.links.github.href} className={linkClass} rel="me noopener">
              {profile.links.github.label}
            </a>
          </li>
          <li>
            <a href={profile.links.linkedin.href} className={linkClass} rel="me noopener">
              {profile.links.linkedin.label}
            </a>
          </li>
          <li>
            <a href="#top" className={`${linkClass} gap-1.5 no-underline`}>
              Back to top
              <ArrowUp />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
