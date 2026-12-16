import type { Scholarship, SourceRef, SourcedValue, University } from '@/lib/models';
import { HU_BME, HU_DEBRECEN, HU_ELTE, HU_READ, HU_SEMMELWEIS, HU_SH_APPLY, HU_SH_CALL_BA_MA_OTM, HU_SH_NEWS_OPEN_SOON, HU_SH_PARTNERS, HU_SH_PARTNERS_BD } from './hu-sources';

/**
 * Hungary: university examples, built the same way as ch-registry.ts /
 * nl-registry.ts / ie-registry.ts. Universities are examples (alphabetical,
 * never ordered by quality). Hungary's flagship scholarship, Stipendium
 * Hungaricum, is genuinely open to Bangladeshi applicants: its own official
 * Sending Partner list and the 2027/2028 Call for Applications both name the
 * "People's Republic of Bangladesh" as an eligible Sending Partner, and the
 * Partners page names Bangladesh's own Sending Partner authority. Unlike a
 * scholarship that simply accepts applications from anywhere, Stipendium
 * Hungaricum requires the applicant to also be nominated by that Sending
 * Partner — an application the Sending Partner does not forward is not
 * considered at all, which the guide's own scholarship answer explains.
 */
const META = { createdAt: HU_READ, updatedAt: HU_READ };
const fact = (value: string, source: SourceRef, opts: { status?: SourcedValue<string>['status']; notes?: string } = {}): SourcedValue<string> => ({
  value,
  source,
  lastVerified: HU_READ,
  reviewedAt: HU_READ,
  reviewAt: '2027-06-14',
  status: opts.status ?? 'verified',
  confidence: source.sourceType === 'official-government' || source.sourceType === 'official-scholarship' ? 'high' : 'medium',
  ...(opts.notes ? { notes: opts.notes } : {}),
});

const mkUni = (id: string, name: string, city: string, source: SourceRef): University => ({
  id,
  name,
  countryCode: 'HU',
  city,
  officialUrl: source.url!,
  officialSource: source,
  ...META,
});

export const HU_UNIVERSITIES: University[] = [
  mkUni('hu-bme', 'Budapest University of Technology and Economics (BME)', 'Budapest', HU_BME),
  mkUni('hu-debrecen', 'University of Debrecen', 'Debrecen', HU_DEBRECEN),
  mkUni('hu-elte', 'Eötvös Loránd University (ELTE)', 'Budapest', HU_ELTE),
  mkUni('hu-semmelweis', 'Semmelweis University', 'Budapest', HU_SEMMELWEIS),
];

export const HU_SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'hu-stipendium-hungaricum',
    name: 'Stipendium Hungaricum Scholarship Programme',
    provider: 'government',
    countryCode: 'HU',
    degreeLevels: ['bachelors', 'masters', 'phd'],
    coverage: fact(
      'Tuition-free education (full exemption from tuition fees); a monthly stipend of HUF 43,700 (about EUR 120 at the 9 October 2026 exchange rate used in the 2027/2028 call) towards living expenses for 12 months a year until the completion of studies, for non-degree, bachelor’s, master’s and one-tier master’s levels; a free dormitory place where institutional capacity allows, or otherwise a contribution of HUF 40,000/month (about EUR 110) towards accommodation costs (this contribution may not cover the full rent in bigger cities, especially Budapest); and medical insurance under Hungary’s own social-security health-care legislation plus supplementary medical insurance of up to HUF 65,000/year (about EUR 178). These provisions are stated as only a contribution towards living expenses, not full coverage, so applicants need their own extra funds.',
      HU_SH_CALL_BA_MA_OTM,
    ),
    eligibility: fact(
      'The 2027/2028 Call for Applications (for bachelor’s, master’s, one-tier master’s, non-degree and postgraduate specialist-training levels; doctoral level is a separate call, and the Bangladesh partner page lists full-degree doctoral studies in any field) lists the "People’s Republic of Bangladesh" directly among its eligible Sending Partners, and the programme’s own Partners page names "Secondary and Higher Education Division, Ministry of Education" as Bangladesh’s Sending Partner authority. Applications are only considered if the applicant is nominated by that authority — an application submitted to Tempus Public Foundation without a nomination from the Sending Partner is not considered at all, so a Bangladeshi applicant must apply to both Tempus Public Foundation and to the Secondary and Higher Education Division of Bangladesh’s Ministry of Education, by each one’s own deadline.',
      HU_SH_PARTNERS_BD,
    ),
    applicationMethod: fact(
      'Applicants submit their documents online to Tempus Public Foundation by 15 January 2027, 2 p.m. CET (for the bachelor’s/master’s/one-tier master’s/non-degree 2027/2028 call; Tempus news of 11 December 2026 said the application period would open soon, so opening was still awaited on 14 December 2026), and must separately submit an application to Bangladesh’s Sending Partner (the Secondary and Higher Education Division, Ministry of Education) by that authority’s own deadline — applicants are strongly advised to contact that authority directly to confirm its exact procedure, since Sending Partners set their own requirements and deadlines. The Sending Partner reviews and pre-selects applications and forwards a nomination list (with a reserve list) to Tempus Public Foundation by 28 February 2027; only nominated applicants are then forwarded to Hungarian host institutions for the academic admission decision.',
      HU_SH_NEWS_OPEN_SOON,
    ),
    deadline: fact(
      'For the 2027/2028 academic year (bachelor’s, master’s, one-tier master’s, non-degree and postgraduate specialist-training levels): applicant submission to Tempus Public Foundation by 15 January 2027, 2 p.m. CET; Sending Partner nomination by 28 February 2027; institutional evaluation March–May 2027; results from end of June 2027; visa process July–August 2027, arrival by 30 September 2027 (indicative timeline in the call). No Bangladesh quota for 2027/2028 is stated in the call and no SHED 2027/2028 circular was found on 14 December 2026 (last official scale: SHED memo 26 February 2026, 2026/27 quota 140, 210 nominees = 150%); partner page says Sending Partner deadline equals Tempus, call says partners may differ — safe order: email SHED ds_stp@moedu.gov.bd now, prepare in parallel, submit Tempus at least 3 days before 15 January 2027 and SHED by the earlier deadline, treating 15 January as the SHED deadline if none is given. Doctoral 2027/2028 call PDF not found 14 December 2026; plan on 15 January 2027 until confirmed in that call.',
      HU_SH_CALL_BA_MA_OTM,
    ),
    officialUrl: HU_SH_APPLY.url!,
    ...META,
  },
];
