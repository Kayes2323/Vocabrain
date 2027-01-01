/** Media played ranges are disjoint. Seeking past a gap does not count it. */
export function heardClip(duration: number, ranges: Pick<TimeRanges, 'length' | 'start' | 'end'>): boolean {
  if (!Number.isFinite(duration) || duration <= 0) return false;
  let heard = 0;
  for (let i = 0; i < ranges.length; i++) heard += ranges.end(i) - ranges.start(i);
  return heard >= duration * 0.95;
}
