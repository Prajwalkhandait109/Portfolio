/** Shared shapes for everything in src/content. */

import type { MetricKey } from "./metrics";

/**
 * Publication gate for employer figures. It is never rendered.
 * `npm run check` lists every metric that is still "pending-review".
 */
export type Disclosure = "pending-review" | "approved";

export type Metric = {
  /** The number itself. Edit it here and every page, diagram and description follows. */
  figure: string;
  /** Short unit shown beside the figure in tiles and diagrams, e.g. "s". */
  unit?: string;
  /** Unit or noun used in running text, e.g. "seconds". */
  unitInText?: string;
  /** True when the figure is an approximation. Adds "~" in tiles and "approximately" in text. */
  approximate?: boolean;
  /** What was measured. Sentence case, no trailing full stop. */
  label: string;
  /** Tight version of the label for diagrams. */
  shortLabel: string;
  /** The conditions the figure depends on. Shown wherever the figure is the subject. */
  context: string;
  disclosure: Disclosure;
};

export type DiagramId =
  | "face-flow"
  | "face-scope"
  | "recorder-timeline"
  | "recorder-fallback"
  | "gateway-line"
  | "gateway-tradeoff";

export type FigureRef = {
  diagram: DiagramId;
  /** Short title shown above the drawing. */
  label: string;
  /** One-sentence takeaway shown under the drawing. */
  caption: string;
};

export type Tradeoff = {
  /** What the decision buys. */
  gain: string;
  /** What the decision costs. */
  cost: string;
};

export type CaseStudySection = {
  /** Anchor id, unique within the page. */
  id: string;
  /** Short label shown in the margin, e.g. "Design decision". */
  label: string;
  /** Optional heading for the section. */
  heading?: string;
  paragraphs: string[];
  tradeoff?: Tradeoff;
  figure?: FigureRef;
  /** A short labelled note shown beside the section, e.g. the limitation beside the result. */
  aside?: {
    label: string;
    paragraphs: string[];
  };
};

export type LabId = "queue" | "storage" | "tracking";

/** An interactive simulation. The logic is in src/lib/sim, the interface in src/components/labs. */
export type Lab = {
  id: LabId;
  heading: string;
  intro: string;
  /** What the model leaves out. Always shown beneath it. */
  assumptions: string;
  /** Text of the links that lead to it. */
  linkLabel: string;
};

export type CaseStudy = {
  /** URL segment: /work/<slug>/ */
  slug: string;
  /** Position in the list, e.g. "01". */
  index: string;
  name: string;
  descriptor: string;
  /** Keys into `metrics` (src/content/metrics.ts). */
  metricKeys: readonly MetricKey[];
  home: {
    /** What I shipped, in one sentence. */
    question: string;
    /** How it works, in one or two sentences. */
    answer: string;
    linkLabel: string;
    metricContext: string;
    /** A few tools, most relevant first. */
    tools: string[];
    figure: FigureRef;
  };
  meta: {
    title: string;
    description: string;
  };
  /** What I was responsible for. */
  role: string;
  stack: string[];
  /** The problem and my contribution. */
  lead: string;
  sections: CaseStudySection[];
  /** Shown after the design decision. */
  lab: Lab;
};

export type Project = {
  name: string;
  /** Short classification shown above the name, e.g. "Educational project". */
  kind: string;
  summary: string;
  tools: string[];
  /**
   * Public source link. The button renders only when `url` is set AND
   * `safeToLink` is true, so a repository can be recorded here before it is
   * ready to be shown.
   */
  repository?: {
    url: string;
    safeToLink: boolean;
  };
};

export type SkillGroup = {
  label: string;
  items: string[];
};
