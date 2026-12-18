import { useId, type CSSProperties, type ReactNode } from "react";

/**
 * Shared pieces for the SVG figures. Colours and type come from the .dg
 * classes in globals.css, so every drawing uses the same vocabulary.
 */

type Point = readonly [number, number];

type DiagramProps = {
  width: number;
  height: number;
  /** Short accessible name, e.g. "Face AI processing flow". */
  title: string;
  /** One or two sentences that say what the drawing shows. */
  summary: string;
  /** Largest size on screen, in CSS pixels. Keeps labels from growing oversized. */
  maxWidth?: number;
  /** Keep the drawing against the left edge if its box is wider than the drawing. */
  alignLeft?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * Root <svg>. Assistive technology gets the drawing as one image with a name
 * and a text summary; the shapes and labels inside are not read one by one.
 */
export function Diagram({ width, height, title, summary, maxWidth, alignLeft, className, children }: DiagramProps) {
  const descId = `${useId()}-desc`;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio={alignLeft ? "xMinYMid meet" : undefined}
      role="img"
      aria-label={title}
      aria-describedby={descId}
      className={className ? `dg ${className}` : "dg"}
      style={maxWidth ? { maxWidth } : undefined}
    >
      <desc id={descId}>{summary}</desc>
      {children}
    </svg>
  );
}

/** Sets the position of a stage in the optional one-off pulse (see globals.css). */
export function step(index: number): CSSProperties {
  return { "--i": index } as CSSProperties;
}

const HEAD_LENGTH = 7;
const HEAD_HALF_WIDTH = 3.5;

type ArrowProps = {
  from: Point;
  to: Point;
  tone?: "ink" | "accent" | "soft";
  dashed?: boolean;
};

/** Straight, axis-aligned connector with a solid arrowhead at `to`. */
export function Arrow({ from, to, tone = "ink", dashed = false }: ArrowProps) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const horizontal = y1 === y2;
  const sign = horizontal ? Math.sign(x2 - x1) : Math.sign(y2 - y1);

  // The line stops at the base of the head so its square end never pokes through the tip.
  const lineEnd: Point = horizontal ? [x2 - sign * (HEAD_LENGTH - 1), y2] : [x2, y2 - sign * (HEAD_LENGTH - 1)];
  const head = horizontal
    ? `M${x2} ${y2}L${x2 - sign * HEAD_LENGTH} ${y2 - HEAD_HALF_WIDTH}L${x2 - sign * HEAD_LENGTH} ${y2 + HEAD_HALF_WIDTH}Z`
    : `M${x2} ${y2}L${x2 - HEAD_HALF_WIDTH} ${y2 - sign * HEAD_LENGTH}L${x2 + HEAD_HALF_WIDTH} ${y2 - sign * HEAD_LENGTH}Z`;

  const lineClass = tone === "accent" ? "dg-line-accent" : tone === "soft" ? "dg-line-soft" : "dg-line";
  const headFill =
    tone === "accent" ? "var(--color-accent)" : tone === "soft" ? "var(--color-ink-faint)" : "var(--color-ink)";

  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={lineEnd[0]}
        y2={lineEnd[1]}
        className={dashed ? `${lineClass} dg-dash` : lineClass}
      />
      <path d={head} fill={headFill} />
    </g>
  );
}
