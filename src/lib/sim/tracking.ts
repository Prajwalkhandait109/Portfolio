/**
 * Centroid tracking and line-crossing, run on made-up people.
 *
 * Distances are fractions of the frame width. The detector is perfect: every
 * visible person is found in every processed frame, so any wrong count comes
 * from tracking alone.
 */
export type Point = { x: number; y: number };

/** `person` is the truth the tracker never sees. It is only used to check its work. */
export type Detection = Point & { person: number };

export type Track = {
  id: number;
  position: Detection;
  trail: Point[];
  /** True once this track has crossed the counting line. */
  counted: boolean;
};

export type TrackingFrame = { tracks: Track[]; count: number };

export type TrackingRun = {
  frames: TrackingFrame[];
  duration: number;
  count: number;
  /** Times a track jumped from one person to another. */
  swaps: number;
  /** Distance each person covers between two processed frames. */
  movement: number;
};

export const FRAME_HEIGHT = 0.5;
export const LINE_X = 0.5;
/** A detection further than this from a track's last position is a new person. */
export const MATCH_DISTANCE = 0.1;

export const PACES = { stroll: 0.18, walk: 0.3, run: 0.6 } as const;
export type Pace = keyof typeof PACES;

const MARGIN = 0.05;
const STAGGER = 0.2;
const TRAIL_LENGTH = 12;

/**
 * Each person enters on one side, walks straight across and leaves on the other.
 * `apart` keeps people going opposite ways further from each other than the match
 * distance, so only the frame rate can break tracking. `close` lets them brush past.
 */
const PEOPLE = [
  { direction: 1, apart: 0.14, close: 0.2 },
  { direction: -1, apart: 0.34, close: 0.34 },
  { direction: 1, apart: 0.2, close: 0.4 },
  { direction: 1, apart: 0.16, close: 0.24 },
  { direction: -1, apart: 0.38, close: 0.18 },
  { direction: -1, apart: 0.36, close: 0.38 },
] as const;

export type Spacing = "apart" | "close";

/** Everyone crosses the line exactly once, so this is the right answer. */
export const PEOPLE_COUNT = PEOPLE.length;

const crossingTime = (speed: number) => (1 + 2 * MARGIN) / speed;

/** Where each visible person really is, whether or not a frame is processed then. */
export function peopleAt(time: number, speed: number, spacing: Spacing): Detection[] {
  return PEOPLE.flatMap((walker, i) => {
    const travelled = (time - i * STAGGER * crossingTime(speed)) * speed - MARGIN;
    const x = walker.direction === 1 ? travelled : 1 - travelled;
    return x >= 0 && x <= 1 ? [{ x, y: walker[spacing], person: i }] : [];
  });
}

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

/** Matches detections to tracks, closest pairs first. Unmatched tracks are dropped. */
export function matchTracks(tracks: Track[], detections: Detection[], nextId: () => number): Track[] {
  const pairs = tracks
    .flatMap((track) => detections.map((detection) => ({ track, detection, gap: distance(track.position, detection) })))
    .filter((pair) => pair.gap <= MATCH_DISTANCE)
    .sort((a, b) => a.gap - b.gap);

  const matched = new Map<Detection, Track>();
  const used = new Set<Track>();
  for (const { track, detection } of pairs) {
    if (used.has(track) || matched.has(detection)) continue;
    used.add(track);
    matched.set(detection, track);
  }

  return detections.map((position) => {
    const track = matched.get(position);
    if (!track) return { id: nextId(), position, trail: [position], counted: false };
    return { ...track, position, trail: [...track.trail, position].slice(-TRAIL_LENGTH) };
  });
}

export function simulateTracking(fps: number, pace: Pace, spacing: Spacing = "apart"): TrackingRun {
  const speed = PACES[pace];
  const duration = crossingTime(speed) * (1 + (PEOPLE.length - 1) * STAGGER);
  const frames: TrackingFrame[] = [];
  let tracks: Track[] = [];
  let count = 0;
  let swaps = 0;
  let lastId = 0;

  for (let i = 0; i <= Math.floor(duration * fps); i++) {
    const before = new Map(tracks.map((track) => [track.id, track.position]));
    tracks = matchTracks(tracks, peopleAt(i / fps, speed, spacing), () => ++lastId).map((track) => {
      const previous = before.get(track.id);
      if (previous && previous.person !== track.position.person) swaps += 1;
      const crossed = previous !== undefined && previous.x < LINE_X !== track.position.x < LINE_X;
      if (crossed) count += 1;
      return crossed ? { ...track, counted: true } : track;
    });
    frames.push({ tracks, count });
  }

  return { frames, duration, count, swaps, movement: speed / fps };
}
