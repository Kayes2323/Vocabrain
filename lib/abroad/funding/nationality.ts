import type { Scholarship } from '@/lib/models';
import type { BangladeshVerdict, NationalityBasis, NationalityRecord } from './types';

const n = (basis: NationalityBasis, note: string): NationalityRecord => ({ basis, verdict: verdictOf(basis), note });

/** named / region-group / open-wording include Bangladesh; excluded does not; the rest are not verified. */
export function verdictOf(basis: NationalityBasis): BangladeshVerdict {
  if (basis === 'named' || basis === 'region-group' || basis === 'open-wording') return 'verified-eligible';
  if (basis === 'excluded') return 'verified-not-eligible';
  return 'not-verified';
}

/**
 * Whether each record's own eligibility text includes Bangladeshi citizens,
 * read from that text (the registry's reviewed wording). The registry's own
 * status for the eligibility text still caps how far this can be trusted:
 * see `nationalityFit` in assess.ts. Add an entry when you add a record.
 */
export const NATIONALITY_BY_ID: Record<string, NationalityRecord> = {
  'kr-gks-u-2027': n('not-stated', 'The record states a non-Korean-citizenship rule but not whether Bangladesh is in the Embassy track.'),
  'kr-gks-g': n('not-stated', 'The record states a non-Korean-citizenship rule but not whether Bangladesh is in the Embassy track.'),
  'de-daad-epos': n('list-not-checked', 'Depends on DAAD’s list of eligible countries, which is not checked here.'),
  'de-deutschlandstipendium': n('open-wording', 'Open to international students; Bangladesh is not named.'),
  'jp-mext-undergraduate': n('named', 'For Bangladeshi nationals applying through Embassy recommendation.'),
  'jp-mext-research': n('named', 'For Bangladeshi nationals applying through Embassy recommendation.'),
  'jp-jasso-honors': n('open-wording', 'For privately financed international students already in Japan; Bangladesh is not named.'),
  'it-maeci': n('not-stated', 'The record does not say whether Bangladesh is on the eligible list.'),
  'it-dsu-regional': n('not-stated', 'Rules are set per region; nationality is not the test, income and merit are.'),
  'tr-turkiye-burslari': n('named', 'Open to citizens of all countries including Bangladesh.'),
  'gb-chevening': n('named', 'Bangladesh is on Chevening’s country list.'),
  'gb-commonwealth-masters': n('named', 'Bangladesh is listed as an eligible Commonwealth country.'),
  'gb-great-bangladesh': n('named', 'For Bangladeshi passport holders.'),
  'gb-commonwealth-phd': n('list-not-checked', 'Whether Bangladesh is on the current eligible list is not verified.'),
  'au-australia-awards': n('named', 'For Bangladeshi citizens.'),
  'au-rtp': n('open-wording', 'Open to domestic and international research students; Bangladesh is not named.'),
  'us-fulbright-bd': n('named', 'For Bangladeshi citizens living in Bangladesh.'),
  'cn-csc-type-a': n('named', 'For Bangladeshi applicants through the Embassy; the agency number is to be confirmed.'),
  'cn-csc-type-b-zju': n('open-wording', 'Open to international students applying to the university; Bangladesh is not named.'),
  'ca-cgrs-d': n('open-wording', 'International applicants already registered in a doctoral programme; Bangladesh is not named.'),
  'se-si-sisgp': n('named', 'Bangladesh is one of the 34 eligible countries.'),
  'se-si-women-stem': n('named', 'Bangladesh is one of the 10 eligible countries (women only).'),
  'ie-goi-ies': n('open-wording', 'The official page does not name or exclude Bangladesh.'),
  'nl-scholarship': n('open-wording', 'The official page does not name or exclude Bangladesh.'),
  'ch-sgs': n('named', 'Bangladesh is named; the Research Fellowship and PhD types are available, the Art type is not.'),
  'hu-stipendium-hungaricum': n('named', 'Bangladesh is named; the application also needs a nomination from the Bangladesh sending partner.'),
  'at-ernst-mach-grant-worldwide': n('open-wording', 'Open to all countries except Austria; Bangladesh is not named.'),
  'at-ernst-mach-grant-fh': n('open-wording', 'Open to students from non-European universities; Bangladesh is not named.'),
  'dk-government-scholarship': n('open-wording', 'Open to non-EU/EEA applicants; Bangladesh is not named.'),
  'es-aecid-latam-africa-asia': n('excluded', 'Bangladesh is not on the 2026/2027 country lists.'),
  'my-mis': n('region-group', 'Bangladesh is inside the written Asia region group, not named individually.'),
  'pl-banach': n('excluded', 'Bangladesh was not on the 2026 call’s country list; lists change, so check the next call.'),
};

export const nationalityOf = (s: Pick<Scholarship, 'id'>): NationalityRecord =>
  NATIONALITY_BY_ID[s.id] ?? { basis: 'not-stated', verdict: 'not-verified', note: 'Nationality rule not classified yet.' };
