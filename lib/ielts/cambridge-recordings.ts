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
  'cambridge-15-test-1': { edition: 15, n: 1, parts: [448, 867, 1300], end: 1847, url: '/audio/c15/1.mp3' },
  'cambridge-15-test-2': { edition: 15, n: 2, parts: [484, 907, 1333], end: 1874, url: '/audio/c15/2.mp3' },
  'cambridge-15-test-3': { edition: 15, n: 3, parts: [442, 867, 1277], end: 1948, url: '/audio/c15/3.mp3' },
  'cambridge-15-test-4': { edition: 15, n: 4, parts: [475, 856, 1275], end: 1743, url: '/audio/c15/4.mp3' },
  'cambridge-16-test-1': { edition: 16, n: 1, parts: [408, 825, 1226], end: 1810, url: '/audio/c16/1.mp3' },
  'cambridge-16-test-2': { edition: 16, n: 2, parts: [348, 744, 1137], end: 1599, url: '/audio/c16/2.mp3' },
  'cambridge-16-test-3': { edition: 16, n: 3, parts: [493, 901, 1312], end: 1863, url: '/audio/c16/3.mp3' },
  'cambridge-16-test-4': { edition: 16, n: 4, parts: [371, 720, 1130], end: 1676, url: '/audio/c16/4.mp3' },
  'cambridge-17-test-1': { edition: 17, n: 1, parts: [356, 731, 1141], end: 1589, url: '/audio/c17/1.mp3' },
  'cambridge-17-test-2': { edition: 17, n: 2, parts: [447, 861, 1222], end: 1652, url: '/audio/c17/2.mp3' },
  'cambridge-17-test-3': { edition: 17, n: 3, parts: [361, 775, 1191], end: 1676, url: '/audio/c17/3.mp3' },
  'cambridge-17-test-4': { edition: 17, n: 4, parts: [332, 757, 1141], end: 1652, url: '/audio/c17/4.mp3' },
  'cambridge-18-test-1': { edition: 18, n: 1, parts: [394, 792, 1192], end: 1680, url: '/audio/c18/1.mp3' },
  'cambridge-18-test-2': { edition: 18, n: 2, parts: [387, 794, 1184], end: 1593, url: '/audio/c18/2.mp3' },
  'cambridge-18-test-3': { edition: 18, n: 3, parts: [395, 825, 1162], end: 1607, url: '/audio/c18/3.mp3' },
  'cambridge-18-test-4': { edition: 18, n: 4, parts: [348, 754, 1140], end: 1619, url: '/audio/c18/4.mp3' },
  'cambridge-19-test-1': { edition: 19, n: 1, parts: [470, 906, 1321], end: 1700, url: '/audio/c19/1.mp3' },
  'cambridge-19-test-2': { edition: 19, n: 2, parts: [484, 873, 1294], end: 1699, url: '/audio/c19/2.mp3' },
  'cambridge-19-test-3': { edition: 19, n: 3, parts: [321, 722, 1147], end: 1715, url: '/audio/c19/3.mp3' },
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
