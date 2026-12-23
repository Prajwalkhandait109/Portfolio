import Link from "next/link";
import { ArrowRight, ArrowLeft } from "@/components/icons";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { EdgeSimulation, QueueSimulation, StorageSimulation } from "@/components/lab/simulations";
import { pageMetadata } from "@/lib/metadata";
import { caseStudyPath, caseStudies } from "@/content/work";

export const metadata = pageMetadata({
  title: "Engineering lab",
  description:
    "Explore backend queue capacity, local storage recovery and edge frame policies through three transparent, interactive simulations.",
  path: "/lab/",
  imagePath: "/og.png",
  imageAlt: "Prajwal Khandait · Python Backend & Applied AI",
});

const experiments = {
  queue: {
    title: "When jobs arrive faster than workers",
    description:
      "Tune arrivals and service capacity. The 12-second queue model shows when accepted work turns into a growing backlog.",
    Simulation: QueueSimulation,
  },
  storage: {
    title: "When the network drive goes offline",
    description:
      "Change outage duration, clip production and local space. Over 12 minutes, check whether everything can be uploaded or the buffer overflows.",
    Simulation: StorageSimulation,
  },
  edge: {
    title: "When cameras outpace the CPU",
    description:
      "Compare oldest-first processing with newest-first dropping over 12 seconds. See how buffering changes the age of the frames that reach the model.",
    Simulation: EdgeSimulation,
  },
};

export default function LabPage() {
  return (
    <>
      <SiteHeader showName />
      <main id="main" tabIndex={-1} className="flex-1 shell pt-10 pb-20">
        <Link href="/#lab" className="arrow-link">
          <ArrowLeft /> <span>Back to portfolio</span>
        </Link>
        <header className="lab-heading">
          <p className="caption">Interactive engineering lab</p>
          <h1>Explore the constraints behind the systems.</h1>
          <p>
            Adjust the inputs to see the consequences. These examples run in your browser with synthetic data.
            The figures below illustrate the models and do not measure production performance.
          </p>
          <noscript>Enable JavaScript to change the inputs. The initial results are shown below.</noscript>
          <nav className="flex flex-wrap gap-x-6 mt-4" aria-label="Experiments">
            <a className="arrow-link" href="#queue">
              <span>Queue pressure</span>
              <ArrowRight />
            </a>
            <a className="arrow-link" href="#storage">
              <span>Storage recovery</span>
              <ArrowRight />
            </a>
            <a className="arrow-link" href="#edge">
              <span>Frame policy</span>
              <ArrowRight />
            </a>
          </nav>
        </header>
        {caseStudies.map((study) => {
          const id = study.lab;
          const { title, description, Simulation } = experiments[id];
          return (
            <section id={id} className="lab-experiment" key={id} aria-labelledby={`${id}-title`}>
              <h2 id={`${id}-title`}>{title}</h2>
              <p className="lab-experiment-description">{description}</p>
              <Simulation />
              <Link href={caseStudyPath(study)} className="arrow-link mt-3">
                <span>Read the {study.name} case study</span>
                <ArrowRight />
              </Link>
            </section>
          );
        })}
      </main>
      <SiteFooter />
    </>
  );
}
