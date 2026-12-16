import { SUBJECTS, subjectById } from '@/lib/abroad/catalog/taxonomy';
import type { DegreeLevel } from '@/lib/constants';
import { COUNTRIES } from '@/lib/content/countries';
import { emptyFilters, type FinderFilters } from './filters';

/**
 * Natural-language search → editable filters. Deterministic and rule-based:
 * no model call, no silent assumption. Whatever cannot be mapped is shown back
 * to the student ("not understood", or one clarifying question), never guessed.
 */
export type ChipKind = 'country' | 'region' | 'level' | 'subject' | 'language' | 'tuitionFree' | 'scholarship' | 'text';

export interface Chip {
  /** Stable id, also the key used to remove the chip. */
  id: string;
  kind: ChipKind;
  /** What the chip holds: a country code, a level id, a subject id, a language code or the free text. */
  value: string;
}

export interface Clarification {
  /** The word that could not be mapped exactly. */
  term: string;
  /** Reviewed subjects that contain the word. Choosing one is the student's decision. */
  options: { subjectId: string }[];
}

export interface Unsupported {
  term: string;
  /** i18n key suffix explaining why MINO cannot filter on it. */
  why: 'ranking' | 'affordability' | 'fully-funded';
}

export interface ParsedQuery {
  chips: Chip[];
  clarifications: Clarification[];
  /** Words that could not be mapped (shown, never searched for). */
  notUnderstood: string[];
  /** Things the student asked for that MINO has no verified data to filter on. */
  unsupported: Unsupported[];
}

const norm = (s: string) => s.normalize('NFKC').toLowerCase().replace(/[’']/g, "'");

/** Latin phrases need word boundaries; Bangla attaches case endings to the word, so it only needs `includes`. */
const isLatin = (s: string) => /^[\x00-\x7f]+$/.test(s);
function findPhrase(text: string, phrase: string): number {
  if (!isLatin(phrase)) return text.indexOf(phrase);
  const re = new RegExp(`(^|[^a-z0-9])(${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?=$|[^a-z0-9])`);
  const m = re.exec(text);
  return m ? m.index + m[1].length : -1;
}

interface Term {
  phrase: string;
  chip: Omit<Chip, 'id'>;
}

const COUNTRY_BN: Record<string, string[]> = {
  DE: ['জার্মানি'],
  HU: ['হাঙ্গেরি', 'হাঙ্গেরী'],
  KR: ['দক্ষিণ কোরিয়া', 'কোরিয়া'],
  FR: ['ফ্রান্স'],
  NL: ['নেদারল্যান্ড', 'হল্যান্ড'],
  SE: ['সুইডেন'],
  FI: ['ফিনল্যান্ড'],
  IE: ['আয়ারল্যান্ড'],
  ES: ['স্পেন'],
  DK: ['ডেনমার্ক'],
  MY: ['মালয়েশিয়া'],
  PL: ['পোল্যান্ড'],
  CZ: ['চেক'],
  AT: ['অস্ট্রিয়া'],
  CH: ['সুইজারল্যান্ড'],
  LT: ['লিথুয়ানিয়া'],
  LV: ['লাটভিয়া'],
  MT: ['মাল্টা'],
  SI: ['স্লোভেনিয়া'],
  NO: ['নরওয়ে'],
  IT: ['ইতালি'],
  JP: ['জাপান'],
  CN: ['চীন'],
  TR: ['তুরস্ক'],
  CA: ['কানাডা'],
  AU: ['অস্ট্রেলিয়া'],
  GB: ['যুক্তরাজ্য', 'ইংল্যান্ড'],
  US: ['যুক্তরাষ্ট্র', 'আমেরিকা'],
  NZ: ['নিউজিল্যান্ড'],
  CY: ['সাইপ্রাস'],
  RO: ['রোমানিয়া'],
};

const COUNTRY_EN_EXTRA: Record<string, string[]> = {
  DE: ['german', 'deutschland'],
  HU: ['hungarian'],
  KR: ['korea', 'korean'],
  FR: ['french'],
  NL: ['dutch', 'holland', 'the netherlands'],
  SE: ['swedish'],
  FI: ['finnish'],
  IE: ['irish'],
  ES: ['spanish'],
  DK: ['danish'],
  MY: ['malaysian'],
  PL: ['polish'],
  CZ: ['czechia', 'czech'],
  AT: ['austrian'],
  CH: ['swiss'],
  GB: ['uk', 'britain', 'england'],
  US: ['usa', 'america'],
};

const LEVELS: [string[], DegreeLevel][] = [
  [['bachelor', "bachelor's", 'bachelors', 'undergraduate', 'undergrad', 'bsc', 'b.sc', 'ব্যাচেলর', 'স্নাতক ', 'আন্ডারগ্র্যাজুয়েট'], 'bachelors'],
  [['master', "master's", 'masters', 'postgraduate', 'msc', 'm.sc', 'মাস্টার্স', 'মাস্টার', 'স্নাতকোত্তর'], 'masters'],
  [['phd', 'ph.d', 'doctorate', 'doctoral', 'ডক্টরেট', 'পিএইচডি'], 'phd'],
];

const LANGUAGES: [string[], string][] = [
  [['english-taught', 'english taught', 'taught in english', 'in english', 'ইংরেজি মাধ্যম', 'ইংরেজিতে', 'ইংলিশ'], 'en'],
  [['german-taught', 'taught in german', 'in german', 'জার্মান ভাষায়'], 'de'],
  [['french-taught', 'taught in french'], 'fr'],
  [['hungarian-taught', 'taught in hungarian'], 'hu'],
];

const TUITION_FREE = ['tuition-free', 'tuition free', 'free tuition', 'no tuition', 'zero tuition', 'টিউশন ফ্রি', 'টিউশন ফি ছাড়া', 'বিনা টিউশন'];
const SCHOLARSHIP = ['scholarship', 'scholarships', 'স্কলারশিপ', 'বৃত্তি'];
const FULLY_FUNDED = ['fully funded', 'fully-funded', 'full scholarship', 'ফুল ফান্ডেড', 'ফুল স্কলারশিপ'];
const RANKING = ['top-ranked', 'top ranked', 'top ranking', 'best university', 'best universities', 'ranked', 'ranking', 'র‍্যাংক', 'র‌্যাঙ্কিং', 'শীর্ষ'];
const AFFORDABLE = ['affordable', 'cheap', 'low cost', 'low tuition', 'low-cost', 'cheapest', 'কম খরচ', 'সস্তা'];
const EUROPE = ['europe', 'european', 'ইউরোপ'];

const STOPWORDS = new Set([
  'a', 'an', 'the', 'in', 'at', 'for', 'of', 'to', 'and', 'or', 'with', 'within', 'my', 'me', 'i', 'want', 'wants', 'need', 'looking', 'find', 'show', 'search', 'study', 'studying',
  'program', 'programs', 'programme', 'programmes', 'course', 'courses', 'degree', 'degrees', 'university', 'universities', 'abroad', 'good', 'best', 'some', 'any', 'under', 'budget',
  'taught', 'based', 'please', 'can', 'could', 'would', 'like', 'on', 'from', 'by', 'is', 'are', 'that', 'this', 'it', 'as', 'be',
  'আমি', 'চাই', 'পড়তে', 'পড়া', 'খুঁজছি', 'প্রোগ্রাম', 'বিশ্ববিদ্যালয়', 'কোর্স', 'এ', 'তে', 'জন্য', 'এবং', 'ও', 'কি', 'কী', 'আছে', 'সহ', 'সাথে', 'থেকে',
]);

function buildCountryTerms(): Term[] {
  const terms: Term[] = [];
  for (const c of COUNTRIES) {
    const en = [c.name.toLowerCase(), ...(COUNTRY_EN_EXTRA[c.code] ?? [])];
    for (const phrase of [...en, ...(COUNTRY_BN[c.code] ?? [])]) terms.push({ phrase: norm(phrase), chip: { kind: 'country', value: c.code } });
  }
  return terms;
}

function buildSubjectTerms(): Term[] {
  const terms: Term[] = [];
  for (const s of SUBJECTS) {
    // Exact label or reviewed alias only. Official title examples and related subjects never match.
    for (const phrase of [s.label.en, s.label.bn, ...s.reviewedAliases]) terms.push({ phrase: norm(phrase), chip: { kind: 'subject', value: s.id } });
    if (s.label.en.includes(' / ')) for (const part of s.label.en.split(' / ').filter((x) => x.includes(' '))) terms.push({ phrase: norm(part), chip: { kind: 'subject', value: s.id } });
  }
  return terms;
}

const TERMS: Term[] = [
  ...buildSubjectTerms(),
  ...buildCountryTerms(),
  ...LEVELS.flatMap(([phrases, level]) => phrases.map((p) => ({ phrase: norm(p), chip: { kind: 'level' as const, value: level } }))),
  ...LANGUAGES.flatMap(([phrases, lang]) => phrases.map((p) => ({ phrase: norm(p), chip: { kind: 'language' as const, value: lang } }))),
  ...TUITION_FREE.map((p) => ({ phrase: norm(p), chip: { kind: 'tuitionFree' as const, value: 'true' } })),
  ...EUROPE.map((p) => ({ phrase: norm(p), chip: { kind: 'region' as const, value: 'Europe' } })),
].sort((a, b) => b.phrase.length - a.phrase.length);

const chipId = (c: Omit<Chip, 'id'>) => `${c.kind}:${c.value}`;

/** Words of the subject label/aliases, used only to offer a clarifying choice. */
function subjectsContaining(word: string): string[] {
  return SUBJECTS.filter((s) => [s.label.en, ...s.reviewedAliases].some((n) => norm(n).split(/[^a-z0-9]+/).includes(word))).map((s) => s.id);
}

export function parseQuery(input: string): ParsedQuery {
  let text = ` ${norm(input)} `;
  const chips: Chip[] = [];
  const unsupported: Unsupported[] = [];
  const add = (c: Omit<Chip, 'id'>) => {
    const id = chipId(c);
    if (!chips.some((x) => x.id === id)) chips.push({ id, ...c });
  };
  const blank = (phrase: string, at: number) => {
    text = text.slice(0, at) + ' '.repeat(phrase.length) + text.slice(at + phrase.length);
  };

  // Things MINO cannot filter on come first so their words are not read as subjects.
  for (const [list, why] of [[FULLY_FUNDED, 'fully-funded'], [RANKING, 'ranking'], [AFFORDABLE, 'affordability']] as const) {
    for (const raw of list) {
      const phrase = norm(raw);
      const at = findPhrase(text, phrase);
      if (at >= 0) {
        unsupported.push({ term: raw, why });
        blank(phrase, at);
        if (why === 'fully-funded') add({ kind: 'scholarship', value: 'true' });
      }
    }
  }

  for (const term of TERMS) {
    let at = findPhrase(text, term.phrase);
    while (at >= 0) {
      add(term.chip);
      blank(term.phrase, at);
      at = findPhrase(text, term.phrase);
    }
  }
  for (const raw of SCHOLARSHIP) {
    const phrase = norm(raw);
    const at = findPhrase(text, phrase);
    if (at >= 0) {
      add({ kind: 'scholarship', value: 'true' });
      blank(phrase, at);
    }
  }

  // What is left: ask about it (a subject word), search it (a plain title word), or report it.
  const leftover = text
    .split(/[\s,.;:!?()/\\"“”-]+/)
    .map((w) => w.trim())
    .filter((w) => w && !STOPWORDS.has(w) && !/^\d+$/.test(w));
  const clarifications: Clarification[] = [];
  const notUnderstood: string[] = [];
  const textWords: string[] = [];
  for (const w of leftover) {
    const options = isLatin(w) && w.length >= 4 ? subjectsContaining(w) : [];
    if (options.length) clarifications.push({ term: w, options: options.map((subjectId) => ({ subjectId })) });
    else if (isLatin(w) && w.length >= 4) textWords.push(w);
    else notUnderstood.push(w);
  }
  if (textWords.length && !clarifications.length) add({ kind: 'text', value: textWords.join(' ') });
  else notUnderstood.push(...textWords);

  // Two subjects in one sentence is ambiguous: keep the first and say so.
  const subjectChips = chips.filter((c) => c.kind === 'subject');
  if (subjectChips.length > 1) {
    const [first, ...rest] = subjectChips;
    for (const c of rest) chips.splice(chips.indexOf(c), 1);
    clarifications.push({ term: subjectById(first.value)?.label.en ?? first.value, options: subjectChips.map((c) => ({ subjectId: c.value })) });
  }

  return { chips, clarifications, notUnderstood, unsupported };
}

/** Turns chips into finder filters. Regions expand to the countries MINO lists in that region, visibly (the chip stays). */
export function filtersFromChips(chips: Chip[]): FinderFilters {
  const f = emptyFilters();
  for (const c of chips) {
    switch (c.kind) {
      case 'country':
        if (!f.countries.includes(c.value)) f.countries.push(c.value);
        break;
      case 'region':
        for (const country of COUNTRIES.filter((x) => x.region === c.value)) if (!f.countries.includes(country.code)) f.countries.push(country.code);
        break;
      case 'level':
        f.levels.push(c.value as DegreeLevel);
        break;
      case 'subject':
        f.subjectId = c.value;
        break;
      case 'language':
        f.languages.push(c.value);
        break;
      case 'tuitionFree':
        f.tuitionFree = true;
        break;
      case 'scholarship':
        f.scholarship = true;
        break;
      case 'text':
        f.text = c.value;
        break;
    }
  }
  return f;
}
