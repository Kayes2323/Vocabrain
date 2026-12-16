import type { DocumentKind, DocumentRequirement, SourceRef, VisaCategory, WorkRule } from '@/lib/models';
import { KR_EASYLAW_INSURANCE, KR_EASYLAW_VISA, KR_EASYLAW_WORK, KR_EMBASSY_BD_VISA, KR_CAPITAL_AREA_LAW, KR_EMBASSY_SE_IEQAS, KR_KIS_NAVIGATOR, KR_MOJ_FINANCE_2023, KR_MOJ_IEQAS_2026, KR_NIIED_GUIDEBOOK, KR_SIK_RESIDENCE_WORK, KR_SIK_VISA, KR_SIK_WORK, krFact } from './kr-sources';

// C2.7 · Only the older NIIED guidebook (quoting the Korea Immigration Service) states these → re-check.
const GUIDEBOOK_ONLY = { status: 'needs-review' as const, notes: 'From the older Study in Korea guidebook (undated; rules cited to Nov 2023), quoting the Korea Immigration Service. Confirm with the Embassy / Visa Application Center.' };

/** A D-2 visa document: the official wording, submitted with the visa application. */
function doc(kind: DocumentKind, requirement: string, source: SourceRef): DocumentRequirement {
  return {
    kind,
    purpose: 'visa',
    requirement: krFact(requirement, source, 'medium'),
    submittedTo: { en: 'Korean embassy or consulate (visa application)', bn: 'Korean embassy বা consulate (visa application)' },
    appliesTo: { visaCategoryIds: ['kr-d2'] },
  };
}

/**
 * South Korea D-2 (Student), Phase C1.2: only what an official source states,
 * each fact with its source and dates. A part with no fact shows
 * "Not verified yet"; nothing here is inferred or converted.
 */
export const KR_D2: VisaCategory = {
  id: 'kr-d2',
  code: 'D-2',
  name: { en: 'D-2 visa', bn: 'D-2 visa' },
  // Official name as the Korea Immigration Service writes it.
  officialName: krFact('D-2 (Student)', KR_KIS_NAVIGATOR, 'high', { notes: 'Visa Navigator Ver 2023.05. Study in Korea words it slightly differently.' }),
  pathwayIds: ['degree'],
  links: [KR_SIK_VISA, KR_KIS_NAVIGATOR],
  parts: {
    // 01 · What D-2 is
    type: {
      facts: [
        { label: { en: 'Who it is for', bn: 'কার জন্য' }, fact: krFact('International students enrolling in degree programs.', KR_SIK_VISA, 'medium') },
        {
          label: { en: 'Official scope', bn: 'Official scope' },
          fact: krFact(
            "International students pursuing associate, bachelor's, master's or doctoral degrees, or enrolled in a research course; also exchange, work-learning and visiting students.",
            KR_KIS_NAVIGATOR,
            'high',
            { notes: 'Visa Navigator Ver 2023.05.' },
          ),
        },
      ],
      explanation: {
        en: 'D-2 is the student visa for a full degree at a Korean university. Your degree decides the D-2 type (for example D-2-3 for a master’s).',
        bn: 'D-2 হলো Korea-র university-তে পুরো degree পড়ার student visa। আপনার degree অনুযায়ী D-2-এর ধরন ঠিক হয় (যেমন master’s হলে D-2-3)।',
      },
      blocks: [
        {
          id: 'kr-d2-subtypes',
          title: { en: 'D-2 types for degree study', bn: 'Degree-র জন্য D-2-র ধরন' },
          facts: [
            {
              label: { en: "Bachelor's", bn: "Bachelor's" },
              fact: krFact("D-2-2 Bachelor's", KR_SIK_VISA, 'medium', { applicableDegree: 'bachelors', notes: 'Also listed by Easylaw (Ministry of Government Legislation).' }),
              appliesTo: { degreeLevels: ['bachelors'] },
            },
            {
              label: { en: "Master's", bn: "Master's" },
              fact: krFact("D-2-3 Master's", KR_SIK_VISA, 'medium', { applicableDegree: 'masters', notes: 'Also listed by Easylaw (Ministry of Government Legislation).' }),
              appliesTo: { degreeLevels: ['masters'] },
            },
            {
              label: { en: 'PhD', bn: 'PhD' },
              fact: krFact('D-2-4 Doctoral', KR_SIK_VISA, 'medium', { applicableDegree: 'phd', notes: 'Also listed by Easylaw (Ministry of Government Legislation).' }),
              appliesTo: { degreeLevels: ['phd'] },
            },
            {
              label: { en: 'Other D-2 types', bn: 'D-2-র অন্য ধরন' },
              fact: krFact('D-2-1 Associate degree, D-2-5 Research, D-2-6 Exchange student, D-2-7 Work-learning linked study, D-2-8 Visiting student', KR_EASYLAW_VISA, 'medium'),
            },
          ],
        },
      ],
    },
    // 02 · Who can apply
    eligibility: {
      facts: [
        {
          label: { en: 'Who qualifies (law)', bn: 'কে পারবে (আইন অনুযায়ী)' },
          fact: krFact(
            'A person who wants to receive regular education at a junior college or higher educational institution or an academic research institution, or to do specific research.',
            KR_EASYLAW_VISA,
            'medium',
            { notes: 'Immigration Act Enforcement Decree, Annex 1-2. Easylaw information as of 2026-08-15.' },
          ),
        },
      ],
      explanation: {
        en: 'In short: get admitted to a degree program first, then apply. The review checks your passport, your purpose and that you will go home when your stay ends.',
        bn: 'সহজ কথায়: আগে degree program-এ admission নিন, তারপর apply করুন। Review-তে আপনার passport, আসার উদ্দেশ্য আর মেয়াদ শেষে দেশে ফেরার বিষয়টা দেখা হয়।',
      },
    },
    // 03 · Documents (general Korea requirement; Bangladesh-specific ones are kept apart, not verified yet)
    documents: {
      facts: [
        {
          label: { en: 'Education certificates', bn: 'শিক্ষাগত সনদ' },
          fact: krFact(
            "Proof of your highest education, in principle as the original, confirmed by apostille or by a Korean consul: a high school certificate for a bachelor's, a bachelor's certificate for a master's, a master's certificate for a PhD. Foreign-language documents must be translated and authenticated (or apostilled).",
            KR_NIIED_GUIDEBOOK,
            'medium',
            GUIDEBOOK_ONLY,
          ),
        },
        {
          label: { en: 'Required by law', bn: 'আইনে যা লাগে' },
          fact: krFact(
            'Passport and a copy of it; a standard admission letter issued by the university president or dean that includes the review of your academic ability and financial ability; and a tuberculosis certificate from a hospital designated by the Korean mission, only where the Minister of Justice requires it (e.g. nationals of high-risk tuberculosis countries staying more than 90 days).',
            KR_EASYLAW_VISA,
            'medium',
            { notes: 'Enforcement Rule of the Immigration Act, Article 76 and Annex 5. Easylaw information as of 2026-08-15.' },
          ),
        },
      ],
      explanation: {
        en: 'These are the documents Korea asks for in general. The Korean mission can ask for more depending on your program and your country, so check the Bangladesh-specific list before you apply.',
        bn: 'এগুলো Korea-র সাধারণ document list। Program আর দেশ অনুযায়ী Korean mission আরও কিছু চাইতে পারে, তাই apply-এর আগে Bangladesh-এর আলাদা list দেখে নিন।',
      },
      blocks: [
        {
          id: 'kr-d2-documents-list',
          title: { en: 'D-2 document list (Study in Korea)', bn: 'D-2 document list (Study in Korea)' },
          facts: [
            ['Passport', 'পাসপোর্ট', 'Copy of passport'],
            ['Photo', 'ছবি', 'One photo (passport-size, taken within the last 6 months)'],
            ["University's registration", 'University-র registration', 'Copy of the business registration certificate (or certificate of registration number) of the educational institution'],
            ['Admission letter', 'Admission letter', 'Standard admission letter (issued by the university president or dean)'],
            ['Tuberculosis test', 'Tuberculosis test', 'Tuberculosis test result (if applicable)'],
            ['Family relationship', 'পারিবারিক সম্পর্ক', "Documents proving family relationship (only if parents' bank statements are submitted)"],
            ['Education', 'শিক্ষাগত যোগ্যতা', 'Proof of highest education level'],
            ['Finances', 'আর্থিক সামর্থ্য', 'Proof of financial ability'],
          ].map(([en, bn, value]) => ({ label: { en, bn }, fact: krFact(value, KR_SIK_VISA, 'medium') })),
        },
      ],
    },
    // 04 · Money to show: Ministry of Justice standard since 2023-07-03 (re-verified 2026-12-14).
    finances: {
      facts: [
        {
          label: { en: 'What is required', bn: 'যা লাগে' },
          fact: krFact('Proof of financial ability.', KR_SIK_VISA, 'medium'),
        },
        {
          label: { en: 'Who checks it', bn: 'কে যাচাই করে' },
          fact: krFact(
            "For regular degree courses, the standard admission letter issued by the university president or dean includes the review of the student's financial ability.",
            KR_EASYLAW_VISA,
            'medium',
            { notes: 'Enforcement Rule of the Immigration Act, Annex 5. Easylaw information as of 2026-08-15.' },
          ),
        },
        {
          label: { en: "Parents' bank statements", bn: 'বাবা-মায়ের bank statement' },
          fact: krFact("If your parents' bank statements are submitted, documents proving the family relationship are also needed.", KR_SIK_VISA, 'medium'),
        },
        {
          label: { en: 'How much it must cover', bn: 'কতটা cover করতে হবে' },
          fact: krFact('An amount equal to tuition and living expenses for one year.', KR_NIIED_GUIDEBOOK, 'medium', GUIDEBOOK_ONLY),
        },
        {
          label: { en: 'Official amount (degree, D-2)', bn: 'Official অঙ্ক (degree, D-2)' },
          fact: krFact(
            'KRW 20,000,000 for a university in the capital area (수도권: Seoul, Incheon and Gyeonggi-do, by law); KRW 16,000,000 for a university anywhere else (the provinces). Judge by the address of the campus where you will study. Ministry of Justice standard since 3 July 2023, changed from US dollars to won. Your university may state its own exact figure in its admission guide.',
            KR_MOJ_FINANCE_2023,
            'medium',
            { notes: 'Ministry of Justice press release 2023-06-23 via Seoul Foreign Portal; capital-area definition: Enforcement Decree of the Seoul Metropolitan Area Readjustment Planning Act, Art. 2 (law.go.kr); both re-read 2026-12-14. A university admission guide example (Dong-A, Busan) asking KRW 16,000,000 matches the provincial figure.' },
          ),
        },
        {
          label: { en: 'Certified (IEQAS) university — Bangladesh', bn: 'Certified (IEQAS) university — Bangladesh' },
          fact: krFact(
            'IEQAS (교육국제화역량 인증제) is the joint Ministry of Justice / Ministry of Education yearly accreditation of universities for how they recruit, support and manage international students; accredited universities get relaxed visa screening. Check yours in the IEQAS list on Study in Korea (degree and language programs separately, right campus), then confirm current status with the university in writing, as accreditation can be withdrawn after annual monitoring. At an accredited university, education and financial proof may not be required in general; but Bangladesh is on the Ministry of Justice designated-country list and the Dhaka Embassy asks Bangladeshi students for bank and tax papers, so prepare the full proof unless your university and the Visa Application Center confirm otherwise in writing.',
            KR_MOJ_IEQAS_2026,
            'high',
            { status: 'partly-verified', notes: 'Accreditation list and relaxed-screening rule: Ministry of Justice / Ministry of Education 2026 IEQAS results. Designated-country list incl. Bangladesh, as shown on a participating university page: Sungkyunkwan University (modified 2026-12-01). General IEQAS exemption wording: Embassy of Korea in Sweden. Dhaka-specific waiver not verified.' },
          ),
        },
      ],
      explanation: {
        en: 'This is the official proof the visa asks for, not a fee and not your full study budget. What you do now: check whether your campus is in the capital area (Seoul, Incheon or Gyeonggi-do: KRW 20,000,000) or elsewhere (KRW 16,000,000), then follow the exact figure in its admission guide.',
        bn: 'এটা visa-র জন্য দরকারি official প্রমাণ, কোনো fee নয়, আপনার পুরো পড়াশোনার budget-ও নয়। আপনি এখন কী করবেন: আপনার campus রাজধানী এলাকায় (Seoul, Incheon বা Gyeonggi-do: KRW 20,000,000) নাকি অন্য কোথাও (KRW 16,000,000) তা দেখুন, তারপর admission guide-এর সঠিক অঙ্কটা মানুন।',
      },
      blocks: [
        {
          id: 'kr-d2-funds-amount',
          title: { en: 'Official amount', bn: 'Official amount' },
          guidance: {
            en: 'Degree (D-2): KRW 20,000,000 in the capital area (Seoul, Incheon, Gyeonggi-do) or KRW 16,000,000 anywhere else, Ministry of Justice standard since 3 July 2023. We never convert it; your university admission guide may state its own exact figure.',
            bn: 'Degree (D-2): রাজধানী এলাকায় (Seoul, Incheon, Gyeonggi-do) KRW 20,000,000, অন্য সব জায়গায় KRW 16,000,000, ৩ July ২০২৩ থেকে Ministry of Justice-এর মান। আমরা convert করি না; আপনার university-র admission guide-এ নিজের সঠিক অঙ্ক থাকতে পারে।',
          },
          links: [KR_MOJ_FINANCE_2023, KR_CAPITAL_AREA_LAW, KR_MOJ_IEQAS_2026, KR_SIK_VISA, KR_EMBASSY_BD_VISA, KR_EMBASSY_SE_IEQAS],
        },
      ],
    },
    // 13 · Health insurance
    insurance: {
      facts: [
        {
          label: { en: 'National Health Insurance', bn: 'National Health Insurance' },
          fact: krFact(
            'D-2 students become members of the National Health Insurance from the date of alien registration (on first entry), or from the date of re-entry if they re-enter after registering.',
            KR_EASYLAW_INSURANCE,
            'medium',
            { notes: 'National Health Insurance Act, Article 109. Some exceptions apply (see the source). Easylaw information as of 2026-08-15.' },
          ),
        },
        {
          label: { en: 'Premium', bn: 'Premium' },
          fact: krFact('Students on D-2 or D-4 pay 50% of the monthly premium (from March 2023 onward).', KR_EASYLAW_INSURANCE, 'medium', {
            notes: 'Standards for health insurance of long-term residents, Article 6. Easylaw information as of 2026-08-15.',
          }),
        },
      ],
    },
    // 16 · Length of stay & extension
    stay: {
      facts: [
        {
          label: { en: 'Stay per grant', bn: 'প্রতিবার কত দিন' },
          fact: krFact('Up to 2 years per grant of stay (extendable).', KR_KIS_NAVIGATOR, 'high', {
            notes: 'Visa Navigator Ver 2023.05 ("2 years (Extendable)"); Easylaw gives the same 2-year upper limit (Immigration Act Enforcement Rule, Article 18-3, Annex 1).',
          }),
        },
      ],
      blocks: [
        {
          id: 'kr-d2-stay-limits',
          title: { en: 'Total stay limit by degree (Study in Korea)', bn: 'Degree অনুযায়ী মোট থাকার সীমা (Study in Korea)' },
          facts: [
            {
              label: { en: "Bachelor's", bn: "Bachelor's" },
              fact: krFact('Up to 6 years after admission (up to 7 years for 5-year programs).', KR_SIK_VISA, 'medium', { status: 'partly-verified', applicableDegree: 'bachelors', notes: 'One official source only; not yet confirmed by the Korea Immigration Service.' }),
              appliesTo: { degreeLevels: ['bachelors'] },
            },
            {
              label: { en: "Master's", bn: "Master's" },
              fact: krFact('Up to 5 years after admission (up to 6 years for 3-year programs).', KR_SIK_VISA, 'medium', { status: 'partly-verified', applicableDegree: 'masters', notes: 'One official source only; not yet confirmed by the Korea Immigration Service.' }),
              appliesTo: { degreeLevels: ['masters'] },
            },
            {
              label: { en: 'PhD', bn: 'PhD' },
              fact: krFact('Up to 8 years after admission (the source also says "up to 7 years for 5-year programs").', KR_SIK_VISA, 'medium', {
                status: 'needs-review',
                applicableDegree: 'phd',
                notes: 'The source text looks inconsistent (a longer program gets a shorter limit); re-check with the Korea Immigration Service before relying on it.',
              }),
              appliesTo: { degreeLevels: ['phd'] },
            },
          ],
        },
      ],
    },
    // 14 · Work: the general conditions here; hours come from the conditional rules below.
    work: {
      facts: [
        {
          label: { en: 'Which D-2 students', bn: 'কোন D-2 student' },
          fact: krFact(
            'D-2-1 to D-2-4, D-2-6 and D-2-7 students can be permitted right away. Students given an exceptional stay after their course period ended (for example, missing credits) are excluded.',
            KR_EASYLAW_WORK,
            'medium',
          ),
        },
        {
          label: { en: 'Graduate students below TOPIK 4', bn: 'TOPIK 4-এর নিচে graduate student' },
          fact: krFact(
            'Up to 15 hours a week in total (weekdays and weekends together; no unlimited weekends). The certified-university bonus (35 weekday hours, weekends unlimited) applies only when the Korean proficiency standard (TOPIK 4 or equivalent) is met.',
            KR_SIK_RESIDENCE_WORK,
            'medium',
            { applicableDegree: 'masters, phd', notes: 'Study in Korea part-time table re-read 2026-12-14; Easylaw table (2023-07 rules) agrees on 15 / 30 / 35.' },
          ),
          appliesTo: { degreeLevels: ['masters', 'phd'] },
        },
      ],
      links: [KR_EASYLAW_WORK, KR_SIK_WORK, KR_SIK_RESIDENCE_WORK],
      explanation: {
        en: 'Your weekly hours depend on your degree, your year and your Korean level. Answer the questions below to see the rule that fits you; you still need the permission before you start.',
        bn: 'সপ্তাহে কত ঘণ্টা কাজ করা যাবে, তা আপনার degree, বর্ষ আর Korean level-এর উপর নির্ভর করে। নিচের প্রশ্নগুলোর উত্তর দিন; কাজ শুরুর আগে permission লাগবেই।',
      },
    },
  },
  // One entry per document kind: the roadmap, the documents page and the visa page all read these.
  documents: [
    // Passport, photo, admission letter and proof of funds are shared with D-4 (country level, kr-shared.ts).
    doc('certificate', 'Proof of highest education level', KR_SIK_VISA),
  ],
};

// ---------------------------------------------------------------- D-2 part-time hours (conditional)
// Weekly hours by degree, year and Korean level (Ministry of Justice table, in force since July 2023), as
// published by Easylaw and Study in Korea. The profile's TOPIK answer feeds "korean"; the rule text
// names the equivalent Social Integration Program / King Sejong Institute levels the profile doesn't hold.
const TOPIK = (from: number) => [3, 4, 5, 6].filter((n) => n >= from).map((n) => `topik-${n}`);
const BELOW = (level: number) => ['none', 'beginner', ...[1, 2, 3].filter((n) => n < level).map((n) => `topik-${n}`)];
const hours = (value: string, opts: Parameters<typeof krFact>[3] = {}) =>
  krFact(value, KR_EASYLAW_WORK, 'medium', { notes: 'Study in Korea (NIIED) shows the same table.', ...opts });
const MET_UG = 'Weekdays: up to 25 hours a week. Weekends and vacations: no hour limit, so no single weekly total. At a certified university or with excellent grades or Korean, the weekday cap is 30 hours instead; weekends and vacations stay unlimited.';

export const KR_D2_WORK_RULES: WorkRule[] = [
  {
    id: 'kr-d2-ug12-met',
    conditions: { pathway: ['degree'], degreeLevel: ['bachelors'], yearOfStudy: ['1-2'], korean: TOPIK(3) },
    outcome: hours(MET_UG),
  },
  {
    id: 'kr-d2-ug12-below',
    conditions: { pathway: ['degree'], degreeLevel: ['bachelors'], yearOfStudy: ['1-2'], korean: BELOW(3) },
    outcome: hours('Up to 10 hours a week in total, weekdays and weekends together, with no unlimited weekends (without TOPIK 3 or the equivalent Social Integration Program level 3 / King Sejong Institute Intermediate 1).'),
  },
  {
    id: 'kr-d2-ug34-met',
    conditions: { pathway: ['degree'], degreeLevel: ['bachelors'], yearOfStudy: ['3-4'], korean: TOPIK(4) },
    outcome: hours(MET_UG),
  },
  {
    id: 'kr-d2-ug34-below',
    conditions: { pathway: ['degree'], degreeLevel: ['bachelors'], yearOfStudy: ['3-4'], korean: BELOW(4) },
    outcome: hours('Up to 10 hours a week in total, weekdays and weekends together, with no unlimited weekends (without TOPIK 4 or the equivalent Social Integration Program level 4 / King Sejong Institute Intermediate 2).'),
  },
  {
    id: 'kr-d2-grad-met',
    conditions: { pathway: ['degree'], degreeLevel: ['masters', 'phd'], korean: TOPIK(4) },
    outcome: hours('Weekdays: up to 30 hours a week. Weekends and vacations: no hour limit, so no single weekly total. At a certified university or with excellent grades or Korean, the weekday cap is 35 hours instead; weekends and vacations stay unlimited.'),
  },
  {
    id: 'kr-d2-grad-below',
    conditions: { pathway: ['degree'], degreeLevel: ['masters', 'phd'], korean: BELOW(4) },
    // C1.3 re-read of both tables (HTML cell spans): 15 hours covers weekdays AND weekends/vacations in both.
    outcome: hours('Up to 15 hours a week, on weekdays and on weekends and vacations alike (without TOPIK 4 or the equivalent Social Integration Program level 4 / King Sejong Institute Intermediate 2).', {
      notes: 'Easylaw (15 hours across all columns) and Study in Korea (15 hours across weekdays and weekends/vacations) agree on this base row. The certified-university bonus row (35 hours) was not independently cross-checked between the two tables in this pass.',
    }),
  },
];
