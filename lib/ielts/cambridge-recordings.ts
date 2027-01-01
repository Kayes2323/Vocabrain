/** Continuous user-supplied Listening recordings; inter-part cue points are
 * measured from the check/read pauses in the source audio. Seconds. */
export type CambridgeTrack = {
  edition: number;
  n: number;
  parts: number[];
  end: number;
  url: string;
};

export const recordings: Partial<Record<string, CambridgeTrack>> = {
  'cambridge-19-test-1': { edition: 19, n: 1, parts: [470, 906, 1321], end: 1700, url: '/audio/c19/1.mp3' },
  'cambridge-19-test-2': { edition: 19, n: 2, parts: [484, 873, 1294], end: 1699, url: '/audio/c19/2.mp3' },
  'cambridge-19-test-4': { edition: 19, n: 4, parts: [340, 756, 1188], end: 1648, url: '/audio/c19/4.mp3' },
  'cambridge-20-test-1': { edition: 20, n: 1, parts: [405, 887, 1350], end: 1770, url: '/audio/c20/1.mp3' },
  'cambridge-20-test-2': { edition: 20, n: 2, parts: [409, 836, 1258], end: 1790, url: '/audio/c20/2.mp3' },
  'cambridge-20-test-3': { edition: 20, n: 3, parts: [422, 882, 1321], end: 1799, url: '/audio/c20/3.mp3' },
  'cambridge-20-test-4': { edition: 20, n: 4, parts: [417, 889, 1360], end: 1913, url: '/audio/c20/4.mp3' },
};
