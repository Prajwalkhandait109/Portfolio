import { CaseStudyLink } from "@/components/case-study-link";

import { DiagramById } from "@/components/diagrams";
import { Figure } from "@/components/figure";
import { ArrowRight } from "@/components/icons";
import { MetricList } from "@/components/metric-list";
import type { CaseStudy } from "@/content/types";
import { caseStudies, caseStudyPath, labPath, workIntro } from "@/content/work";

function WorkRow({ study }: { study: CaseStudy }) {
  const headingId = `work-${study.slug}`;

  return (
    <article
      aria-labelledby={headingId}
      className="industry-row grid gap-x-8 border-t border-rule py-12 md:grid-cols-2 md:grid-rows-[auto_auto_auto_auto_1fr] lg:grid-cols-12 lg:grid-rows-[auto_auto_1fr] lg:py-16"
    >
      {/* Margin: position in the list */}
      <p
        aria-hidden="true"
        className="caption text-ink md:col-start-1 md:row-start-1 lg:col-span-2 lg:col-start-1 lg:self-baseline"
      >
        {study.index}
      </p>

      <h3
        id={headingId}
        className="mt-2 text-xl font-semibold tracking-[-0.03em] md:col-start-1 md:row-start-2 lg:col-span-5 lg:col-start-3 lg:row-start-1 lg:mt-0 lg:self-baseline xl:col-span-6"
      >
        {study.name}
        <span className="sr-only">: </span>
        <span className="caption mt-2 block font-normal">{study.descriptor}</span>
      </h3>

      <div className="mt-5 md:col-start-1 md:row-start-3 lg:col-span-5 lg:col-start-3 lg:row-start-2 xl:col-span-6">
        <p className="max-w-[31rem] text-xl font-medium tracking-[-0.02em]">{study.home.question}</p>
        <p className="mt-4 max-w-[31rem] text-ink-soft">{study.home.answer}</p>
      </div>

      {/* Margin: the figures, each with what it measures */}
      <div className="mt-7 md:col-start-1 md:row-start-4 lg:col-span-2 lg:col-start-1 lg:row-span-2 lg:row-start-2">
      <MetricList
        keys={study.metricKeys}
        className="mt-7 flex flex-wrap gap-x-10 gap-y-5 md:col-start-1 md:row-start-4 lg:col-span-2 lg:col-start-1 lg:row-span-2 lg:row-start-2 lg:mt-6 lg:flex-col lg:flex-nowrap"
      />
      <p className="mt-3 text-sm text-ink-soft">{study.home.metricContext}</p>
      </div>

      <div className="mt-7 md:col-start-1 md:row-start-5 lg:col-span-5 lg:col-start-3 lg:row-start-3 lg:mt-6 xl:col-span-6">
        <p className="caption max-w-[31rem]">
          <span className="sr-only">Built with </span>
          {study.home.tools.join(" · ")}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-7">
          <CaseStudyLink href={caseStudyPath(study)} className="arrow-link text-base">
            <span>{study.home.linkLabel}</span>
            <ArrowRight />
          </CaseStudyLink>
          <CaseStudyLink href={labPath(study)} className="arrow-link text-base">
            <span>{study.lab.linkLabel}</span>
            <ArrowRight />
          </CaseStudyLink>
        </div>
      </div>

      <Figure
        label={study.home.figure.label}
        caption={study.home.figure.caption}
        className="mt-10 w-full max-w-[23rem] md:col-start-2 md:row-span-5 md:row-start-1 md:mt-0 md:justify-self-end lg:col-span-5 lg:col-start-8 lg:row-span-3 xl:col-span-4 xl:col-start-9"
      >
        <DiagramById id={study.home.figure.diagram} />
      </Figure>
    </article>
  );
}

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-heading" className="shell">
      <div className="grid gap-x-8 gap-y-4 border-t border-ink pt-6 pb-10 lg:grid-cols-12 lg:pb-12">
        <h2
          id="work-heading"
          className="self-start text-2xl font-semibold tracking-[-0.03em] lg:col-span-7 xl:col-span-8"
        >
          Industry experience
        </h2>
        <p className="max-w-[34rem] text-ink-soft lg:col-span-5 lg:col-start-8 lg:max-w-[23rem] lg:justify-self-end lg:pt-1.5 xl:col-span-4 xl:col-start-9">
          {workIntro}
        </p>
      </div>

      {caseStudies.map((study) => (
        <WorkRow key={study.slug} study={study} />
      ))}
    </section>
  );
}
