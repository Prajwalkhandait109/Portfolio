/** Deterministic models for teaching trade-offs. These are not benchmarks. */

export const horizon = 12;

export function simulateQueue(arrivals: number, workers: number, serviceRate: number) {
  const capacity = workers * serviceRate;
  let pending = 0;
  let processed = 0;
  const samples: number[] = [];
  for (let tick = 0; tick < horizon; tick++) {
    pending += arrivals;
    const completed = Math.min(pending, capacity);
    pending -= completed;
    processed += completed;
    samples.push(pending);
  }
  return {
    capacity,
    pending,
    processed,
    samples,
    minimumWorkers: Math.ceil(arrivals / serviceRate),
    accepted: arrivals * horizon,
    drainSeconds: Math.ceil(pending / capacity),
  };
}

/** Whole-MB model. Online transfer serves new data first, then the backlog.
 * A finite local buffer can overflow; no durability or retry guarantee is assumed. */
export function simulateStorage(rate: number, outage: number, disk: number, transfer: number) {
  let pending = 0;
  let lost = 0;
  let uploaded = 0;
  const samples: number[] = [];
  for (let minute = 0; minute < horizon; minute++) {
    const available = minute < outage ? 0 : transfer;
    const direct = Math.min(rate, available);
    const drained = Math.min(pending, available - direct);
    pending -= drained;
    uploaded += direct + drained;
    const staged = pending + rate - direct;
    lost += Math.max(0, staged - disk);
    pending = Math.min(disk, staged);
    samples.push(pending);
  }
  const headroom = transfer - rate;
  // Minutes beyond the displayed window if the network remains available.
  const recoveryMinutes = pending === 0 ? 0 : headroom > 0 ? Math.ceil(pending / headroom) : null;
  return {
    pending,
    lost,
    uploaded,
    samples,
    captured: rate * horizon,
    outageSpace: rate * outage,
    recoveryMinutes,
  };
}

export type FramePolicy = "oldest" | "latest";
export const frameBuffer = 60;

/** Frames arrive in one-second batches. Process either the oldest queued frames
 * or the newest batch; count dropped work explicitly in both policies. */
export function simulateFrames(incoming: number, capacity: number, policy: FramePolicy) {
  let queue: number[] = [];
  let processed = 0;
  let dropped = 0;
  let ageSum = 0;
  const samples: number[] = [];
  for (let second = 0; second < horizon; second++) {
    const batch = Array<number>(incoming).fill(second);
    if (policy === "latest") {
      dropped += queue.length;
      queue = batch;
    } else {
      queue.push(...batch);
    }
    const work =
      policy === "latest" ? queue.splice(Math.max(0, queue.length - capacity)) : queue.splice(0, capacity);
    processed += work.length;
    ageSum += work.reduce((sum, timestamp) => sum + second - timestamp, 0);
    if (policy === "latest") {
      dropped += queue.length;
      queue = [];
    } else if (queue.length > frameBuffer) {
      dropped += queue.length - frameBuffer;
      queue.length = frameBuffer;
    }
    samples.push(queue.length);
  }
  return {
    processed,
    dropped,
    pending: queue.length,
    samples,
    received: incoming * horizon,
    averageAge: processed ? ageSum / processed : 0,
  };
}
