import type { ReactNode } from "react";

type FigureProps = {
  /** Figure number within the page. */
  number: number;
  /** Short title shown above the drawing. */
  label: string;
  /** Takeaway shown under the drawing. */
  caption: ReactNode;
  className?: string;
  /** Vertical padding around the drawing. */
  bodyClassName?: string;
  children: ReactNode;
};

/**
 * An open, print-style figure: a rule and a label above, the drawing on the
 * page background, and a caption below. No card, no frame.
 */
export function Figure({ number, label, caption, className, bodyClassName = "py-7", children }: FigureProps) {
  return (
    <figure className={className}>
      <p className="caption flex gap-3 border-t border-ink pt-3">
        <span className="text-ink">Fig. {number}</span>
        <span>{label}</span>
      </p>
      <div className={bodyClassName}>{children}</div>
      <figcaption className="border-t border-rule pt-3 text-sm text-ink-soft">{caption}</figcaption>
    </figure>
  );
}
