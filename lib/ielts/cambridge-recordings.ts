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
  'cambridge-18-test-1': { edition: 18, n: 1, parts: [394, 792, 1192], end: 1680, url: '/audio/c18/1.mp3' },
  'cambridge-18-test-2': { edition: 18, n: 2, parts: [387, 794, 1184], end: 1593, url: '/audio/c18/2.mp3' },
  'cambridge-18-test-3': { edition: 18, n: 3, parts: [395, 825, 1162], end: 1607, url: '/audio/c18/3.mp3' },
  'cambridge-18-test-4': { edition: 18, n: 4, parts: [348, 754, 1140], end: 1619, url: '/audio/c18/4.mp3' },
  'cambridge-19-test-1': { edition: 19, n: 1, parts: [470, 906, 1321], end: 1700, url: '/audio/c19/1.mp3' },
  'cambridge-19-test-2': { edition: 19, n: 2, parts: [484, 873, 1294], end: 1699, url: '/audio/c19/2.mp3' },
  'cambridge-19-test-4': { edition: 19, n: 4, parts: [340, 756, 1188], end: 1648, url: '/audio/c19/4.mp3' },
  'cambridge-20-test-1': { edition: 20, n: 1, parts: [405, 887, 1350], end: 1770, url: '/audio/c20/1.mp3' },
  'cambridge-20-test-2': { edition: 20, n: 2, parts: [409, 836, 1258], end: 1790, url: '/audio/c20/2.mp3' },
  'cambridge-20-test-3': { edition: 20, n: 3, parts: [422, 882, 1321], end: 1799, url: '/audio/c20/3.mp3' },
  'cambridge-20-test-4': { edition: 20, n: 4, parts: [417, 889, 1360], end: 1913, url: '/audio/c20/4.mp3' },
  'cambridge-21-test-1': { edition: 21, n: 1, parts: [461, 900, 1311], end: 1793, url: '/audio/c21/1.mp3' },
  'cambridge-21-test-2': { edition: 21, n: 2, parts: [501, 863, 1303], end: 1761, url: '/audio/c21/2.mp3' },
  'cambridge-21-test-3': { edition: 21, n: 3, parts: [429, 834, 1220], end: 1729, url: '/audio/c21/3.mp3' },
  'cambridge-21-test-4': { edition: 21, n: 4, parts: [423, 850, 1234], end: 1613, url: '/audio/c21/4.mp3' },
};
