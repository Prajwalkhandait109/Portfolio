"use client";

import { useMemo, useState } from "react";
import { metrics } from "@/content/metrics";
import { simulateQueue } from "@/lib/sim/queue";
import { Finding, Readouts, Slider, Transport, plural } from "./controls";
import { usePlayback } from "./use-playback";

const SERVICE = Number(metrics.faceInference.figure);
const seconds = (value: number) => `${value.toFixed(1)} s`;

export function QueueLab() {
  const [images, setImages] = useState(8);
  const [gap, setGap] = useState(0.2);
  const [workers, setWorkers] = useState(1);
  const run = useMemo(() => simulateQueue({ images, gap, workers, service: SERVICE }), [images, gap, workers]);
  // Long runs are sped up so that watching one never takes more than six seconds.
  const playback = usePlayback(Math.min(6, run.duration));
  const now = playback.progress * run.duration;

  const percent = (time: number) => `${(time / run.duration) * 100}%`;
  const done = run.jobs.filter((job) => job.end <= now + 1e-9).length;

  return (
    <>
      <div className="lab-controls lab-interactive">
        <Slider label="Images in the burst" display={plural(images, "image")} value={images} min={1} max={12} onChange={setImages} />
        <Slider label="Time between uploads" display={gap === 0 ? "all at once" : seconds(gap)} value={gap} min={0} max={1.2} step={0.1} onChange={setGap} />
        <Slider label="Workers" display={plural(workers, "worker")} value={workers} min={1} max={4} onChange={setWorkers} />
      </div>

      <div className="lab-stage">
        <div
          className="queue-chart"
          role="img"
          aria-label={`Timeline of ${plural(images, "image")}. Each one waits in the queue, then a worker processes it. The last result is ready after ${seconds(run.duration)}.`}
        >
          {run.jobs.map((job, i) => (
            <div key={i} className="queue-row">
              <span className="queue-row-label">{i + 1}</span>
              <div className="queue-track">
                <div className="queue-ghost" style={{ left: percent(job.arrival), width: percent(job.end - job.arrival) }} />
                {now > job.arrival && job.start > job.arrival ? (
                  <div className="queue-wait" style={{ left: percent(job.arrival), width: percent(Math.min(now, job.start) - job.arrival) }} />
                ) : null}
                {now > job.start ? (
                  <div className="queue-work" style={{ left: percent(job.start), width: percent(Math.min(now, job.end) - job.start) }} />
                ) : null}
              </div>
            </div>
          ))}
        </div>
        <ul className="lab-legend">
          <li><span className="lab-key queue-wait" />Waiting in the queue</li>
          <li><span className="lab-key queue-work" />Model running</li>
        </ul>
      </div>

      <Transport playback={playback} label="Send the burst" time={`${seconds(now)} · ${done}/${images} done`} />

      <Readouts
        items={[
          { label: "App tied up without a queue", value: seconds(run.longestWait), warn: true },
          { label: "App tied up with the queue", value: "Upload only" },
          { label: "Longest wait for a result", value: seconds(run.longestWait) },
          { label: "Longest queue", value: plural(run.peakQueue, "job") },
        ]}
      />
      <Finding>
        {run.peakQueue === 0
          ? "Workers keep up, so nothing queues. Handing off still frees the app while the model runs."
          : `The slowest result takes ${seconds(run.longestWait)} either way. The queue does not make it faster; it means the app is not stuck waiting for it.`}
      </Finding>
    </>
  );
}
