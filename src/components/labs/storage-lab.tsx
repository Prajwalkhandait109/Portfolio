"use client";

import { useMemo, useState } from "react";
import { CLIPS, MAX_OUTAGE, countClips, isOffline, simulateStorage, type ClipState } from "@/lib/sim/storage";
import { Finding, Readouts, Slider, Switch, Transport, plural } from "./controls";
import { usePlayback } from "./use-playback";

const LEGEND: ReadonlyArray<{ state: ClipState; label: string }> = [
  { state: "network", label: "Saved to network" },
  { state: "local", label: "On the device, not yet synced" },
  { state: "synced", label: "Synchronized later" },
  { state: "camera", label: "Only on the SD card" },
  { state: "lost", label: "Lost" },
];

type Outcome = {
  outage: number;
  fallback: boolean;
  sdCard: boolean;
  /** Clips that never reached network storage and are not on the device either. */
  missed: number;
  failedWithDevice: number;
  unsynced: number;
};

function finding({ outage, fallback, sdCard, missed, failedWithDevice, unsynced }: Outcome): string {
  if (outage === 0) return "Network storage never goes away, so the fallback has nothing to do.";
  if (missed === 0) {
    return unsynced > 0
      ? `Nothing is lost, but ${plural(unsynced, "clip")} had not finished synchronizing by the end of this run.`
      : "Every clip survives. The local disk carries the outage and empties once the network returns.";
  }

  const neverSaved = missed - failedWithDevice;
  const cause = !fallback
    ? `Without a fallback, ${plural(missed, "clip")} from the outage never reached storage.`
    : failedWithDevice === 0
      ? `The outage outlasted the disk: ${plural(neverSaved, "clip")} had nowhere to go.`
      : `The device took ${plural(failedWithDevice, "clip")} with it when it failed.${neverSaved > 0 ? ` Another ${neverSaved} never fitted on its disk.` : ""}`;
  const result = sdCard
    ? "The footage is still on the camera’s SD card, so it can be retrieved."
    : "With no copy on the camera, that footage is gone.";
  return `${cause} ${result}`;
}

export function StorageLab() {
  const [outage, setOutage] = useState(8);
  const [disk, setDisk] = useState(6);
  const [fallback, setFallback] = useState(true);
  const [deviceFails, setDeviceFails] = useState(false);
  const [sdCard, setSdCard] = useState(true);
  const run = useMemo(
    () => simulateStorage({ outage, disk, fallback, deviceFails, sdCard }),
    [outage, disk, fallback, deviceFails, sdCard],
  );
  const playback = usePlayback(6);

  const step = Math.round(playback.progress * CLIPS);
  const clips = run.steps[step];
  const final = run.steps[CLIPS];
  const held = countClips(clips, "local");
  const lost = countClips(final, "lost");
  const onCamera = countClips(final, "camera");
  const unsynced = countClips(final, "local");
  const networkState = step > 0 && isOffline(step - 1, outage) ? "offline" : "online";

  return (
    <>
      <div className="lab-controls lab-interactive">
        <Slider label="Length of the outage" display={outage === 0 ? "none" : plural(outage, "clip")} value={outage} min={0} max={MAX_OUTAGE} onChange={setOutage} />
        <Slider label="Room on the local disk" display={plural(disk, "clip")} value={disk} min={1} max={MAX_OUTAGE} onChange={setDisk} />
        <div className="lab-switches">
          <Switch label="Fall back to local disk" checked={fallback} onChange={setFallback} />
          <Switch label="Camera records to its SD card" checked={sdCard} onChange={setSdCard} />
          <Switch label="Device fails before it can sync" checked={deviceFails} onChange={setDeviceFails} />
        </div>
      </div>

      <div className="lab-stage">
        <div
          role="img"
          aria-label={`${step} of ${CLIPS} clips recorded. ${LEGEND.map(({ state, label }) => `${label}: ${countClips(clips, state)}`).join(". ")}. Network storage is ${networkState}.`}
        >
          <div className="storage-clips">
            {clips.map((state, i) => (
              <div key={i} className="storage-slot" data-offline={isOffline(i, outage) || undefined}>
                <span className="clip" data-state={state} />
              </div>
            ))}
          </div>
          <div className="storage-disk">
            <span>Local disk</span>
            <div className="storage-disk-bar">
              {Array.from({ length: disk }, (_, i) => (
                <span key={i} data-full={i < held || undefined} />
              ))}
            </div>
            <span>
              {held}/{disk}
            </span>
          </div>
        </div>
        <ul className="lab-legend">
          {LEGEND.map(({ state, label }) => (
            <li key={state}><span className="lab-key clip" data-state={state} />{label}</li>
          ))}
          <li><span className="lab-key storage-outage-key" />Network offline</li>
        </ul>
      </div>

      <Transport playback={playback} label="Start recording" time={`${step}/${CLIPS} · ${networkState}`} />

      <Readouts
        items={[
          { label: "On network storage at the end", value: `${countClips(final, "network") + countClips(final, "synced")} of ${CLIPS}` },
          { label: "Most clips waiting to sync", value: `${run.peakLocal}` },
          { label: "To retrieve from the SD card", value: `${onCamera}` },
          { label: "Clips lost", value: `${lost}`, warn: lost > 0 },
        ]}
      />
      <Finding>{finding({ outage, fallback, sdCard, missed: lost + onCamera, failedWithDevice: run.failedWithDevice, unsynced })}</Finding>
    </>
  );
}
