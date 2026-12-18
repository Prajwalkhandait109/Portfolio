import type { ReactNode } from "react";
import { education, experience, skills } from "@/content/experience";

/** One ledger row: a margin label and its content. */
function Row({ label, id, children }: { label: string; id: string; children: ReactNode }) {
  return (
    <div className="grid gap-x-8 gap-y-3 border-t border-rule py-9 lg:grid-cols-12 lg:py-10">
      <h3 id={id} className="caption lg:col-span-2 lg:pt-1.5">
        {label}
      </h3>
      <div className="lg:col-span-10">{children}</div>
    </div>
  );
}

export function BackgroundSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="shell pt-16 lg:pt-20">
      <div className="border-t border-ink pt-6 pb-10 lg:pb-12">
        <h2 id="experience-heading" className="text-2xl font-semibold tracking-[-0.03em]">
          Experience
        </h2>
      </div>

      <Row label="Internship" id="experience-internship">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
          <p className="text-lg font-semibold tracking-[-0.01em]">
            {experience.role} <span className="font-normal text-ink-soft">at {experience.company}</span>
          </p>
          <p className="caption">{experience.period}</p>
        </div>
        <div className="mt-3 max-w-[40rem] space-y-3 text-ink-soft">
          {experience.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Row>

      <Row label="Skills" id="experience-skills">
        <dl className="grid gap-y-4 sm:grid-cols-[13rem_1fr] sm:gap-x-8 sm:gap-y-3">
          {skills.map((group) => (
            <div key={group.label} className="sm:col-span-2 sm:grid sm:grid-cols-subgrid">
              <dt className="font-medium">{group.label}</dt>
              <dd className="text-ink-soft">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Row>

      <Row label="Education" id="experience-education">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
          <p className="text-lg font-semibold tracking-[-0.01em]">{education.degree}</p>
          <p className="caption">{education.date}</p>
        </div>
        <p className="mt-1 text-ink-soft">
          <span>{education.school}</span>
          <span aria-hidden="true" className="hidden sm:inline">
            {" · "}
          </span>
          <span className="block sm:inline">{education.grade}</span>
        </p>
        <p className="mt-3 max-w-[40rem] text-ink-soft">{education.highlights.join(". ")}.</p>
      </Row>
    </section>
  );
}
