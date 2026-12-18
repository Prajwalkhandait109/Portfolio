import { Diagram } from "./primitives";

/**
 * Pre-roll and post-roll: the saved clip starts before the trigger and ends
 * after it. Durations are deliberately not shown.
 */
export function RecorderTimelineDiagram() {
  const axisY = 96;
  const triggerX = 184;
  const clipStart = 64;
  const clipEnd = 272;
  const bandTop = 62;
  const bandH = 24;
  const ticks = Array.from({ length: 19 }, (_, i) => 8 + i * 16);

  return (
    <Diagram
      width={320}
      height={158}
      maxWidth={368}
      title="Pre-roll and post-roll around a trigger"
      summary="A time axis with a trigger, which is a barcode scan or a GPIO signal. The saved clip covers a pre-roll period before the trigger and a post-roll period after it."
    >
      <text x={triggerX} y={11} textAnchor="middle" className="dg-caps">
        TRIGGER
      </text>
      <text x={triggerX} y={27} textAnchor="middle" className="dg-small dg-soft">
        barcode scan or GPIO signal
      </text>

      {/* Time axis with frame ticks */}
      {ticks.map((x) => (
        <line key={x} x1={x} y1={axisY} x2={x} y2={axisY + 4} className="dg-line-rule" />
      ))}
      <line x1={0} y1={axisY} x2={311} y2={axisY} className="dg-line" />
      <path d={`M318 ${axisY}L311 ${axisY - 3.5}L311 ${axisY + 3.5}Z`} className="dg-fill-ink" />
      <text x={318} y={axisY + 18} textAnchor="end" className="dg-small dg-faint">
        time
      </text>

      {/* The saved clip */}
      <rect x={clipStart} y={bandTop} width={clipEnd - clipStart} height={bandH} className="dg-box-accent" />
      <line x1={clipStart} y1={bandTop + bandH} x2={clipStart} y2={axisY} className="dg-line-soft" />
      <line x1={clipEnd} y1={bandTop + bandH} x2={clipEnd} y2={axisY} className="dg-line-soft" />
      <text x={(clipStart + triggerX) / 2} y={bandTop + 16} textAnchor="middle" className="dg-strong">
        pre-roll
      </text>
      <text x={(triggerX + clipEnd) / 2} y={bandTop + 16} textAnchor="middle" className="dg-strong">
        post-roll
      </text>

      {/* Trigger marker */}
      <line x1={triggerX} y1={36} x2={triggerX} y2={axisY} className="dg-line-accent" />
      <circle cx={triggerX} cy={axisY} r={4} className="dg-fill-accent" />

      {/* Bracket */}
      <path d={`M${clipStart} ${axisY + 22}v7H${clipEnd}v-7`} className="dg-line" />
      <text x={(clipStart + clipEnd) / 2} y={axisY + 48} textAnchor="middle">
        saved clip
      </text>
    </Diagram>
  );
}
