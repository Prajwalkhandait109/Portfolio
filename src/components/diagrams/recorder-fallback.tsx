import { Arrow, Diagram } from "./primitives";

/**
 * Storage fallback as a three-step sequence: normal save, local save while
 * network storage is offline, and deferred synchronization afterwards.
 */
export function RecorderFallbackDiagram() {
  const recorder = 20;
  const local = 142;
  const network = 300;
  const top = 24;
  const bottom = 190;
  const rows = [58, 114, 170] as const;
  const outage: readonly [number, number] = [80, 136];

  return (
    <Diagram
      width={320}
      height={196}
      maxWidth={368}
      title="Storage fallback sequence"
      summary="Three steps between the recorder, local disk and network storage. Normally a recording is saved to network storage. While network storage is offline it is saved to local disk instead. Later, when storage is back, the local recording is synchronized to network storage."
    >
      <text x={0} y={11} className="dg-caps">
        RECORDER
      </text>
      <text x={local} y={11} textAnchor="middle" className="dg-caps">
        LOCAL DISK
      </text>
      <text x={320} y={11} textAnchor="end" className="dg-caps">
        NETWORK STORAGE
      </text>

      {/* Lifelines */}
      <line x1={recorder} y1={top} x2={recorder} y2={bottom} className="dg-line-rule" />
      <line x1={local} y1={top} x2={local} y2={bottom} className="dg-line-rule" />
      <line x1={network} y1={top} x2={network} y2={outage[0]} className="dg-line-rule" />
      <line x1={network} y1={outage[1]} x2={network} y2={bottom} className="dg-line-rule" />

      {/* Outage on the network storage lifeline */}
      <line x1={network} y1={outage[0]} x2={network} y2={outage[1]} className="dg-line-soft dg-dash" />
      <path d={`M${network - 5} ${rows[1] - 5}l10 10M${network + 5} ${rows[1] - 5}l-10 10`} className="dg-line" style={{ strokeWidth: 1.5 }} />

      {/* 1. Normal */}
      <text x={recorder + 10} y={rows[0] - 9} className="dg-small dg-soft dg-halo">
        Normal: saved to network storage
      </text>
      <circle cx={recorder} cy={rows[0]} r={3} className="dg-fill-ink" />
      <Arrow from={[recorder + 3, rows[0]]} to={[network, rows[0]]} />

      {/* 2. Offline */}
      <text x={recorder + 10} y={rows[1] - 9} className="dg-small dg-soft dg-halo">
        Offline: saved to local disk
      </text>
      <circle cx={recorder} cy={rows[1]} r={3} className="dg-fill-accent" />
      <Arrow from={[recorder + 3, rows[1]]} to={[local, rows[1]]} tone="accent" />

      {/* 3. Later */}
      <text x={local + 10} y={rows[2] - 9} className="dg-small dg-soft dg-halo">
        Later: synchronized
      </text>
      <circle cx={local} cy={rows[2]} r={3} className="dg-fill-accent" />
      <Arrow from={[local + 3, rows[2]]} to={[network, rows[2]]} tone="accent" />
    </Diagram>
  );
}
