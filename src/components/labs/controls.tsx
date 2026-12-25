"use client";

import { useId, type ReactNode } from "react";
import type { Playback } from "./use-playback";

type SliderProps = {
  label: string;
  /** The current value in words, e.g. "8 images". */
  display: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
};

export function Slider({ label, display, value, min, max, step = 1, onChange }: SliderProps) {
  const id = useId();
  return (
    <div className="lab-control">
      <div className="lab-control-label">
        <label htmlFor={id}>{label}</label>
        <span aria-hidden="true">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

export function Switch({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="lab-switch">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

type ChoiceProps<T extends string> = {
  label: string;
  options: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
};

export function Choice<T extends string>({ label, options, value, onChange }: ChoiceProps<T>) {
  const name = useId();
  return (
    <fieldset className="lab-control">
      <legend>{label}</legend>
      <div className="lab-choice">
        {options.map((option) => (
          <label key={option.value}>
            <input type="radio" name={name} checked={value === option.value} onChange={() => onChange(option.value)} />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Play button and scrubber. With reduced motion only the scrubber is shown. */
export function Transport({ playback, label, time }: { playback: Playback; label: string; time: string }) {
  const { progress, playing, toggle, seek } = playback;
  return (
    <div className="lab-transport lab-interactive">
      <button type="button" className="button button-primary lab-play" onClick={toggle}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M2 1h3.5v12H2zM8.5 1H12v12H8.5z" : "M2.5 1 12.5 7l-10 6z"} />
        </svg>
        {playing ? "Pause" : label}
      </button>
      <input
        type="range"
        min={0}
        max={1}
        step={0.005}
        value={progress}
        aria-label="Position in the simulation"
        aria-valuetext={time}
        onChange={(event) => seek(Number(event.target.value))}
      />
      <span className="lab-time" aria-hidden="true">
        {time}
      </span>
    </div>
  );
}

export function Readouts({ items }: { items: ReadonlyArray<{ label: string; value: string; warn?: boolean }> }) {
  return (
    <dl className="lab-readouts">
      {items.map((item) => (
        <div key={item.label} data-warn={item.warn || undefined}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The one-sentence conclusion for the current settings, announced when it changes. */
export function Finding({ children }: { children: ReactNode }) {
  return (
    <p className="lab-finding" role="status">
      {children}
    </p>
  );
}

export const plural = (count: number, noun: string) => `${count} ${noun}${count === 1 ? "" : "s"}`;
