import { PROGRAMS, UNIVERSITIES } from '@/lib/content/universities';
import { UNI_LAYERS } from '@/lib/content/university-layers';
import programmesDe from '@/lib/content/catalog/programmes-de.json';
import programmesHu from '@/lib/content/catalog/programmes-hu.json';
import { DEGREE_LEVELS, type DegreeLevel } from '@/lib/constants';
import type { CostPeriod as LegacyCostPeriod, Program, SourceRef, SourceType, SourcedValue, University } from '@/lib/models';
import type { DataStatus, ProgramProfile, SourcedText, UniversityProfile } from '@/lib/abroad/university-layer';
import { conflicting, fromLegacyStatus, known, unknown, weakest } from './fact';
import { exactSubject, subjectById } from './taxonomy';
import type {
  ApplicationRouteType,
  CatalogInstitution,
  CatalogIntake,
  CatalogProgramme,
  CatalogScholarshipRoute,
  CatalogSource,
  Cost,
  CostPeriod,
  DeadlineValue,
  Duration,
  Fact,
  Requirement,
  RequirementValue,
} from './types';
import type { FactStatus } from '@/lib/models';

/* ------------------------------------------------------------------ helpers */

function source(s: {
  url: string | null;
  organization: string;
  sourceType: SourceType;
  checkedAt: string;
  status: FactStatus;
  academicYearOrIntake?: string | null;
  scope?: CatalogSource['scope'];
  note?: string;
}): CatalogSource {
  return {
    url: s.url,
    organization: s.organization,
    sourceType: s.sourceType,
    checkedAt: s.checkedAt,
    academicYearOrIntake: s.academicYearOrIntake ?? null,
    scope: s.scope ?? null,
    status: s.status,
    ...(s.note ? { note: s.note } : {}),
  };
}

const fromRef = (ref: SourceRef, checkedAt: string, status: FactStatus, extra: Partial<Parameters<typeof source>[0]> = {}): CatalogSource =>
  source({ url: ref.url ?? null, organization: ref.name, sourceType: ref.sourceType, checkedAt, status, ...extra });

const hostOf = (url: string): string => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};

/** "3.5 years", "7 semesters", "6 years" -> months. A semester counts as 6 months. */
export function parseDuration(text: string | null | undefined): Fact<Duration> {
  if (!text) return unknown('not stated in the record');
  const years = /(\d+(?:\.\d+)?)\s*years?/i.exec(text);
  if (years) return known({ months: Math.round(parseFloat(years[1]) * 12), as: text }, null, 'partly-verified');
  const sem = /(\d+)\s*semesters?/i.exec(text);
  if (sem) return known({ months: parseInt(sem[1], 10) * 6, as: text }, null, 'partly-verified', { note: 'Months derived from semesters (6 months each).' });
  return unknown(`Duration "${text}" could not be read as a number of months`);
}

/** Attach the record's own source and status to a parsed duration. */
const durationWith = (d: Fact<Duration>, src: CatalogSource | null, status: FactStatus): Fact<Duration> =>
  d.value === null ? { ...d, source: src } : { ...d, source: src, status };

const legacyPeriod = (p: LegacyCostPeriod | 'program' | 'one-time' | undefined): CostPeriod => {
  switch (p) {
    case 'semester':
    case 'year':
      return p;
    case 'program':
      return 'programme';
    case 'once':
    case 'one-time':
      return 'one-time';
    default:
      return 'unclear';
  }
};

const routeType = (text: string): ApplicationRouteType => {
  if (/uni-assist/i.test(text) && /vpd/i.test(text)) return 'vpd-then-university';
  if (/uni-assist/i.test(text)) return 'uni-assist';
  if (/stipendium/i.test(text)) return 'scholarship-nomination';
  return 'other';
};

const isoLanguage = (text: string): string[] | null => {
  if (/^german/i.test(text)) return ['de'];
  if (/^english/i.test(text)) return ['en'];
  return null;
};

/* --------------------------------------------------------- legacy: registry */

function institutionFromRegistry(u: University): CatalogInstitution {
  const own = u.ownership;
  return {
    id: u.id,
    countryCode: u.countryCode,
    name: u.name,
    city: u.city ?? null,
    officialUrl: u.officialUrl,
    applicationPortalUrl: u.applicationPortalUrl ?? null,
    ownership: own
      ? known(own.value, fromRef(own.source, own.lastVerified, fromLegacyStatus(own.status)), fromLegacyStatus(own.status))
      : unknown('Ownership not recorded in the registry'),
    applicationRoute: unknown('Not recorded in the registry'),
    inRegistry: true,
    inUniversityLayer: false,
    sources: u.officialSource ? [fromRef(u.officialSource, u.updatedAt ?? '', fromLegacyStatus(u.status))] : [],
  };
}

function svFact<T, U>(sv: SourcedValue<T> | undefined, map: (v: T) => U, missing: string): Fact<U> {
  if (!sv) return unknown(missing);
  const status = fromLegacyStatus(sv.status);
  return known(map(sv.value), fromRef(sv.source, sv.lastVerified, status, { scope: { degree: sv.applicableDegree, nationality: sv.applicableStudentType } }), status, sv.notes ? { note: sv.notes } : {});
}

/** Programmes of the global registry (today: South Korea). */
export function adaptRegistryPrograms(programs: Program[] = PROGRAMS, universities: University[] = UNIVERSITIES): CatalogProgramme[] {
  return programs.map((p) => {
    const uni = universities.find((u) => u.id === p.universityId);
    const status = fromLegacyStatus(p.status);
    const checkedAt = p.updatedAt ?? '';
    const officialSource = p.officialSource ? fromRef(p.officialSource, checkedAt, status) : null;
    const requirements: Requirement[] = [];
    if (p.english) {
      const e = p.english;
      requirements.push({
        id: 'english',
        kind: 'language-test',
        label: 'English language test',
        fact: svFact(e, (v) => ({ kind: 'language-test', test: v.test, overall: v.overall, subscores: null, text: v.minimumPerSkill ? `Minimum ${v.minimumPerSkill} in each skill.` : undefined }) as RequirementValue, ''),
      });
    }
    if (p.otherLanguage) {
      requirements.push({
        id: 'other-language',
        kind: 'other-language',
        label: 'Other language requirement',
        fact: svFact(p.otherLanguage, (v) => ({ kind: 'other-language', language: v.language, text: [v.test, v.level !== undefined ? `level ${v.level}` : '', v.note].filter(Boolean).join(' ') }) as RequirementValue, ''),
      });
    }
    if (p.admission) {
      requirements.push({ id: 'admission', kind: 'academic', label: 'Admission requirements', fact: svFact(p.admission, (v) => ({ kind: 'academic', text: v }) as RequirementValue, '') });
    }
    const intakes: CatalogIntake[] = [];
    if (p.applicationWindow || p.intakes) {
      intakes.push({
        id: `${p.id}:intake:0`,
        label: null,
        months: p.intakes?.value,
        applicationDeadline: svFact(p.applicationWindow, (w): DeadlineValue => ({ text: w.opens ? `${w.opens} to ${w.closes}` : `by ${w.closes}`, opens: w.opens, closes: w.closes }), 'No application window recorded'),
        scholarshipDeadline: unknown('Not recorded at programme level'),
        documentsDeadline: unknown('Not recorded at programme level'),
      });
    }
    const out: CatalogProgramme = {
      id: p.id,
      countryCode: uni?.countryCode ?? p.universityId.slice(0, 2).toUpperCase(),
      institutionId: uni ? uni.id : null,
      institutionName: uni?.name ?? p.universityId,
      title: p.title,
      level: p.degreeLevel,
      levelAsStated: null,
      subjectId: exactSubject(p.subject)?.id ?? null,
      subjectNote: exactSubject(p.subject) ? 'Exact match to a draft taxonomy subject.' : `Subject "${p.subject}" is not an exact reviewed taxonomy match.`,
      statedAliases: [],
      campus: unknown('Not recorded at programme level'),
      languages: svFact(p.studyLanguages, (v) => v, 'Teaching language not recorded'),
      duration: svFact(p.duration, (months): Duration => ({ months, as: `${months} months` }), 'Duration not recorded'),
      tuition: p.tuition
        ? { ...svFact(p.tuition, (m): Cost => ({ amount: m.amount, currency: m.currency, period: legacyPeriod(p.tuitionPeriod), academicYear: null, appliesTo: null }), ''), }
        : unknown('Tuition not recorded'),
      applicationFee: unknown('Not recorded at programme level'),
      otherFees: unknown('Not recorded at programme level'),
      intakes,
      requirements,
      applicationRoute: unknown('Not recorded at programme level'),
      scholarships: (p.scholarshipIds ?? []).map((id) => ({
        scholarshipId: id,
        url: null,
        label: id,
        status: 'not-verified' as FactStatus,
        source: null,
        note: 'Link to the scholarship registry only; eligibility lives on the scholarship record.',
      })),
      officialUrl: p.officialUrl ?? null,
      officialSource,
      sources: officialSource ? [officialSource] : [],
      status,
      checkedAt,
      notes: null,
      provenance: { origin: 'registry', legacyId: p.id },
    };
    return out;
  });
}

/* ---------------------------------------------------- legacy: university layer */

function textFact(t: SourcedText): Fact<string> {
  const status = fromLegacyStatus(t.status as DataStatus);
  const s = t.sources[0];
  if (!s) return unknown('No source recorded for this text');
  return known(t.text.en, fromRef(s, t.lastVerified, status, { academicYearOrIntake: t.period ?? null }), status, t.note ? { note: t.note } : {});
}

const asDeadline = (f: Fact<string>): Fact<DeadlineValue> => mapFact(f, (text): DeadlineValue => ({ text }));

function adaptLayerProgramme(code: string, uni: UniversityProfile, p: ProgramProfile): CatalogProgramme {
  const s0 = p.sources[0] ?? uni.tuition.sources[0];
  const mkSrc = (status: FactStatus) => (s0 ? fromRef(s0, p.lastVerified, status) : null);

  const tuitionStatus = fromLegacyStatus(p.tuition.status as DataStatus);
  const money = p.tuition.money;
  const tuition: Fact<Cost> = money
    ? known({ amount: money.amount, max: money.max, currency: money.currency, period: legacyPeriod(money.period), academicYear: p.tuition.period ?? null, appliesTo: null }, p.tuition.sources[0] ? fromRef(p.tuition.sources[0], p.tuition.lastVerified, tuitionStatus, { academicYearOrIntake: p.tuition.period ?? null }) : null, tuitionStatus, { note: p.tuition.text.en })
    : unknown(`No structured amount; the source text says: ${p.tuition.text.en}`, p.tuition.sources[0] ? fromRef(p.tuition.sources[0], p.tuition.lastVerified, tuitionStatus) : null);
  if (money && !tuition.source) {
    tuition.value = null;
    tuition.reason = 'No source recorded for the amount';
    tuition.status = 'not-verified';
  }

  const intake: CatalogIntake = {
    id: `${p.id}:intake:0`,
    label: p.nextIntake.value?.en ?? null,
    applicationDeadline: asDeadline(textFact(p.deadline)),
    scholarshipDeadline: unknown('Not recorded at programme level'),
    documentsDeadline: unknown('Not recorded at programme level'),
  };

  const english = textFact(p.english);
  const requirements: Requirement[] = [
    { id: 'admission', kind: 'academic', label: 'Admission requirements', fact: mapFact(textFact(p.requirements), (text): RequirementValue => ({ kind: 'academic', text })) },
    { id: 'english', kind: 'language-test', label: 'English language requirement', fact: mapFact(english, (text): RequirementValue => ({ kind: 'language-test', test: 'unspecified', overall: null, subscores: null, text })) },
  ];

  const languages: Fact<string[]> = p.englishOnly && p.sources[0]
    ? known(['en'], mkSrc('partly-verified'), 'partly-verified', { note: p.languages.en })
    : unknown(`Languages are stated as text only: ${p.languages.en}`);

  const route: Fact<{ type: ApplicationRouteType; text: string }> = p.applyVia
    ? known({ type: routeType(p.applyVia.en), text: p.applyVia.en }, mkSrc('not-verified'), 'not-verified', { note: 'The university layer records no status for this field.' })
    : unknown('Not recorded at programme level');

  const officialSource = mkSrc(fromLegacyStatus(p.tuition.status as DataStatus));
  const out: CatalogProgramme = {
    id: p.id,
    countryCode: code,
    institutionId: uni.id,
    institutionName: uni.name,
    title: p.title,
    level: p.level,
    levelAsStated: null,
    subjectId: exactSubject(p.title)?.id ?? null,
    subjectNote: exactSubject(p.title) ? 'Exact match to a draft taxonomy subject.' : 'Title is not an exact reviewed taxonomy match.',
    statedAliases: [],
    campus: unknown(`Not recorded at programme level (university city: ${uni.city})`),
    languages,
    duration: p.duration ? durationWith(parseDuration(p.duration.en), mkSrc('partly-verified'), 'partly-verified') : unknown('Duration not recorded'),
    tuition,
    applicationFee: unknown('Application fee is recorded on the university record, not per programme'),
    otherFees: unknown('Not recorded at programme level'),
    intakes: [intake],
    requirements,
    applicationRoute: route,
    scholarships: [],
    officialUrl: p.url,
    officialSource,
    sources: p.sources.map((r) => fromRef(r, p.lastVerified, fromLegacyStatus(p.requirements.status as DataStatus))),
    status: 'not-verified',
    checkedAt: p.lastVerified,
    notes: null,
    provenance: { origin: 'university-layer', legacyId: p.id },
  };
  // Record status = weakest of the four facts the layer itself rates (tuition, deadline, requirements, English). Facts assigned by this adapter do not count.
  out.status = weakest([p.tuition, p.deadline, p.requirements, p.english].map((t) => fromLegacyStatus(t.status as DataStatus)));
  return out;
}

function mapFact<T, U>(f: Fact<T>, fn: (v: T) => U): Fact<U> {
  return { ...f, value: f.value === null ? null : fn(f.value), alternatives: undefined } as Fact<U>;
}

function institutionFromLayer(code: string, u: UniversityProfile, reg: CatalogInstitution | undefined): CatalogInstitution {
  const base = reg ?? {
    id: u.id,
    countryCode: code,
    name: u.name,
    city: u.city,
    officialUrl: u.officialUrl,
    applicationPortalUrl: null,
    ownership: unknown<'public' | 'private'>('Ownership not recorded'),
    applicationRoute: unknown<string>('Not recorded'),
    inRegistry: false,
    inUniversityLayer: true,
    sources: [],
  };
  const ownership: Fact<'public' | 'private'> =
    base.ownership.value !== null
      ? base.ownership
      : known(u.ownership, source({ url: u.officialUrl, organization: u.name, sourceType: 'official-university', checkedAt: u.lastVerified, status: 'not-verified' }), 'not-verified', { note: 'Stated by the university layer without a per-field source.' });
  return {
    ...base,
    city: base.city ?? u.city,
    applicationPortalUrl: base.applicationPortalUrl ?? u.admissionsUrl ?? null,
    ownership,
    applicationRoute: textFact(u.applicationRoute),
    inUniversityLayer: true,
  };
}

/** The nested programmes of every researched country university layer, plus the institutions they belong to. */
export function adaptUniversityLayers(
  layers = UNI_LAYERS,
  registry: CatalogInstitution[] = UNIVERSITIES.map(institutionFromRegistry),
): { institutions: CatalogInstitution[]; programmes: CatalogProgramme[] } {
  const institutions: CatalogInstitution[] = [];
  const programmes: CatalogProgramme[] = [];
  for (const layer of Object.values(layers)) {
    for (const u of layer.universities) {
      institutions.push(institutionFromLayer(layer.code, u, registry.find((r) => r.id === u.id)));
      for (const p of u.programs) programmes.push(adaptLayerProgramme(layer.code, u, p));
    }
  }
  return { institutions, programmes };
}

/* ------------------------------------------------------ research drafts (JSON) */

interface RawIntake {
  intake?: string | null;
  applicationWindow?: string | null;
  documentsDeadline?: string | null;
  scholarshipDeadline?: string | null;
  reason?: string | null;
  note?: string | null;
}
interface RawProgramme {
  id: string;
  universityId: string | null;
  universityName?: string;
  universityIdReason?: string;
  title: string;
  degreeLevel: string;
  canonicalSubject: string;
  aliases?: string[];
  campus: string;
  languageOfInstruction: string | null;
  languageReason?: string;
  duration: string | null;
  durationReason?: string;
  tuition: { amount?: number | string | null; currency?: string | null; period?: string | null; academicYear?: string | null; appliesTo?: string | null; note?: string | null; reason?: string | null };
  semesterFee: string | null;
  applicationFee: { amount?: number; currency?: string; note?: string } | null;
  applicationFeeReason?: string;
  intakes: RawIntake[];
  language: { ieltsOverall: number | null; ieltsSubscores: unknown; status: string; note?: string };
  academicPrerequisites: string | null;
  academicPrerequisitesReason?: string;
  applicationRoute: string | null;
  scholarshipLink: string | null;
  officialSourceUrl: string;
  otherSources?: string[];
  checkedAt: string;
  academicYearOrIntake: string;
  status: FactStatus;
  notes?: string | null;
}
interface RawScholarshipRoute {
  id: string;
  name: string;
  registryId?: string | null;
  provider: string;
  applicationDeadline: string;
  sendingPartnerStep?: string;
  degreeLevels?: string;
  coverage?: string;
  officialSourceUrl: string;
  checkedAt: string;
  status: FactStatus;
  notes?: string;
}

const LEVELS: string[] = DEGREE_LEVELS.map((l) => l.id);
const CONFLICT = /conflict|disagree|do not mix currenc/i;
const NOT_FOUND = /^not (retrieved|confirmed|stated|found)/i;

function researchSourceType(url: string): SourceType {
  return /stipendiumhungaricum|daad\.de/.test(url) ? 'official-scholarship' : 'official-university';
}

function adaptResearchProgramme(code: string, raw: RawProgramme): CatalogProgramme {
  const status = raw.status;
  const mk = (url: string, note?: string, nationality?: string): CatalogSource =>
    source({
      url,
      organization: hostOf(url),
      sourceType: researchSourceType(url),
      checkedAt: raw.checkedAt,
      academicYearOrIntake: raw.academicYearOrIntake,
      scope: { degree: raw.degreeLevel, campus: raw.campus, ...(nationality ? { nationality } : {}) },
      status,
      note: note ?? 'Reported from an official page through a search summary; the page itself was not read.',
    });
  const main = mk(raw.officialSourceUrl);
  const text = <T,>(value: T | null, reason: string, conflictText?: string | null): Fact<T> =>
    conflictText && CONFLICT.test(conflictText) ? conflicting<T>(conflictText, main) : value === null ? unknown<T>(reason, main) : known(value, main, status);

  // tuition
  const t = raw.tuition;
  const period: CostPeriod = /semester/i.test(t.period ?? '') ? 'semester' : /year/i.test(t.period ?? '') ? 'year' : 'unclear';
  let amount: number | undefined;
  let max: number | undefined;
  if (typeof t.amount === 'number') amount = t.amount;
  else if (typeof t.amount === 'string') {
    const m = /^(\d+)\s*-\s*(\d+)$/.exec(t.amount.trim());
    if (m) {
      amount = parseInt(m[1], 10);
      max = parseInt(m[2], 10);
    }
  }
  const tuitionNote = [t.appliesTo && `Applies to: ${t.appliesTo}`, t.note].filter(Boolean).join('. ');
  let tuition: Fact<Cost>;
  if (amount === undefined || !t.currency) tuition = unknown(t.reason ?? 'Tuition amount not retrieved or not stated in the research record', main);
  else {
    const cost: Cost = { amount, ...(max !== undefined ? { max } : {}), currency: t.currency, period, academicYear: t.academicYear ?? null, appliesTo: t.appliesTo ?? null };
    const conflictText = [t.academicYear, t.note].find((x) => x && CONFLICT.test(x));
    tuition = conflictText
      ? { ...conflicting<Cost>(conflictText, mk(raw.officialSourceUrl, undefined, t.appliesTo ?? undefined)), alternatives: [{ value: cost, source: main, note: 'Value read first; another page disagrees.' }] }
      : known(cost, mk(raw.officialSourceUrl, undefined, t.appliesTo ?? undefined), status, tuitionNote ? { note: tuitionNote } : {});
  }

  // application fee
  const af = raw.applicationFee;
  const applicationFee: Fact<Cost> =
    af && typeof af.amount === 'number' && af.currency
      ? known({ amount: af.amount, currency: af.currency, period: 'one-time', academicYear: null, appliesTo: null }, main, status, af.note ? { note: af.note } : {})
      : unknown(raw.applicationFeeReason ?? 'Application fee not retrieved', main);

  // languages
  const iso = raw.languageOfInstruction ? isoLanguage(raw.languageOfInstruction) : null;
  const inferred = !!raw.languageOfInstruction && /inferred/i.test(raw.languageOfInstruction);
  const languages: Fact<string[]> = iso
    ? known(iso, main, inferred ? 'not-verified' : status, { note: raw.languageOfInstruction ?? undefined })
    : unknown(raw.languageReason ?? 'Language of instruction not stated in the research record', main);

  // intakes
  const intakes: CatalogIntake[] = raw.intakes.map((i, n) => {
    const dl = (value: string | null | undefined, fallback: string): Fact<DeadlineValue> => {
      if (value && CONFLICT.test(value)) return conflicting<DeadlineValue>(value, main);
      return value ? known({ text: value }, main, status) : unknown(i.reason ?? fallback, main);
    };
    return {
      id: `${raw.id}:intake:${n}`,
      label: i.intake ?? null,
      applicationDeadline: dl(i.applicationWindow, 'No application deadline found in the research'),
      scholarshipDeadline: dl(i.scholarshipDeadline, 'No scholarship deadline recorded'),
      documentsDeadline: dl(i.documentsDeadline, 'No document deadline recorded'),
    };
  });

  // requirements
  const requirements: Requirement[] = [];
  const lang = raw.language;
  const langFact: Fact<RequirementValue> =
    lang.status === 'conflicting'
      ? conflicting<RequirementValue>(lang.note ?? 'Language requirement sources disagree', main)
      : lang.status === 'published' && lang.ieltsOverall !== null
        ? known({ kind: 'language-test', test: 'IELTS', overall: lang.ieltsOverall, subscores: null, text: lang.note }, main, status, { note: 'IELTS subscores not retrieved.' })
        : unknown(lang.note ? `Not published on the pages read. ${lang.note}` : 'Language requirement not published on the pages read', main);
  requirements.push({ id: 'language', kind: 'language-test', label: 'English language requirement', fact: langFact });
  const pre = raw.academicPrerequisites;
  requirements.push({
    id: 'academic',
    kind: 'academic',
    label: 'Academic prerequisites',
    fact: !pre || NOT_FOUND.test(pre) ? unknown(pre ?? raw.academicPrerequisitesReason ?? 'Prerequisites not retrieved', main) : known<RequirementValue>({ kind: 'academic', text: pre }, main, status, { note: 'Bangladesh HSC specifics are not confirmed per programme.' }),
  });

  const route = raw.applicationRoute;
  const subject = subjectById(raw.canonicalSubject);
  const sources = [main, ...(raw.otherSources ?? []).map((u) => mk(u))];
  return {
    id: raw.id,
    countryCode: code,
    institutionId: raw.universityId,
    institutionName: raw.universityName ?? raw.universityId ?? 'unknown',
    title: raw.title,
    level: LEVELS.includes(raw.degreeLevel) ? (raw.degreeLevel as DegreeLevel) : 'other',
    levelAsStated: LEVELS.includes(raw.degreeLevel) ? null : raw.degreeLevel,
    subjectId: subject ? subject.id : null,
    subjectNote: subject ? 'Subject id from the draft taxonomy (not reviewed).' : `Subject "${raw.canonicalSubject}" is not in the draft taxonomy.`,
    statedAliases: raw.aliases ?? [],
    campus: known(raw.campus, main, status),
    languages,
    duration: raw.duration ? durationWith(parseDuration(raw.duration), main, status) : unknown(raw.durationReason ?? 'Duration not stated in the research record', main),
    tuition,
    applicationFee,
    otherFees: text(raw.semesterFee, 'Semester contribution not retrieved', raw.semesterFee),
    intakes,
    requirements,
    applicationRoute: route ? known({ type: routeType(route), text: route }, main, status) : unknown('Application route not retrieved', main),
    scholarships: raw.scholarshipLink ? [{ scholarshipId: null, url: raw.scholarshipLink, label: 'Scholarship or waiver information (official page)', status, source: mk(raw.scholarshipLink) }] : [],
    officialUrl: raw.officialSourceUrl,
    officialSource: main,
    sources,
    status,
    checkedAt: raw.checkedAt,
    notes: raw.notes ?? null,
    provenance: { origin: 'research-draft', legacyId: raw.id },
  };
}

function adaptResearchRoute(code: string, raw: RawScholarshipRoute): CatalogScholarshipRoute {
  const src = source({ url: raw.officialSourceUrl, organization: hostOf(raw.officialSourceUrl), sourceType: 'official-scholarship', checkedAt: raw.checkedAt, status: raw.status, note: raw.notes });
  return {
    id: raw.id,
    name: raw.name,
    provider: raw.provider,
    registryId: raw.registryId ?? null,
    countryCode: code,
    applicationDeadline: known({ text: raw.applicationDeadline }, src, raw.status),
    sendingPartnerStep: raw.sendingPartnerStep ? known(raw.sendingPartnerStep, src, 'not-verified', { note: 'Reported by an aggregator; not confirmed on an official page.' }) : unknown('Not retrieved', src),
    coverage: unknown(raw.coverage ?? 'Coverage not confirmed from an official call document', src),
    officialSource: src,
    status: raw.status,
    provenance: { origin: 'research-draft', legacyId: raw.id },
  };
}

export function adaptResearch(): { programmes: CatalogProgramme[]; scholarshipRoutes: CatalogScholarshipRoute[] } {
  const files = [
    { code: 'DE', data: programmesDe as unknown as { programmes: RawProgramme[]; scholarshipRoutes?: RawScholarshipRoute[] } },
    { code: 'HU', data: programmesHu as unknown as { programmes: RawProgramme[]; scholarshipRoutes?: RawScholarshipRoute[] } },
  ];
  return {
    programmes: files.flatMap((f) => f.data.programmes.map((p) => adaptResearchProgramme(f.code, p))),
    scholarshipRoutes: files.flatMap((f) => (f.data.scholarshipRoutes ?? []).map((r) => adaptResearchRoute(f.code, r))),
  };
}

export { institutionFromRegistry };
