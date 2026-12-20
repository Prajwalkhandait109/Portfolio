import { CaseStudyLink } from "@/components/case-study-link";
import Link from "next/link";
import { FaceStory } from "./face-story";
import { Figure } from "@/components/figure";
import { ArrowDown, ArrowRight, ArrowUpRight } from "@/components/icons";
import { profile } from "@/content/profile";
import { caseStudies, caseStudyPath } from "@/content/work";
import { getResume } from "@/lib/resume";

export function Hero() {
  const resume = getResume();
  const faceAi = caseStudies[0];

  return (
    <section
      aria-labelledby="intro-heading"
      className="hero shell pt-10 pb-14 sm:pt-14 lg:pt-(--hero-pad-top) lg:pb-(--hero-pad-bottom)"
    >
      <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <h1
            id="intro-heading"
            className="portfolio-name"
          >
            <span className="block">{profile.givenName}</span> <span className="block">{profile.familyName}</span>
          </h1>

          <p className="role-highlight mt-[calc(1rem*var(--hero-space))]">
            <span className="font-semibold">{profile.role}</span>
            <span aria-hidden="true"> / </span>
            <span>{profile.focus}</span>
          </p>

          <p className="mt-[calc(1rem*var(--hero-space))] text-lg font-medium leading-tight">{profile.home.hook}</p>
          <p className="mt-[calc(0.75rem*var(--hero-space))] max-w-[34rem] text-base text-ink-soft">{profile.home.supporting}</p>

          {profile.availability ? (
            <p className="mt-[calc(1.25rem*var(--hero-space))] flex items-baseline gap-2.5 text-base font-medium">
              <span aria-hidden="true" className="size-2 flex-none translate-y-[-1px] bg-accent" />
              {profile.availability}
            </p>
          ) : null}

          <div className="mt-[calc(2rem*var(--hero-space))] flex flex-wrap gap-3">
            <Link href="/portfolio/#work" className="button button-primary">
              View industry work
              <ArrowDown />
            </Link>
            {resume ? (
              <a href={resume.href} className="button" aria-label="View resume (PDF)">
                Resume{" "}
                <span className="caption text-current">PDF</span>
              </a>
            ) : (
              <a href={`mailto:${profile.email}`} className="button">
                Email me
              </a>
            )}
          </div>

          <Link href="/" className="arrow-link mt-4 text-sm">
            <span>View the story</span>
            <ArrowRight />
          </Link>

          <ul className="mt-[calc(1rem*var(--hero-space))] flex flex-wrap gap-x-7">
            {[profile.links.github, profile.links.linkedin].map((link) => (
              <li key={link.href}>
                <a href={link.href} rel="me noopener" className="arrow-link text-base">
                  <span>{link.label}</span>
                  <ArrowUpRight />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Figure
          label="Face AI"
          className="max-w-[40rem] lg:col-span-7 lg:max-w-none"
          bodyClassName="py-(--hero-figure-pad)"
          caption={
            <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <CaseStudyLink href={caseStudyPath(faceAi)} className="arrow-link -my-2.5 text-sm">
                <span>Read the {faceAi.name} case study</span>
                <ArrowRight />
              </CaseStudyLink>
            </span>
          }
        >
          <p className="mb-6 max-w-[30rem] text-xl font-medium tracking-tight">{profile.home.flowIntro}</p>
          <FaceStory />
        </Figure>
      </div>
    </section>
  );
}
