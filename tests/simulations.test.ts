import assert from "node:assert/strict";
import { test } from "node:test";
import { simulateQueue } from "../src/lib/sim/queue";
import { CLIPS, MAX_OUTAGE, countClips, simulateStorage } from "../src/lib/sim/storage";
import { MATCH_DISTANCE, PACES, PEOPLE_COUNT, matchTracks, simulateTracking, type Pace } from "../src/lib/sim/tracking";

const close = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} ≠ ${expected}`);

test("queue: one worker handles a burst one job at a time", () => {
  const run = simulateQueue({ images: 4, gap: 0, workers: 1, service: 2 });
  assert.deepEqual(run.jobs.map((job) => job.start), [0, 2, 4, 6]);
  assert.equal(run.longestWait, 8);
  assert.equal(run.peakQueue, 3);
});

test("queue: a second worker halves the time to clear a burst", () => {
  const run = simulateQueue({ images: 4, gap: 0, workers: 2, service: 2 });
  assert.equal(run.duration, 4);
  assert.equal(run.peakQueue, 2);
});

test("queue: nothing waits when uploads arrive no faster than they are processed", () => {
  const run = simulateQueue({ images: 12, gap: 0.8, workers: 1, service: 0.8 });
  assert.equal(run.peakQueue, 0);
  close(run.longestWait, 0.8);
});

test("queue: never runs more jobs than there are workers", () => {
  for (const workers of [1, 2, 3, 4]) {
    for (const gap of [0, 0.1, 0.3, 0.7]) {
      const { jobs } = simulateQueue({ images: 12, gap, workers, service: 0.79 });
      for (const { start } of jobs) {
        const running = jobs.filter((job) => job.start <= start + 1e-9 && job.end > start + 1e-9).length;
        assert.ok(running <= workers);
      }
    }
  }
});

const base = { outage: 8, disk: 10, fallback: true, deviceFails: false, sdCard: false };
const last = (input: typeof base) => simulateStorage(input).steps[CLIPS];

test("storage: without an outage every clip goes to the network", () => {
  assert.equal(countClips(last({ ...base, outage: 0, deviceFails: true }), "network"), CLIPS);
});

test("storage: fallback keeps every clip when the disk is large enough", () => {
  const clips = last(base);
  assert.equal(countClips(clips, "lost"), 0);
  assert.equal(countClips(clips, "synced"), 8);
});

test("storage: clips that do not fit on the disk are lost", () => {
  const run = simulateStorage({ ...base, disk: 3 });
  assert.equal(run.peakLocal, 3);
  assert.equal(countClips(run.steps[CLIPS], "lost"), 5);
});

test("storage: without fallback the whole outage is lost", () => {
  assert.equal(countClips(last({ ...base, fallback: false }), "lost"), 8);
});

test("storage: a device failure loses whatever has not synchronized", () => {
  assert.equal(countClips(last({ ...base, deviceFails: true }), "lost"), 8);
});

test("storage: a full disk and a failed device are counted separately", () => {
  const run = simulateStorage({ ...base, disk: 6, deviceFails: true });
  assert.equal(run.failedWithDevice, 6);
  assert.equal(countClips(run.steps[CLIPS], "lost"), 8);
});

test("storage: the camera's SD card makes every missed clip retrievable", () => {
  for (let outage = 0; outage <= MAX_OUTAGE; outage++) {
    for (const deviceFails of [true, false]) {
      const input = { outage, disk: 4, fallback: true, deviceFails };
      const without = last({ ...input, sdCard: false });
      const withCard = last({ ...input, sdCard: true });
      assert.equal(countClips(withCard, "lost"), 0);
      assert.equal(countClips(withCard, "camera"), countClips(without, "lost"));
    }
  }
});

test("storage: every clip is accounted for at the end, and lost clips never return", () => {
  for (let outage = 0; outage <= MAX_OUTAGE; outage++) {
    for (const deviceFails of [true, false]) {
      const { steps } = simulateStorage({ outage, disk: 4, fallback: true, deviceFails, sdCard: false });
      assert.equal(countClips(steps[CLIPS], "pending"), 0);
      for (let i = 1; i < steps.length; i++) {
        steps[i - 1].forEach((state, clip) => {
          if (state === "lost") assert.equal(steps[i][clip], "lost");
        });
      }
    }
  }
});

test("tracking: a near detection keeps its identity, a far one becomes a new track", () => {
  const track = { id: 1, position: { x: 0.2, y: 0.2, person: 0 }, trail: [], counted: false };
  assert.equal(matchTracks([track], [{ x: 0.25, y: 0.2, person: 0 }], () => 2)[0].id, 1);
  assert.equal(matchTracks([track], [{ x: 0.35, y: 0.2, person: 0 }], () => 2)[0].id, 2);
});

const paces = Object.keys(PACES) as Pace[];

test("tracking: with people apart, every rate inside the match distance is exact and swap-free", () => {
  for (const pace of paces) {
    for (let fps = 1; fps <= 15; fps++) {
      const run = simulateTracking(fps, pace);
      if (run.movement > MATCH_DISTANCE * 0.95) continue; // at the limit itself, rounding decides
      assert.deepEqual([run.count, run.swaps], [PEOPLE_COUNT, 0], `${pace} at ${fps} FPS`);
    }
  }
});

test("tracking: loses people when they move further than the match distance", () => {
  for (const pace of paces) {
    for (let fps = 1; fps <= 15; fps++) {
      const run = simulateTracking(fps, pace);
      if (run.movement > MATCH_DISTANCE * 1.05) assert.ok(run.count < PEOPLE_COUNT, `${pace} at ${fps} FPS counted ${run.count}`);
    }
  }
});

test("tracking: people passing close together can swap identities", () => {
  assert.ok(simulateTracking(8, "walk", "close").swaps > 0);
});
