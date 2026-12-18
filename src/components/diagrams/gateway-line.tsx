import { Diagram } from "./primitives";

/**
 * Line-crossing count: a camera frame with two tracked people. One track has
 * crossed the counting line. People are drawn as boxes and centroids only.
 */
export function GatewayLineDiagram() {
  const frameH = 172;
  const lineX = 160;

  // Track A has crossed the line, left to right. Track B is still approaching it.
  const trailA: ReadonlyArray<readonly [number, number]> = [
    [46, 104],
    [66, 102],
    [86, 100],
    [106, 99],
    [126, 98],
    [146, 97],
  ];
  const headA: readonly [number, number] = [188, 96];
  const trailB: ReadonlyArray<readonly [number, number]> = [
    [300, 134],
    [284, 133],
    [268, 132],
  ];
  const headB: readonly [number, number] = [248, 131];
  const legendY = frameH + 24;

  return (
    <Diagram
      width={320}
      height={248}
      maxWidth={368}
      title="Counting a person at a line"
      summary="A camera frame with a vertical counting line. Each detected person has a box and a centroid that is followed from frame to frame. One person's track has crossed the line and is counted. A second person has not reached the line yet."
    >
      <rect x={0.5} y={0.5} width={319} height={frameH} className="dg-box" />
      <text x={12} y={18} className="dg-caps">
        CAMERA FRAME
      </text>

      {/* Counting line */}
      <line x1={lineX} y1={30} x2={lineX} y2={frameH - 12} className="dg-line-accent" />
      <text x={lineX - 8} y={frameH - 16} textAnchor="end" className="dg-small dg-soft">
        counting line
      </text>

      {/* Track A */}
      <polyline points={[...trailA, headA].map((p) => p.join(",")).join(" ")} className="dg-line-soft dg-dash" />
      {trailA.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={1.75} className="dg-fill-ink" opacity={0.45} />
      ))}
      <rect x={headA[0] - 14} y={headA[1] - 34} width={28} height={60} className="dg-line" />
      <circle cx={headA[0]} cy={headA[1]} r={4.5} className="dg-fill-ink" />
      <circle cx={lineX} cy={97} r={5} fill="var(--color-paper)" stroke="var(--color-accent)" strokeWidth={1.5} />
      <text x={headA[0] - 14} y={headA[1] - 42} className="dg-small dg-strong">
        count +1
      </text>

      {/* Track B */}
      <polyline points={[...trailB, headB].map((p) => p.join(",")).join(" ")} className="dg-line-soft dg-dash" />
      {trailB.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={1.75} className="dg-fill-ink" opacity={0.45} />
      ))}
      <rect x={headB[0] - 14} y={headB[1] - 34} width={28} height={60} className="dg-line" />
      <circle cx={headB[0]} cy={headB[1]} r={4.5} className="dg-fill-ink" />

      {/* Legend: what each mark means */}
      <g>
        <rect x={2.5} y={legendY - 10.5} width={9} height={12} className="dg-line" />
        <text x={26} y={legendY} className="dg-strong">
          detect
        </text>
        <text x={84} y={legendY} className="dg-small dg-soft">
          a box around each person
        </text>

        <circle cx={2} cy={legendY + 16} r={1.5} className="dg-fill-ink" opacity={0.45} />
        <circle cx={7} cy={legendY + 16} r={1.5} className="dg-fill-ink" opacity={0.45} />
        <circle cx={13.5} cy={legendY + 16} r={3} className="dg-fill-ink" />
        <text x={26} y={legendY + 20} className="dg-strong">
          track
        </text>
        <text x={84} y={legendY + 20} className="dg-small dg-soft">
          centroid followed across frames
        </text>

        <line x1={7} y1={legendY + 29} x2={7} y2={legendY + 43} className="dg-line-accent" />
        <text x={26} y={legendY + 40} className="dg-strong">
          count
        </text>
        <text x={84} y={legendY + 40} className="dg-small dg-soft">
          when a track crosses the line
        </text>
      </g>
    </Diagram>
  );
}
