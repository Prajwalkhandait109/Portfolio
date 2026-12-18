import { Arrow, Diagram } from "./primitives";

/**
 * Organization-scoped search: a request is compared only with the faces its
 * own organization enrolled. Enrolled faces are drawn as plain dots.
 */

const BANDS = [
  { name: "Organization A", dots: 5, searched: true },
  { name: "Organization B", dots: 4, searched: false },
  { name: "Organization C", dots: 3, searched: false },
] as const;

const MATCH_DOT = 2;

export function FaceScopeDiagram() {
  const bandTop = 114;
  const bandH = 40;
  const dotStart = 134;
  const dotGap = 15;

  return (
    <Diagram
      width={320}
      height={238}
      maxWidth={368}
      title="Organization-scoped search"
      summary="A search request sent by organization A is compared only with the faces organization A enrolled, where it finds its match. The faces enrolled by organizations B and C are not searched."
    >
      <text x={0} y={11} className="dg-caps">
        SEARCH REQUEST
      </text>
      <rect x={0.5} y={20} width={319} height={44} className="dg-box" />
      <circle cx={21} cy={42} r={5} className="dg-fill-accent" />
      <text x={40} y={39} className="dg-strong">
        Face to identify
      </text>
      <text x={40} y={54} className="dg-small dg-soft">
        sent by organization A
      </text>

      <Arrow from={[21, 64]} to={[21, bandTop]} tone="accent" />
      <text x={40} y={101} className="dg-caps">
        ENROLLED FACES
      </text>

      {/* Quiet bands first, so the searched band's outline sits on top. */}
      {BANDS.map((band, i) => {
        if (band.searched) return null;
        const y = bandTop + i * bandH;
        return (
          <g key={band.name}>
            <rect x={0.5} y={y} width={319} height={bandH} className="dg-box-quiet" />
            <text x={14} y={y + 24} className="dg-faint">
              {band.name}
            </text>
            {Array.from({ length: band.dots }, (_, d) => (
              <circle key={d} cx={dotStart + d * dotGap} cy={y + 20} r={4} fill="none" stroke="var(--color-ink-faint)" strokeOpacity={0.55} />
            ))}
            <text x={306} y={y + 24} textAnchor="end" className="dg-small dg-faint">
              not searched
            </text>
          </g>
        );
      })}

      {BANDS.map((band, i) => {
        if (!band.searched) return null;
        const y = bandTop + i * bandH;
        return (
          <g key={band.name}>
            <rect x={0.5} y={y} width={319} height={bandH} className="dg-box-accent" />
            <text x={14} y={y + 24} className="dg-strong">
              {band.name}
            </text>
            {Array.from({ length: band.dots }, (_, d) => (
              <circle
                key={d}
                cx={dotStart + d * dotGap}
                cy={y + 20}
                r={4}
                fill={d === MATCH_DOT ? "var(--color-accent)" : "var(--color-raised)"}
                stroke="var(--color-accent)"
              />
            ))}
            <text x={306} y={y + 24} textAnchor="end" className="dg-small dg-strong">
              searched
            </text>
          </g>
        );
      })}
    </Diagram>
  );
}
