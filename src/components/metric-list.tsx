import { metricValue, metrics, type MetricKey } from "@/content/metrics";

type MetricListProps = {
  keys: readonly MetricKey[];
  /** Also show the conditions each figure depends on. */
  showContext?: boolean;
  className?: string;
};

/**
 * Figures with the label that gives them meaning. Values are plain text in
 * the body typeface; the monospace label sits underneath. No bars, no deltas.
 */
export function MetricList({ keys, showContext = false, className }: MetricListProps) {
  return (
    <dl className={className}>
      {keys.map((key) => {
        const metric = metrics[key];
        return (
          <div key={key} className="flex flex-col">
            <dt className="caption order-2 mt-1.5">{metric.label}</dt>
            <dd className="order-1 text-xl font-semibold tracking-tight">{metricValue(metric)}</dd>
            {showContext ? <dd className="order-3 mt-2 text-sm text-ink-soft">{metric.context}</dd> : null}
          </div>
        );
      })}
    </dl>
  );
}
