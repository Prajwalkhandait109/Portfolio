import { CaseStudyLink } from "@/components/case-study-link";
import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { DiagramById } from "@/components/diagrams";
import { Figure } from "@/components/figure";
import { LabSection } from "@/components/labs";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";
import { MetricList } from "@/components/metric-list";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/content/profile";
import { caseStudies, caseStudyPath, employer, getCaseStudy } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Only the case studies listed in src/content/work.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  return pageMetadata({
    title: study.meta.title,
    description: study.meta.description,
    path: caseStudyPath(study),
    imagePath: `${caseStudyPath(study)}og.png`,
    imageAlt: `${study.name}: ${study.descriptor}. A case study by ${profile.name}.`,
    type: "article",
  });
}

/**
 * Page grid.
 * - Wide screens: a margin for labels, the text, and a side column for figures and notes.
 * - Tablets: the label on its own line, then text and side column in two columns.
 * - Phones: one column.
 * The side column never gets narrower than 20rem, so drawings are not scaled
 * down far enough to make their labels hard to read.
 */
const ROW = "grid gap-x-8 md:grid-cols-[minmax(0,1fr)_20rem] lg:grid-cols-12";
const LABEL = "md:col-span-2";
const TEXT = "lg:col-span-5 xl:col-span-6";
const SIDE = "w-full max-w-[23rem] lg:col-span-5 lg:col-start-8 lg:justify-self-end xl:col-span-4 xl:col-start-9";

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  return (
    <>
      <SiteHeader showName />
      <main id="main" tabIndex={-1} className="case-study-content flex-1">
        <article className={`shell pt-6 lg:pt-10 tone-${study.lab.id}`}>
          <header className="grid gap-x-8 gap-y-5 pb-12 lg:grid-cols-12 lg:pb-16">
            <div className="lg:col-span-2">
              <Link href="/portfolio/#work" className="arrow-link text-sm">
                <ArrowLeft />
                <span>Industry experience</span>
              </Link>
            </div>

            <div className={`${TEXT} lg:pt-2.5`}>
              <p className="caption">
                Case study {study.index} <span aria-hidden="true">·</span> {employer.name}
              </p>
              <h1 className="mt-4 text-[clamp(2.5rem,9vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.035em]">
                {study.name}
                <span className="sr-only">: </span>
                <span className="mt-1.5 block text-xl font-medium tracking-[-0.02em] text-ink-soft">
                  {study.descriptor}
                </span>
              </h1>
              <p className="mt-6 max-w-[33rem] text-md tracking-[-0.01em] sm:mt-7 sm:text-lg">{study.lead}</p>
            </div>

            <dl
              className={`${SIDE} mt-4 border-t border-ink md:grid md:max-w-none md:grid-cols-3 md:gap-x-8 lg:mt-2.5 lg:block lg:max-w-[23rem]`}
            >
              <div className="py-4">
                <dt className="caption">Role</dt>
                <dd className="mt-1.5">
                  {study.role}
                  <span className="block text-sm text-ink-soft">
                    {employer.role}, {employer.periodShort}
                  </span>
                </dd>
              </div>
              <div className="border-t border-rule py-4 md:border-t-0 lg:border-t">
                <dt className="caption">Measured</dt>
                <dd className="mt-2">
                  <MetricList keys={study.metricKeys} className="flex flex-wrap gap-x-10 gap-y-4" />
                </dd>
              </div>
              <div className="border-t border-rule py-4 md:border-t-0 lg:border-t">
                <dt className="caption">Stack</dt>
                <dd className="mt-1.5 text-ink-soft">{study.stack.join(", ")}</dd>
              </div>
            </dl>
          </header>

          <div className={study.slug === "face-recognition-platform" ? "face-sections" : undefined}>
          {study.sections.map((section) => {
            const headingId = `${section.id}-heading`;
            return (
              <Fragment key={section.id}>
              <section
                id={section.id}
                aria-labelledby={headingId}
                className={`${ROW} gap-y-4 border-t border-rule py-10 lg:py-14`}
              >
                <h2 id={headingId} className={`${LABEL} caption text-ink lg:pt-1.5`}>
                  {section.label}
                </h2>

                <div className={`${TEXT} max-w-[33rem]`}>
                  {section.heading ? (
                    <h3 className="mb-4 text-xl font-semibold tracking-[-0.02em]">{section.heading}</h3>
                  ) : null}
                  <div className="space-y-4 text-md">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  {section.tradeoff ? (
                    <dl className="mt-7 grid border-t border-ink sm:grid-cols-2">
                      <div className="py-4 sm:pr-6">
                        <dt className="caption">Benefit</dt>
                        <dd className="mt-2 text-ink-soft">{section.tradeoff.gain}</dd>
                      </div>
                      <div className="border-t border-rule py-4 sm:border-t-0 sm:border-l sm:pl-6">
                        <dt className="caption">Trade-off</dt>
                        <dd className="mt-2 text-ink-soft">{section.tradeoff.cost}</dd>
                      </div>
                    </dl>
                  ) : null}
                </div>

                {section.figure ? (
                  <Figure
                    label={section.figure.label}
                    caption={section.figure.caption}
                    className={`${SIDE} mt-6 md:mt-0`}
                  >
                    <DiagramById id={section.figure.diagram} />
                  </Figure>
                ) : null}

                {section.aside ? (
                  <aside className={`${SIDE} mt-6 border-t border-rule pt-6 md:mt-0 md:border-t-0 md:pt-0 lg:pt-1.5`}>
                    <h3 className="caption text-ink">{section.aside.label}</h3>
                    <div className="mt-4 space-y-4">
                      {section.aside.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </aside>
                ) : null}
              </section>
              {section.id === "decision" ? <LabSection lab={study.lab} /> : null}
              </Fragment>
            );
          })}
          </div>
        </article>

        <nav aria-label="More" className="shell pb-20 lg:pb-24">
          <div className={`${ROW} gap-y-8 border-t border-ink pt-8`}>
            <div className={`${TEXT} lg:col-start-3`}>
              <p className="caption">Next case study</p>
              <CaseStudyLink href={caseStudyPath(next)} className="arrow-link mt-1 text-lg">
                <span>
                  {next.name}: {next.descriptor}
                </span>
                <ArrowRight />
              </CaseStudyLink>
            </div>
            <div className={SIDE}>
              <p className="caption">Contact</p>
              <p className="mt-2 text-ink-soft">{profile.contactHeading}</p>
              <ul className="mt-1 flex flex-wrap gap-x-7">
                <li>
                  <a href={`mailto:${profile.email}`} className="arrow-link text-base">
                    <span>Email me</span>
                    <ArrowUpRight />
                  </a>
                </li>
                <li>
                  <a href={profile.links.linkedin.href} rel="me noopener" className="arrow-link text-base">
                    <span>{profile.links.linkedin.label}</span>
                    <ArrowUpRight />
                  </a>
                </li>
                <li>
                  <a href={profile.links.github.href} rel="me noopener" className="arrow-link text-base">
                    <span>{profile.links.github.label}</span>
                    <ArrowUpRight />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
