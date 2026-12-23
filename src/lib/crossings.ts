/** Illustrative tracks in percentages of the generated crosswalk image.
 * x and y locate the current centroid. The short histories are hand-authored.
 */
export const tracks = [
  { x: 14.5, y: 18.8, start: 34, width: 9.8, height: 15 },
  { x: 69, y: 15.2, start: 43, width: 10, height: 15 },
  { x: 40, y: 40.3, start: 23, width: 10, height: 14 },
  { x: 78.5, y: 47.5, start: 94, width: 9.6, height: 15 },
  { x: 18.7, y: 64.8, start: 39, width: 9, height: 15 },
  { x: 60.6, y: 76, start: 34, width: 10.4, height: 16 },
] as const;

export function crossed(start: number, end: number, line: number) {
  return (start < line && end >= line) || (start > line && end <= line);
}

export function countAt(line: number) {
  const matches = tracks.filter((t) => crossed(t.start, t.x, line));
  const right = matches.filter((t) => t.x > t.start).length;
  return { right, left: matches.length - right, total: matches.length };
}
