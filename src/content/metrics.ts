import type { Metric } from "./types";

/**
 * Every figure quoted on the site lives here and nowhere else.
 * Pages, diagrams, page descriptions and the share image all read from this file.
 *
 * Before publishing: these come from work done for an employer. Get each one
 * cleared, then change its `disclosure` to "approved". `npm run check` lists
 * whatever is still pending.
 */

/** Model input size used by AI Gateway. A setting, not a measurement. */
export const gatewayInputSize = "256\u00a0×\u00a0256";

/** The machine the Face AI figure was measured on. */
export const faceTestMachine = "an Intel Core i5-14500 desktop with no dedicated GPU";

export const metrics = {
  faceInference: {
    figure: "0.79",
    unit: "s",
    unitInText: "seconds",
    label: "Average model inference time",
    shortLabel: "avg. model inference",
    context: `The model step only, on ${faceTestMachine}. Not total response time.`,
    disclosure: "approved",
  },
  recorderInstallations: {
    figure: "20+",
    unitInText: "installations",
    label: "Installations supported",
    shortLabel: "installations",
    context: "Reported usage during this work, not a tested upper limit.",
    disclosure: "approved",
  },
  recorderDaily: {
    figure: "200+",
    unitInText: "recordings per day",
    label: "Recordings per day",
    shortLabel: "recordings per day",
    context: "Reported usage during this work, not a tested upper limit.",
    disclosure: "approved",
  },
  gatewayFps: {
    figure: "7–9",
    unit: "FPS",
    unitInText: "FPS",
    approximate: true,
    label: `On a Raspberry Pi 4 CPU at ${gatewayInputSize} input`,
    shortLabel: "Raspberry Pi 4 CPU",
    context: "YOLOv8 with ONNX Runtime. Applies to this hardware and input size only.",
    disclosure: "approved",
  },
} satisfies Record<string, Metric>;

export type MetricKey = keyof typeof metrics;

/** A word joiner after each en dash stops a range such as "7–9" from breaking across lines. */
function unbreakable(figure: string): string {
  return figure.replace(/–/g, "–\u2060");
}

/** Tile and diagram form: "0.79 s", "~7–9 FPS", "20+". */
export function metricValue(metric: Metric): string {
  const number = `${metric.approximate ? "~" : ""}${unbreakable(metric.figure)}`;
  return metric.unit ? `${number}\u00a0${metric.unit}` : number;
}

/** Sentence form: "0.79 seconds", "approximately 7–9 FPS", "20+ installations". */
export function metricInText(metric: Metric): string {
  const number = `${metric.approximate ? "approximately " : ""}${unbreakable(metric.figure)}`;
  return metric.unitInText ? `${number}\u00a0${metric.unitInText}` : number;
}
