import { metricValue, metrics } from "@/content/metrics";
import { Arrow, Diagram, step } from "./primitives";

/**
 * Face AI · Processing flow.
 * A conceptual picture of the request path: no hostnames, queue names,
 * buckets or schemas appear here, and none should be added.
 */

type Detail = "plain" | "tools";

const STAGES = [
  { name: "Image intake", plain: "image arrives and is stored", tools: "SFTPGo · MinIO" },
  { name: "Queue", plain: "job waits for a free worker", tools: "RabbitMQ" },
  { name: "Inference", plain: "model reads faces in the image", tools: "InsightFace · ONNX Runtime" },
  { name: "Result", plain: "match looked up, status saved", tools: "pgvector search · PostgreSQL" },
  { name: "Callback", plain: "result sent to the application", tools: "to the integrated application" },
] as const;

const INFERENCE = 2;

const metric = metrics.faceInference;

const TITLE = "Face AI processing flow";
const SUMMARY = `An application sends an image and does not wait. Face AI takes the image in and stores it, queues a job, and a worker runs inference: ${metric.label.toLowerCase()} ${metricValue(metric)}. The result is saved with its processing status and sent back to the application by callback. The application can check the status in the meantime.`;

function splitLabel(label: string): [string, string] {
  const cut = label.lastIndexOf(" ");
  return cut === -1 ? [label, ""] : [label.slice(0, cut), label.slice(cut + 1)];
}

/** Two-lane layout for wide columns: the application on the left, the platform on the right. */
function Wide({ detail, animate }: { detail: Detail; animate: boolean }) {
  const laneX = 34;
  const boxX = 168;
  const boxW = 300;
  const rowH = 50;
  const pitch = 76;
  const top = 34;
  const rowY = (i: number) => top + i * pitch;
  const rowMid = (i: number) => rowY(i) + rowH / 2;
  const spineX = boxX + 23;
  const right = boxX + boxW;
  const last = STAGES.length - 1;
  const [captionA, captionB] = splitLabel(metric.shortLabel);

  return (
    <Diagram
      width={600}
      height={396}
      title={TITLE}
      summary={SUMMARY}
      alignLeft
      className={animate ? "dg-wide dg-pulse" : "dg-wide"}
    >
      <text x={0} y={12} className="dg-caps">
        APPLICATION
      </text>
      <text x={boxX} y={12} className="dg-caps">
        FACE AI
      </text>

      {STAGES.map((stage, i) => {
        const y = rowY(i);
        const highlighted = i === INFERENCE;
        return (
          <g key={stage.name} style={step(i)}>
            {i > 0 ? <Arrow from={[spineX, y - (pitch - rowH)]} to={[spineX, y]} /> : null}
            <rect x={boxX} y={y} width={boxW} height={rowH} className={highlighted ? "dg-box-accent" : "dg-box"} />
            <text x={boxX + 14} y={y + 21} className="dg-faint">
              {String(i + 1).padStart(2, "0")}
            </text>
            <text x={boxX + 46} y={y + 21} className="dg-strong" style={{ fontSize: 13.5 }}>
              {stage.name}
            </text>
            <text x={boxX + 46} y={y + 38} className="dg-soft">
              {stage[detail]}
            </text>
          </g>
        );
      })}

      {/* The one measured figure, attached to the inference stage only. */}
      <g>
        <path d={`M${right} ${rowMid(INFERENCE)}H${right + 14}M${right + 14} ${rowY(INFERENCE)}V${rowY(INFERENCE) + rowH}`} className="dg-line-accent" />
        <text x={right + 26} y={rowY(INFERENCE) + 20} className="dg-value" style={{ fontSize: 25 }}>
          {metricValue(metric)}
        </text>
        <text x={right + 26} y={rowY(INFERENCE) + 35} className="dg-soft">
          {captionA}
        </text>
        <text x={right + 26} y={rowY(INFERENCE) + 49} className="dg-soft">
          {captionB}
        </text>
      </g>

      {/* The application's side: it hands over an image, carries on, and is called back. */}
      <circle cx={laneX} cy={rowMid(0)} r={4} className="dg-fill-ink" />
      <Arrow from={[laneX + 4, rowMid(0)]} to={[boxX, rowMid(0)]} />
      <text x={(laneX + boxX) / 2 + 2} y={rowMid(0) - 8} textAnchor="middle">
        image
      </text>

      <line x1={laneX} y1={rowMid(0) + 9} x2={laneX} y2={rowMid(last) - 9} className="dg-line-soft dg-dash" />
      {["doesn’t wait,", "can check", "status"].map((line, i) => (
        <text key={line} x={laneX + 14} y={rowMid(INFERENCE) - 12 + i * 16} className="dg-soft">
          {line}
        </text>
      ))}

      <circle cx={laneX} cy={rowMid(last)} r={4} className="dg-fill-ink" />
      <Arrow from={[boxX, rowMid(last)]} to={[laneX + 5, rowMid(last)]} />
      <text x={(laneX + boxX) / 2 + 2} y={rowMid(last) - 8} textAnchor="middle">
        result
      </text>
    </Diagram>
  );
}

/** Single-column layout for phones and narrow columns. Same content, restacked. */
function Narrow({ detail }: { detail: Detail }) {
  const laneX = 10;
  const boxX = 60;
  const boxW = 260;
  const gap = 18;
  const heights = STAGES.map((_, i) => (i === INFERENCE ? 74 : 48));
  const tops = heights.reduce<number[]>((acc, _h, i) => {
    acc.push(i === 0 ? 8 : acc[i - 1] + heights[i - 1] + gap);
    return acc;
  }, []);
  const last = STAGES.length - 1;
  const mid = (i: number) => tops[i] + 24;
  const spineX = boxX + 19;
  const height = tops[last] + heights[last] + 8;
  const noteY = (mid(0) + mid(last)) / 2;

  return (
    <Diagram width={320} height={height} title={TITLE} summary={SUMMARY} maxWidth={368}>
      {STAGES.map((stage, i) => {
        const y = tops[i];
        const highlighted = i === INFERENCE;
        return (
          <g key={stage.name}>
            {i > 0 ? <Arrow from={[spineX, y - gap]} to={[spineX, y]} /> : null}
            <rect x={boxX} y={y} width={boxW} height={heights[i]} className={highlighted ? "dg-box-accent" : "dg-box"} />
            <text x={boxX + 12} y={y + 20} className="dg-small dg-faint">
              {String(i + 1).padStart(2, "0")}
            </text>
            <text x={boxX + 40} y={y + 20} className="dg-strong">
              {stage.name}
            </text>
            <text x={boxX + 40} y={y + 36} className="dg-small dg-soft">
              {stage[detail]}
            </text>
            {highlighted ? (
              <>
                <line x1={boxX + 12} y1={y + 47} x2={boxX + boxW - 12} y2={y + 47} stroke="var(--color-accent)" strokeOpacity={0.35} />
                <text x={boxX + 40} y={y + 65} className="dg-value" style={{ fontSize: 16 }}>
                  {metricValue(metric)}
                </text>
                <text x={boxX + 96} y={y + 65} className="dg-small dg-soft">
                  {metric.shortLabel}
                </text>
              </>
            ) : null}
          </g>
        );
      })}

      <circle cx={laneX} cy={mid(0)} r={4} className="dg-fill-ink" />
      <Arrow from={[laneX + 4, mid(0)]} to={[boxX, mid(0)]} />
      <text x={(laneX + boxX) / 2 + 1} y={mid(0) - 8} textAnchor="middle" className="dg-small">
        image
      </text>

      <line x1={laneX} y1={mid(0) + 9} x2={laneX} y2={mid(last) - 9} className="dg-line-soft dg-dash" />
      <text x={laneX + 14} y={noteY} textAnchor="middle" transform={`rotate(-90 ${laneX + 14} ${noteY})`} className="dg-caps">
        APPLICATION · DOESN’T WAIT
      </text>

      <circle cx={laneX} cy={mid(last)} r={4} className="dg-fill-ink" />
      <Arrow from={[boxX, mid(last)]} to={[laneX + 5, mid(last)]} />
      <text x={(laneX + boxX) / 2 + 1} y={mid(last) - 8} textAnchor="middle" className="dg-small">
        result
      </text>
    </Diagram>
  );
}

type FaceFlowProps = {
  /** "plain" explains each stage in words; "tools" names the technology at each stage. */
  detail?: Detail;
  /**
   * "responsive" swaps between the two layouts at the `sm` breakpoint.
   * "narrow" always uses the single-column layout (for narrow columns).
   */
  layout?: "responsive" | "narrow";
  /** Play the one-off pulse through the stages on the wide layout. Off by default. */
  animate?: boolean;
};

export function FaceFlowDiagram({ detail = "plain", layout = "responsive", animate = false }: FaceFlowProps) {
  if (layout === "narrow") return <Narrow detail={detail} />;
  return (
    <>
      <div className="sm:hidden">
        <Narrow detail={detail} />
      </div>
      <div className="hidden sm:block">
        <Wide detail={detail} animate={animate} />
      </div>
    </>
  );
}
