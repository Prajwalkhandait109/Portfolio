"use client";

import { useMemo, useState } from "react";
import { metricValue, metrics } from "@/content/metrics";
import {
  FRAME_HEIGHT,
  LINE_X,
  MATCH_DISTANCE,
  PACES,
  PEOPLE_COUNT,
  peopleAt,
  simulateTracking,
  type Pace,
} from "@/lib/sim/tracking";
import { Choice, Finding, Readouts, Slider, Switch, Transport } from "./controls";
import { usePlayback } from "./use-playback";

const WIDTH = 640;
const BODY = { width: 46, height: 104 };
const PACE_OPTIONS = [
  { value: "stroll", label: "Stroll" },
  { value: "walk", label: "Walk" },
  { value: "run", label: "Run" },
] as const;

const percent = (value: number) => `${(value * 100).toFixed(1)}%`;

function finding(count: number, swaps: number, movement: number): string {
  if (movement > MATCH_DISTANCE) {
    return "People move further between frames than the tracker will match, so it keeps meeting “new” people and loses the crossing.";
  }
  if (count !== PEOPLE_COUNT) {
    return "This is the edge: movement is right at the match limit, so some matches fail and a crossing goes missing.";
  }
  if (swaps > 0) {
    return "The total is right, but people swapped numbers as they passed. A total can survive that; anything recorded per person cannot.";
  }
  return "Each person stays close enough to their last position to keep the same number, so every crossing is counted once.";
}

export function TrackingLab() {
  const [fps, setFps] = useState(8);
  const [pace, setPace] = useState<Pace>("walk");
  const [close, setClose] = useState(false);
  const spacing = close ? "close" : "apart";
  const run = useMemo(() => simulateTracking(fps, pace, spacing), [fps, pace, spacing]);
  const playback = usePlayback(run.duration, 0.42);

  const now = playback.progress * run.duration;
  const frame = run.frames[Math.min(run.frames.length - 1, Math.floor(now * fps + 1e-9))];
  const correct = run.count === PEOPLE_COUNT;

  return (
    <>
      <div className="lab-controls lab-interactive">
        <Slider label="Frames processed per second" display={`${fps} FPS`} value={fps} min={1} max={15} onChange={setFps} />
        <Choice label="How fast people move" options={PACE_OPTIONS} value={pace} onChange={setPace} />
        <div>
          <Switch label="People pass close together" checked={close} onChange={setClose} />
          <p className="lab-hint">
            Measured on the Pi: <strong>{metricValue(metrics.gatewayFps)}</strong>
          </p>
        </div>
      </div>

      <div className="lab-stage">
        <svg
          viewBox={`0 0 ${WIDTH} ${FRAME_HEIGHT * WIDTH}`}
          className="tracking-view"
          role="img"
          aria-label={`Simulated camera view with a counting line down the middle. ${frame.tracks.length} people are being tracked and ${frame.count} crossings have been counted so far.`}
        >
          <line x1={LINE_X * WIDTH} x2={LINE_X * WIDTH} y1={0} y2={FRAME_HEIGHT * WIDTH} className="tracking-line" />
          {peopleAt(now, PACES[pace], spacing).map(({ x, y }, i) => (
            <g key={i} transform={`translate(${x * WIDTH} ${y * WIDTH})`} className="tracking-person">
              <circle cy={-32} r={13} />
              <rect x={-15} y={-15} width={30} height={60} rx={14} />
            </g>
          ))}
          {frame.tracks.map(({ id, position, trail, counted }) => (
            <g key={id} className="tracking-track" data-counted={counted || undefined}>
              <polyline points={trail.map((point) => `${point.x * WIDTH},${point.y * WIDTH}`).join(" ")} />
              <rect
                x={position.x * WIDTH - BODY.width / 2}
                y={position.y * WIDTH - BODY.height / 2}
                width={BODY.width}
                height={BODY.height}
                rx={5}
              />
              <circle cx={position.x * WIDTH} cy={position.y * WIDTH} r={5} />
              <text x={position.x * WIDTH} y={position.y * WIDTH - BODY.height / 2 - 8} textAnchor="middle">
                #{id}
              </text>
            </g>
          ))}
        </svg>
        <ul className="lab-legend">
          <li><span className="lab-key tracking-key" />Tracked in the last processed frame</li>
          <li><span className="lab-key tracking-key" data-counted />Counted</li>
        </ul>
      </div>

      <Transport playback={playback} label="Run the camera" time={`${now.toFixed(1)} s · count ${frame.count}`} />

      <Readouts
        items={[
          { label: "Final count", value: `${run.count} of ${PEOPLE_COUNT}`, warn: !correct },
          { label: "Movement between frames", value: percent(run.movement), warn: run.movement > MATCH_DISTANCE },
          { label: "Match limit", value: percent(MATCH_DISTANCE) },
        ]}
      />
      <Finding>{finding(run.count, run.swaps, run.movement)}</Finding>
    </>
  );
}
