import Link from "next/link";
import { CaseStudyLink, PortfolioLink } from "@/components/case-study-link";
import { EngineeringWorkbench } from "@/components/engineering-workbench";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { Monogram } from "@/components/monogram";
import { StoryScene } from "@/components/story-scene";
import { ThemeToggle } from "@/components/theme-toggle";
import { statusLine } from "@/content/experience";
import { metricValue, metrics } from "@/content/metrics";
import { profile, roleLine } from "@/content/profile";
import { storyChapters } from "@/content/story";
import { caseStudies, caseStudyPath, getCaseStudy, labPath } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";
import { getResume } from "@/lib/resume";

export const metadata = pageMetadata({
  description: `${profile.name}. ${profile.home.supporting}`,
  path: "/",
  imagePath: "/og.png",
  imageAlt: `${profile.name}. ${roleLine}.`,
});

type Chapter = (typeof storyChapters)[number];

function StoryChapter({ chapter, number }: { chapter: Chapter; number: number }) {
  const titleId = `chapter-title-${number}`;
  const lab = getCaseStudy(chapter.slug)?.lab;

  return (
    <section id={`chapter-${number}`} className={`story-chapter shell chapter-${chapter.scene}`} aria-labelledby={titleId}>
      <div className="story-sticky">
        <p className="caption">
          0{number} / {chapter.project}
        </p>
        <StoryScene scene={chapter.scene} />
        <p className="story-note">{chapter.note}</p>
      </div>

      <div className="story-chapter-copy">
        <p className="caption">The constraint</p>
        <h2 id={titleId}>{chapter.question}</h2>
        <p className="story-problem">{chapter.problem}</p>
        <div className="story-decision">
          <p className="caption">What I built</p>
          <h3>{chapter.decision}</h3>
          <p>{chapter.answer}</p>
        </div>
        <p className="story-rationale">
          <span className="font-semibold">Why this approach.</span> {chapter.rationale}
        </p>
        <div className="story-measure">
          <strong>{metricValue(metrics[chapter.metric])}</strong>
          <p>{chapter.metricLabel}</p>
          <p className="text-sm text-ink-soft">{chapter.metricContext}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {lab ? (
            <CaseStudyLink href={labPath(chapter)} className="button">
              {lab.linkLabel} <ArrowRight />
            </CaseStudyLink>
          ) : null}
          <CaseStudyLink href={caseStudyPath(chapter)} className="arrow-link">
            <span>Read the {chapter.project} case study</span>
            <ArrowRight />
          </CaseStudyLink>
        </div>
      </div>
    </section>
  );
}

export default function StoryPage() {
  const resume = getResume();

  return (
    <div className="story-site">
      <header className="story-header shell">
        <Link href="/" aria-label={`${profile.name}, home`} className="flex min-h-12 items-center gap-3">
          <Monogram className="size-8" />
          <span className="brand-name">{profile.name}</span>
        </Link>
        <div className="story-header-actions">
          <ThemeToggle />
          {resume ? (
            <a href={resume.href} className="button hidden sm:inline-flex">
              Resume
            </a>
          ) : null}
          <PortfolioLink href="/portfolio/" className="button button-primary">
            See work <ArrowRight />
          </PortfolioLink>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="story-opening shell" aria-labelledby="opening-heading">
          <div>
            <p className="role-highlight">
              {profile.role} / {profile.focus}
            </p>
            <h1 id="opening-heading">{profile.home.hook}</h1>
            <p className="story-deck">
              I&apos;m {profile.givenName}. {statusLine}
            </p>
            {profile.availability ? <p className="mt-3 font-medium">{profile.availability}</p> : null}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
              <PortfolioLink href="/portfolio/" className="button button-primary">
                See work <ArrowRight />
              </PortfolioLink>
              {resume ? (
                <a href={resume.href} className="button">
                  View resume
                </a>
              ) : null}
              <ul className="flex gap-x-5 sm:ml-3">
                {[profile.links.github, profile.links.linkedin].map((link) => (
                  <li key={link.href}>
                    <a href={link.href} rel="me noopener" className="arrow-link">
                      <span>{link.label}</span>
                      <ArrowUpRight />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ul className="story-proof" aria-label="Systems I built">
            {caseStudies.map((study) => (
              <li key={study.slug} className={`tone-${study.lab.id}`}>
                <CaseStudyLink href={caseStudyPath(study)}>
                  <span className="story-proof-name">
                    <strong>{study.name}</strong> {study.descriptor}
                  </span>
                  {study.metricKeys.map((key) => (
                    <span key={key} className="story-proof-figure">
                      <strong>{metricValue(metrics[key])}</strong> {metrics[key].shortLabel}
                    </span>
                  ))}
                </CaseStudyLink>
              </li>
            ))}
          </ul>
          <div className="story-opening-art">
            <EngineeringWorkbench />
          </div>
        </section>

        {storyChapters.map((chapter, i) => (
          <StoryChapter key={chapter.scene} chapter={chapter} number={i + 1} />
        ))}

        <section className="story-ending shell">
          <p className="caption">That&apos;s the short version.</p>
          <h2>
            Curious about
            <br />
            the decisions?
          </h2>
          <p>The full portfolio has the architecture, measurements and trade-offs.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <PortfolioLink href="/portfolio/" className="button button-primary">
              See work <ArrowRight />
            </PortfolioLink>
            {resume ? (
              <a href={resume.href} className="button">
                View resume
              </a>
            ) : null}
          </div>
          {profile.availability ? <p className="mt-8 text-sm text-ink-soft">{profile.availability}</p> : null}
          <a href={`mailto:${profile.email}`} className="arrow-link">
            Email me <ArrowRight />
          </a>
        </section>
      </main>

      <footer className="shell border-t border-rule py-6 text-sm text-ink-soft">
        {profile.name} / Built with care, for real constraints.
      </footer>
    </div>
  );
}
