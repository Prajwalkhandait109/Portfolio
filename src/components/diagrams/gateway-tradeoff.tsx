import { gatewayInputSize } from "@/content/metrics";
import { Diagram } from "./primitives";

/**
 * Input size trade-off: the same scene sampled coarsely and finely.
 * Conceptual only. No throughput or accuracy numbers appear here, because
 * only the chosen input size was measured.
 */

const SIZE = 120;
const TOP = 22;

/** The same person in both panels, aligned to both grids. */
const PERSON = { x: 45, y: 45, w: 30, h: 60 };

function Frame({ x, cells, chosen }: { x: number; cells: number; chosen: boolean }) {
  const cell = SIZE / cells;
  const lines = Array.from({ length: cells - 1 }, (_, i) => (i + 1) * cell);

  return (
    <g transform={`translate(${x} ${TOP})`}>
      <rect width={SIZE} height={SIZE} fill="var(--color-raised)" />
      {lines.map((offset) => (
        <g key={offset}>
          <line x1={offset} y1={0} x2={offset} y2={SIZE} className="dg-line-rule" />
          <line x1={0} y1={offset} x2={SIZE} y2={offset} className="dg-line-rule" />
        </g>
      ))}
      <rect
        x={PERSON.x}
        y={PERSON.y}
        width={PERSON.w}
        height={PERSON.h}
        fill="var(--color-ink)"
        fillOpacity={0.14}
        stroke="var(--color-ink)"
      />
      <rect width={SIZE} height={SIZE} className={chosen ? "dg-line-accent" : "dg-line-soft dg-dash"} />
    </g>
  );
}

export function GatewayTradeoffDiagram() {
  const rightX = 176;
  const listY = TOP + SIZE + 22;

  return (
    <Diagram
      width={320}
      height={186}
      maxWidth={368}
      title="Input size trade-off"
      summary={`The same camera frame at two input sizes. At ${gatewayInputSize}, the size I chose, the frame has fewer pixels: frames are processed faster, but a person covers fewer pixels, so there is less detail. At a larger input size a person covers more pixels and there is more detail, but frames are processed more slowly.`}
    >
      <text x={0} y={11} className="dg-caps">
        {`${gatewayInputSize} · CHOSEN`}
      </text>
      <text x={rightX} y={11} className="dg-caps">
        LARGER INPUT
      </text>

      <Frame x={0.5} cells={8} chosen />
      <Frame x={rightX + 0.5} cells={16} chosen={false} />

      <text x={0} y={listY} className="dg-small">
        <tspan className="dg-strong">+</tspan> faster frames
      </text>
      <text x={0} y={listY + 16} className="dg-small dg-soft">
        <tspan className="dg-strong">−</tspan> less detail
      </text>

      <text x={rightX} y={listY} className="dg-small dg-soft">
        <tspan className="dg-strong">−</tspan> slower frames
      </text>
      <text x={rightX} y={listY + 16} className="dg-small">
        <tspan className="dg-strong">+</tspan> more detail
      </text>
    </Diagram>
  );
}
