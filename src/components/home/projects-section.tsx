import { ArrowUpRight } from "@/components/icons";
import { projects, projectsIntro } from "@/content/projects";

/**
 * Public projects sit on a tinted band with their own two-column layout, so
 * they read as separate from the employer work above.
 */
export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="mt-8 bg-sunken lg:mt-12">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-x-8 gap-y-4 lg:grid-cols-12">
          <h2
            id="projects-heading"
            className="self-start text-2xl font-semibold tracking-[-0.03em] lg:col-span-7 xl:col-span-8"
          >
            Public projects
          </h2>
          <p className="max-w-[34rem] text-ink-soft lg:col-span-5 lg:col-start-8 lg:w-full lg:max-w-[23rem] lg:justify-self-end lg:pt-1.5 xl:col-span-4 xl:col-start-9">
            {projectsIntro}
          </p>
        </div>

        <ul className="mt-10 grid border-t border-ink md:grid-cols-2 md:gap-x-8 lg:mt-12">
          {projects.map((project) => {
            const repository = project.repository?.safeToLink ? project.repository : null;
            return (
              <li
                key={project.name}
                className="flex flex-col border-b border-rule py-8 md:border-b-0 md:pb-0 md:not-first:border-l md:not-first:border-rule md:not-first:pl-8"
              >
                <p className="caption">{project.kind}</p>
                <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em]">{project.name}</h3>
                <p className="mt-3 max-w-[32rem] text-ink-soft">{project.summary}</p>
                <p className="caption mt-5">
                  <span className="sr-only">Built with </span>
                  {project.tools.join(" · ")}
                </p>
                {repository ? (
                  <a href={repository.url} rel="noopener" className="arrow-link mt-3 self-start text-base">
                    <span>
                      View source on GitHub<span className="sr-only">: {project.name}</span>
                    </span>
                    <ArrowUpRight />
                  </a>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
