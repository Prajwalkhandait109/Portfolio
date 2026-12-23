"use client";

import { useId, useState } from "react";
import {
  frameBuffer,
  horizon,
  simulateFrames,
  simulateQueue,
  simulateStorage,
  type FramePolicy,
} from "@/lib/lab";

type RangeProps = {
  label: string;
  value: number;
  setValue: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit: string;
};
function Range({ label, value, setValue, min, max, step = 1, unit }: RangeProps) {
  const id = useId();
  const format = (n: number) =>
    n + " " + (n === 1 ? unit.replace("workers", "worker").replace("jobs/", "job/") : unit);
  return (
    <div className="lab-range">
      <div>
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{format(value)}</output>
      </div>
      <input
        type="range"
        id={id}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        aria-valuetext={format(value)}
      />
      <div className="lab-range-bounds" aria-hidden="true">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}

function Results({ items }: { items: { label: string; value: string | number }[] }) {
  return (
    <dl className="lab-results" aria-live="polite" aria-atomic="true">
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Timeline({
  values,
  unit,
  period,
  maxValue,
}: {
  values: number[];
  unit: string;
  period: string;
  maxValue?: number;
}) {
  const max = Math.max(1, maxValue ?? Math.max(...values));
  return (
    <figure className="lab-chart">
      <figcaption>
        Pending {unit} after each {period} <span>Scale 0–{max} {unit}</span>
      </figcaption>
      <div className="lab-bars" aria-hidden="true">
        {values.map((value, index) => (
          <div key={index} className="lab-bar-slot">
            <div className="lab-bar" style={{ height: `${(100 * value) / max}%` }} />
          </div>
        ))}
      </div>
      <div className="lab-chart-axis" aria-hidden="true">
        <span>{period} 1</span>
        <span>
          {period} {horizon}
        </span>
      </div>
      <p className="sr-only">
        Pending {unit}: {values.map((v, i) => `${period} ${i + 1}: ${v}`).join(", ")}.
      </p>
    </figure>
  );
}

export function QueueSimulation() {
  const [arrivals, setArrivals] = useState(8);
  const [workers, setWorkers] = useState(2);
  const [rate, setRate] = useState(3);
  const model = simulateQueue(arrivals, workers, rate);
  return (
    <div className="lab-console">
      <div className="lab-controls">
        <Range label="Incoming jobs" value={arrivals} setValue={setArrivals} min={1} max={20} unit="jobs/s" />
        <Range label="Workers" value={workers} setValue={setWorkers} min={1} max={8} unit="workers" />
        <Range
          label="Service rate per worker"
          value={rate}
          setValue={setRate}
          min={1}
          max={5}
          unit="jobs/s"
        />
        <button
          className="lab-reset"
          type="button"
          onClick={() => {
            setArrivals(8);
            setWorkers(2);
            setRate(3);
          }}
        >
          Reset scenario
        </button>
      </div>
      <div className="lab-output">
        <Results
          items={[
            { label: "Capacity", value: `${model.capacity}/s` },
            { label: "Processed", value: model.processed },
            { label: "Queued", value: model.pending },
            { label: "Drain time*", value: `${model.drainSeconds} s` },
          ]}
        />
        <Timeline values={model.samples} unit="jobs" period="second" />
        <p className="lab-interpretation">
          {arrivals > model.capacity
            ? `The backlog grows by ${arrivals - model.capacity} ${arrivals - model.capacity === 1 ? "job" : "jobs"} each second. Keeping up takes at least ${model.minimumWorkers} workers at this rate.`
            : arrivals === model.capacity
              ? "Workers exactly match demand. One burst would leave a backlog until demand falls."
              : `Spare capacity is ${model.capacity - arrivals} ${model.capacity - arrivals === 1 ? "job" : "jobs"} per second.`}
        </p>
        <p className="lab-model-note">
          *Drain time assumes arrivals stop and workers remain available. The model assumes constant rates and
          excludes retries and network latency.
        </p>
      </div>
    </div>
  );
}

export function StorageSimulation() {
  const [rate, setRate] = useState(100);
  const [outage, setOutage] = useState(5);
  const [disk, setDisk] = useState(700);
  const [transfer, setTransfer] = useState(200);
  const model = simulateStorage(rate, outage, disk, transfer);
  return (
    <div className="lab-console">
      <div className="lab-controls">
        <Range
          label="Recording rate"
          value={rate}
          setValue={setRate}
          min={50}
          max={250}
          step={50}
          unit="MB/min"
        />
        <Range label="Network outage" value={outage} setValue={setOutage} min={0} max={12} unit="min" />
        <Range
          label="Local free space"
          value={disk}
          setValue={setDisk}
          min={100}
          max={1500}
          step={100}
          unit="MB"
        />
        <Range
          label="Upload after recovery"
          value={transfer}
          setValue={setTransfer}
          min={50}
          max={500}
          step={50}
          unit="MB/min"
        />
        <button
          className="lab-reset"
          type="button"
          onClick={() => {
            setRate(100);
            setOutage(5);
            setDisk(700);
            setTransfer(200);
          }}
        >
          Reset scenario
        </button>
      </div>
      <div className="lab-output">
        <Results
          items={[
            { label: "Produced", value: `${model.captured} MB` },
            { label: "Uploaded", value: `${model.uploaded} MB` },
            { label: "Local backlog", value: `${model.pending} MB` },
            { label: "Overflow loss", value: `${model.lost} MB` },
          ]}
        />
        <Timeline values={model.samples} unit="MB" period="minute" maxValue={disk} />
        <p className="lab-interpretation">
          {outage > 0 && `The outage alone needs ${model.outageSpace} MB of free space. `}
          {model.lost > 0 && `${model.lost} MB overflowed and cannot be recovered. `}
          {model.recoveryMinutes === null
            ? "Upload speed must exceed the recording rate to clear the backlog."
            : model.recoveryMinutes
              ? `The remaining backlog needs ${model.recoveryMinutes} more min with the network online.`
              : "All retained recordings have uploaded."}
        </p>
        <p className="lab-model-note">
          New recordings use restored bandwidth first. The model works in whole minutes and MB. Ignores
          filesystem overhead, clip boundaries and failures beyond the outage.
        </p>
      </div>
    </div>
  );
}

export function EdgeSimulation() {
  const [incoming, setIncoming] = useState(15);
  const [capacity, setCapacity] = useState(8);
  const [policy, setPolicy] = useState<FramePolicy>("latest");
  const result = simulateFrames(incoming, capacity, policy);
  const other = simulateFrames(incoming, capacity, policy === "latest" ? "oldest" : "latest");
  return (
    <div className="lab-console">
      <div className="lab-controls">
        <Range
          label="Camera frame rate"
          value={incoming}
          setValue={setIncoming}
          min={5}
          max={30}
          unit="FPS"
        />
        <Range
          label="Processing budget"
          value={capacity}
          setValue={setCapacity}
          min={1}
          max={30}
          unit="FPS"
        />
        <fieldset className="lab-policies">
          <legend>Frame policy</legend>
          <label>
            <input
              type="radio"
              name="frame-policy"
              value="latest"
              checked={policy === "latest"}
              onChange={() => setPolicy("latest")}
            />{" "}
            Process newest frames
          </label>
          <label>
            <input
              type="radio"
              name="frame-policy"
              value="oldest"
              checked={policy === "oldest"}
              onChange={() => setPolicy("oldest")}
            />{" "}
            Process oldest frames (FIFO)
          </label>
        </fieldset>
        <button
          className="lab-reset"
          type="button"
          onClick={() => {
            setIncoming(15);
            setCapacity(8);
            setPolicy("latest");
          }}
        >
          Reset scenario
        </button>
      </div>
      <div className="lab-output">
        <Results
          items={[
            { label: "Processed", value: result.processed },
            { label: "Discarded", value: result.dropped },
            { label: "Pending", value: result.pending },
            { label: "Avg frame age*", value: `${result.averageAge.toFixed(1)} s` },
          ]}
        />
        <Timeline values={result.samples} unit="frames" period="second" maxValue={frameBuffer} />
        <p className="lab-interpretation">
          {capacity >= incoming
            ? "Both policies keep up with the camera. Lower the processing budget to see how they differ."
            : `Switching to ${policy === "latest" ? "FIFO" : "newest first"} would discard ${other.dropped} frames and leave ${other.pending} pending. Average frame age would be ${other.averageAge.toFixed(1)} s.`}
        </p>
        <p className="lab-model-note">
          *Age measures the time a frame waits for processing in whole seconds. Newest discards stale frames
          immediately. FIFO retains up to {frameBuffer} pending frames and drops new overflow. Neither
          predicts detection accuracy.
        </p>
      </div>
    </div>
  );
}
