import { metrics, metricValue } from "@/content/metrics";

/** Static homepage story; the case study retains its technical SVG flow. */
export function FaceStory() {
  return (
    <div className="face-story">
      <div className="story-lanes caption"><span>Application</span><span>Background worker</span></div>
      <ol className="space-y-5">
        <li className="story-step">
          <div><strong>01 · Upload</strong><p>Send image <span aria-hidden="true">→</span></p><p className="text-ink-soft">App carries on</p></div>
          <div className="border-l border-rule pl-4"><p>Store image</p><p>Queue a job <span aria-hidden="true">↓</span></p></div>
        </li>
        <li className="story-step">
          <p className="text-ink-soft">Can check status</p>
          <div className="border-l border-rule pl-4"><strong>02 · Process</strong><div className="my-2 border-l-2 border-accent bg-accent-tint px-3 py-2"><p>Run inference</p><p className="font-semibold text-accent">{metricValue(metrics.faceInference)}</p><p className="text-xs">Average model inference</p></div><p>Search this organization <span aria-hidden="true">↓</span></p></div>
        </li>
        <li className="story-step">
          <div><strong>03 · Return</strong><p>Receive callback</p></div>
          <p className="border-l border-rule pl-4"><span aria-hidden="true">← </span>Match or no match</p>
        </li>
      </ol>
      <p className="mt-4 text-xs text-ink-soft">Timing excludes queueing, search and callback delivery.</p>
    </div>
  );
}
