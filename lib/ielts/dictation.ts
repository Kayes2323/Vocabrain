/**
 * Dictation check for one transcript line: compares what the learner typed with the line, word by word, deterministically.
 * Case and punctuation are ignored (the real test does not mark them in a dictation like this); a word is "close" when it is
 * one or two letters away, which usually means a spelling slip rather than a mishearing.
 */
export type DictationWord = { word: string; status: 'ok' | 'close' | 'wrong' | 'missing' };
export interface DictationResult {
  words: DictationWord[];
  /** Words typed that are not in the line, in order. */
  extra: string[];
  correct: number;
  total: number;
  exact: boolean;
}

const words = (s: string) =>
  s
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[^a-z0-9' ]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

function distance(a: string, b: string): number {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)] as number[]);
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[a.length][b.length];
}

/** Aligns typed words to the line with a longest-common-subsequence pass, then classifies the gaps. */
export function checkDictation(line: string, typed: string): DictationResult {
  const target = words(line);
  const given = words(typed);
  const n = target.length;
  const m = given.length;
  const lcs = Array.from({ length: n + 1 }, () => Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) lcs[i][j] = target[i] === given[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);

  const out: DictationWord[] = [];
  const extra: string[] = [];
  let i = 0;
  let j = 0;
  while (i < n) {
    if (j < m && target[i] === given[j]) {
      out.push({ word: target[i], status: 'ok' });
      i++;
      j++;
    } else if (j < m && lcs[i][j + 1] >= lcs[i + 1][j]) {
      // A typed word that matches nothing at this spot: a near spelling of the target word, or an extra word.
      if (distance(target[i], given[j]) <= 2 && target[i].length > 2) {
        out.push({ word: target[i], status: 'close' });
        i++;
        j++;
      } else {
        extra.push(given[j]);
        j++;
      }
    } else {
      out.push({ word: target[i], status: j < m && distance(target[i], given[j]) <= 2 && target[i].length > 2 ? 'close' : 'missing' });
      if (out[out.length - 1].status === 'close') j++;
      i++;
    }
  }
  while (j < m) extra.push(given[j++]);
  const correct = out.filter((w) => w.status === 'ok').length;
  return { words: out, extra, correct, total: n, exact: correct === n && extra.length === 0 };
}
