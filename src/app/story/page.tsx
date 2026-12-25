import { ThemeToggle } from "@/components/theme-toggle";
import { CaseStudyLink, PortfolioLink } from "@/components/case-study-link";
import Link from "next/link";
import { Monogram } from "@/components/monogram";
import { ArrowDown, ArrowRight } from "@/components/icons";
import { EngineeringWorkbench } from "@/components/engineering-workbench";
import { StoryScene } from "@/components/story-scene";
import { profile, roleLine } from "@/content/profile";
import { metricValue, metrics } from "@/content/metrics";
import { pageMetadata } from "@/lib/metadata";
import { storyChapters } from "@/content/story";

export const metadata = pageMetadata({
  description: "A short illustrated introduction to Prajwal Khandait's backend and applied AI work.",
  path: "/story/",
  imagePath: "/og.png",
  imageAlt: `${profile.name}. ${roleLine}.`,
});

export default function StoryPage() {
  return (
    <div className="story-site">
      <header className="story-header shell">
        <Link href="/" aria-label="Prajwal Khandait, home" className="flex min-h-12 items-center gap-3">
          <Monogram className="size-8" />
          <span className="brand-name">Prajwal Khandait</span>
        </Link>
        <div className="story-header-actions">
          <ThemeToggle />
          <PortfolioLink href="/" className="button button-primary">See work <ArrowRight /></PortfolioLink>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="story-opening shell">
          <div>
            <p className="role-highlight">Software Engineer / Python Backend &amp; Applied AI</p>
            <h1>I build for<br /><span>the real world.</span></h1>
            <p className="story-deck">Face recognition APIs. Reliable video capture. AI on a Raspberry Pi.</p>
            <p className="mt-5 text-ink-soft">I&apos;m {profile.givenName}. Here&apos;s the short story behind my work.</p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a href="#chapter-1" className="arrow-link">Scroll into the story <ArrowDown /></a>
              <PortfolioLink href="/" className="arrow-link">See work <ArrowRight /></PortfolioLink>
            </div>
          </div>
          <div className="story-opening-art"><EngineeringWorkbench /></div>
        </section>
        {storyChapters.map((chapter, i) => (
          <section key={chapter.scene} id={`chapter-${i + 1}`} className={`story-chapter shell chapter-${chapter.scene}`} aria-labelledby={`chapter-title-${i}`}>
            <div className="story-sticky">
              <p className="caption">0{i + 1} / {chapter.project}</p>
              <StoryScene scene={chapter.scene} />
              <p className="story-note">{chapter.note}</p>
            </div>
            <div className="story-chapter-copy">
              <p className="caption">The constraint</p>
              <h2 id={`chapter-title-${i}`}>{chapter.question}</h2>
              <p className="story-problem">{chapter.problem}</p>
              <div className="story-decision">
                <p className="caption">What I built</p>
                <h3>{chapter.decision}</h3>
                <p>{chapter.answer}</p>
              </div>
              <p className="story-rationale"><span className="font-semibold">Why this approach.</span> {chapter.rationale}</p>
              <div className="story-measure">
                <strong>{metricValue(metrics[chapter.metric])}</strong>
                <p>{chapter.metricLabel}</p>
                <p className="text-sm text-ink-soft">{chapter.metricContext}</p>
              </div>
              <CaseStudyLink href={`/work/${chapter.slug}/`} className="arrow-link">
                <span>Read the {chapter.project} case study</span>
                <ArrowRight />
              </CaseStudyLink>
            </div>
          </section>
        ))}
        <section className="story-ending shell">
          <p className="caption">That&apos;s the short version.</p>
          <h2>Curious about<br />the decisions?</h2>
          <p>The full portfolio has the architecture, measurements and trade-offs.</p>
          <PortfolioLink href="/" className="button button-primary mt-7">See work <ArrowRight /></PortfolioLink>
          <p className="mt-8 text-sm text-ink-soft">{profile.availability}</p>
          <a href={`mailto:${profile.email}`} className="arrow-link">Email me <ArrowRight /></a>
        </section>
      </main>
      <footer className="shell border-t border-rule py-6 text-sm text-ink-soft">Prajwal Khandait / Built with care, for real constraints.</footer>
 </div>
  );
}
