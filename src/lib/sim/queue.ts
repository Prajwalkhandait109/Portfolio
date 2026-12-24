/**
 * A first-come, first-served job queue with a fixed number of workers.
 * Every job takes the same time, so the only thing that varies is waiting.
 */
export type QueueInput = {
  images: number;
  /** Seconds between one upload and the next. 0 means they all arrive at once. */
  gap: number;
  workers: number;
  /** Seconds a worker spends on one job. */
  service: number;
};

export type Job = { arrival: number; start: number; end: number };

export type QueueRun = {
  jobs: Job[];
  /** When the last result is ready. */
  duration: number;
  /** Longest time from an upload to its result. */
  longestWait: number;
  /** Most jobs waiting for a worker at the same moment. */
  peakQueue: number;
};

/** Absorbs floating-point noise when two events happen at the same moment. */
const EPSILON = 1e-9;

export function simulateQueue({ images, gap, workers, service }: QueueInput): QueueRun {
  const freeAt = Array.from({ length: workers }, () => 0);
  const jobs = Array.from({ length: images }, (_, i) => {
    const arrival = i * gap;
    const worker = freeAt.indexOf(Math.min(...freeAt));
    const start = Math.max(arrival, freeAt[worker]);
    const end = start + service;
    freeAt[worker] = end;
    return { arrival, start, end };
  });

  // The queue can only reach a new peak at the moment something arrives.
  const waitingAt = (time: number) =>
    jobs.filter((job) => job.arrival <= time + EPSILON && job.start > time + EPSILON).length;

  return {
    jobs,
    duration: Math.max(...jobs.map((job) => job.end)),
    longestWait: Math.max(...jobs.map((job) => job.end - job.arrival)),
    peakQueue: Math.max(...jobs.map((job) => waitingAt(job.arrival))),
  };
}
