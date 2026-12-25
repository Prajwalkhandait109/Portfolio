/**
 * One clip is recorded per step. Clips go to network storage when it is
 * reachable and to local disk when it is not. Local clips synchronize, oldest
 * first, once the network is back.
 */
export type ClipState =
  | "pending" // not recorded yet
  | "network" // saved straight to network storage
  | "local" // on the device, not yet on network storage
  | "synced" // was local, now on network storage
  | "camera" // never reached storage, but still on the camera's SD card
  | "lost";

export type StorageInput = {
  /** Number of steps network storage is unreachable. */
  outage: number;
  /** How many clips fit on the local disk. */
  disk: number;
  fallback: boolean;
  /** The device fails on the last step of the outage, taking its local clips with it. */
  deviceFails: boolean;
  /** The camera keeps its own recording, so a missed clip can still be retrieved. */
  sdCard: boolean;
};

export type StorageRun = {
  /** Clip states after each step; index 0 is before anything is recorded. */
  steps: ClipState[][];
  /** Most clips waiting on the device at one time. */
  peakLocal: number;
  /** Clips that were on the device when it failed. Other missed clips never fitted on it. */
  failedWithDevice: number;
};

export const CLIPS = 24;
export const OUTAGE_START = 5;
export const MAX_OUTAGE = 14;
/** Local clips copied to the network per step after it returns. */
export const SYNC_PER_STEP = 2;

export function isOffline(step: number, outage: number): boolean {
  return step >= OUTAGE_START && step < OUTAGE_START + outage;
}

export function countClips(clips: ClipState[], state: ClipState): number {
  return clips.filter((clip) => clip === state).length;
}

export function simulateStorage({ outage, disk, fallback, deviceFails, sdCard }: StorageInput): StorageRun {
  const clips: ClipState[] = Array.from({ length: CLIPS }, () => "pending");
  const steps: ClipState[][] = [[...clips]];
  let peakLocal = 0;
  let failedWithDevice = 0;
  const missed: ClipState = sdCard ? "camera" : "lost";

  for (let step = 0; step < CLIPS; step++) {
    if (!isOffline(step, outage)) {
      clips[step] = "network";
      for (let copied = 0; copied < SYNC_PER_STEP; copied++) {
        const oldest = clips.indexOf("local");
        if (oldest !== -1) clips[oldest] = "synced";
      }
    } else {
      clips[step] = fallback && countClips(clips, "local") < disk ? "local" : missed;
      peakLocal = Math.max(peakLocal, countClips(clips, "local"));
      if (deviceFails && step === OUTAGE_START + outage - 1) {
        failedWithDevice = countClips(clips, "local");
        clips.forEach((clip, i) => {
          if (clip === "local") clips[i] = missed;
        });
      }
    }
    steps.push([...clips]);
  }

  return { steps, peakLocal, failedWithDevice };
}
