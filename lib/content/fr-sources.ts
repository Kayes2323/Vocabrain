import type { SourceRef } from '@/lib/models';

/**
 * Official sources for the France guide, each read on FR_READ. Built the same
 * way as si-sources.ts/cz-sources.ts: every fact traces back to one of these.
 * Confidence (internal): high = French government sources — service-public.fr /
 * the Ministry of the Interior (work rights, residence permits), the French
 * government's own online-procedure portals (demarche.numerique.gouv.fr,
 * administration-etrangers-en-france.interieur.gouv.fr), France-Visas (the
 * official visa portal) and the French Embassy in Bangladesh (bd.ambafrance.org);
 * medium = Campus France (campusfrance.org / bangladesh.campusfrance.org), the
 * official national agency for studying in France under the French Ministries
 * for Europe and Foreign Affairs and for Higher Education, and university pages
 * for admission and tuition.
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const agency = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });

/** Read on this date; re-check within six months. */
export const FR_READ = '2026-12-14';

// service-public.fr / Ministry of the Interior — work rights and visas
export const FR_SP_WORK = gov('service-public.fr – Can a non-European student work in France?', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2713?lang=en');
export const FR_SP_VISA = gov('service-public.fr – Long-stay visa as a residence permit (VLS-TS)', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2231');

// France's online immigration procedure portals (Ministry of the Interior)
export const FR_VALIDATE_VLS = gov('administration-etrangers-en-france.interieur.gouv.fr – Validate your VLS-TS visa on arrival', 'https://administration-etrangers-en-france.interieur.gouv.fr/');
export const FR_APS_BILATERAL = gov('demarche.numerique.gouv.fr – Demande d’autorisation provisoire de séjour pour fin d’études et recherche d’emploi (bilateral-agreement nationalities)', 'https://demarche.numerique.gouv.fr/commencer/apsfinetudes');
export const FR_RECE_GENERAL = gov('demarche.numerique.gouv.fr – Demande de titre de séjour "recherche d’emploi ou création d’entreprise" (RECE)', 'https://demarche.numerique.gouv.fr/commencer/rece1235');

// France-Visas — the official visa portal
export const FR_VISAS_PORTAL = gov('France-Visas – official visa portal', 'https://france-visas.gouv.fr/');

// Campus France — the national agency for studying in France
export const FR_CF_VLSTS = agency('Campus France – Long Stay Visa valid as Residence Permit (VLS-TS "Étudiant")', 'https://www.campusfrance.org/en/student-long-stay-visa');
export const FR_CF_EEF_COUNTRIES = agency('Campus France – Which countries are affected by the "Études en France" procedure?', 'https://www.campusfrance.org/en/faq/which-countries-are-affected-by-the-etudes-en-france-studying-in-france-procedure');
export const FR_CF_COST = agency('Campus France – What is the cost of life in France?', 'https://www.campusfrance.org/en/faq/what-is-the-cost-of-life-in-france');
export const FR_CF_BD_PROCEDURE = agency('Campus France Bangladesh – Procedure', 'https://www.bangladesh.campusfrance.org/en/procedure');
export const FR_CF_BD_VISA_DOCS = agency('Campus France Bangladesh – Documents for visa (embassy requirements; consular email visas.dacca-amba@diplomatie.gouv.fr)', 'https://www.bangladesh.campusfrance.org/en/documents-for-visa');

// Universities (their own official pages)
export const FR_SORBONNE = uni('Sorbonne Université', 'https://www.sorbonne-universite.fr/en');
export const FR_SORBONNE_FEES = uni('Sorbonne Université – Enrolment procedures and tuition fees', 'https://www.sorbonne-universite.fr/en/education/study-sorbonne-university/enrolment-procedures-and-tuition-fees');
export const FR_SORBONNE_EXEMPTION = uni('Sorbonne Université – Governing Board approves its exemption policy for international students, 2026/2027', 'https://www.sorbonne-universite.fr/en/news/governing-board-sorbonne-university-unanimously-approves-its-exemption-policy-international');
export const FR_SACLAY = uni('Université Paris-Saclay', 'https://www.universite-paris-saclay.fr/en');
export const FR_SACLAY_MASTERS = uni('Université Paris-Saclay – International students: applying for a Master’s degree', 'https://www.universite-paris-saclay.fr/en/admission/etudiants-internationaux/international-students-applying-masters-degree');
export const FR_SACLAY_FEES = uni('Université Paris-Saclay – Tuition fees', 'https://www.universite-paris-saclay.fr/en/admission/tuition-fees');
export const FR_SCIENCESPO = uni('Sciences Po', 'https://www.sciencespo.fr/en');
export const FR_SCIENCESPO_FEES = uni('Sciences Po – Tuition fees at a glance', 'https://www.sciencespo.fr/en/admissions-and-financial-aid/tuition-fees/');
export const FR_SCIENCESPO_UG = uni('Sciences Po – Undergraduate Admissions: which procedure corresponds to your situation?', 'https://www.sciencespo.fr/en/admissions-and-financial-aid/undergraduate-studies/');
export const FR_SCIENCESPO_GRAD = uni('Sciences Po – Graduate Admissions: which procedure applies to your situation?', 'https://www.sciencespo.fr/en/admissions-and-financial-aid/graduate-studies-how-to-apply/');
export const FR_POLYTECHNIQUE = uni('École Polytechnique', 'https://www.polytechnique.edu/');
export const FR_POLYTECHNIQUE_BSC = uni('École Polytechnique – Bachelor of Science programme page', 'https://programmes.polytechnique.edu/en/bachelor/bachelor-of-science');
export const FR_IPPARIS_QS = uni('QS World University Rankings 2027 – Institut Polytechnique de Paris (topuniversities.com)', 'https://www.topuniversities.com/universities/institut-polytechnique-de-paris');

// Added 2026-12-14 re-verification (official pages read that day)
export const FR_CF_EEF_PROCEDURE = agency('Campus France – "Studying in France" (Études en France) procedure, 75 countries incl. Bangladesh, DAP calendar', 'https://www.campusfrance.org/en/application-etudes-en-france-procedure');
export const FR_CF_BD_OFFICE = agency('Campus France Bangladesh – Our representatives (Alliance Française de Dhaka, Dhanmondi)', 'https://www.bangladesh.campusfrance.org/en/our-representatives');
export const FR_VISAS_STUDENT = gov('France-Visas – Student (EEF country list incl. Bangladesh; EUR 50 EEF visa fee; 964 hours; health registration)', 'https://www.france-visas.gouv.fr/en/etudiant');
export const FR_VISAS_BD = gov('France-Visas – Bangladesh (VFS Dhaka hand-in checklist, two student interviews, Campus France desk; no VFS charge published)', 'https://france-visas.gouv.fr/en/bangladesh');
export const FR_MESR_DIFFERENTIATED = gov('Ministère de l’Enseignement supérieur – FAQ droits d’inscription différenciés (decree 2026-385, exemption caps 30%/25%/20%)', 'https://www.enseignementsup-recherche.gouv.fr/fr/faq-droits-d-inscription-differencies-pour-les-etudiants-extra-communautaires-103043');
export const FR_CVEC = gov('etudiant.gouv.fr – CVEC (EUR 105 in 2025/26 and 2026/27)', 'https://www.etudiant.gouv.fr/fr/cvec-une-contribution-pour-de-multiples-actions-3077');
export const FR_EIFFEL = agency('Campus France – France Excellence Eiffel scholarship program (2027 timeline, age 29/35)', 'https://www.campusfrance.org/en/france-excellence-eiffel-scholarship-program');
export const FR_EIFFEL_RULES = agency('Campus France – Eiffel Programme rules 2027 (EUR 1,200 master / EUR 2,000 doctoral, tuition not covered)', 'https://www.campusfrance.org/system/files/medias/documents/2026-10/reglementation_bourse_eiffel_2027_EN.pdf');
export const FR_SP_RECE = gov('service-public.gouv.fr – Carte de séjour ou VLS-TS recherche d’emploi/création d’entreprise (RECE, 12 months)', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F17319');
export const FR_SP_FAMILY = gov('service-public.gouv.fr – Regroupement familial (18 months, resources, housing)', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F11166');
export const FR_AMELI = gov('ameli.fr – Affiliation des étudiants étrangers à l’Assurance Maladie (free, compulsory)', 'https://www.ameli.fr/content/affiliation-des-etudiants-l-assurance-maladie-etrangers');
export const FR_CF_VISALE = agency('Campus France – VISALE free student rental guarantee (age 18–30, CROUS agreement)', 'https://www.ghana.campusfrance.org/everything-you-need-to-know-about-visale-the-free-security-deposit-service-for-students');
export const FR_CF_LANGUAGE = agency('Campus France – Evaluate your level of French (B2 minimum; English-taught needs no French)', 'https://www.egypte.campusfrance.org/en/evaluate-your-level-of-french');
export const FR_CF_EQUIVALENCE = agency('Campus France – Are there equivalences between French and non-French degrees? (no official equivalence)', 'https://www.campusfrance.org/en/faq/are-there-equivalences-between-french-and-non-french-degrees');
export const FR_CF_LIVING = agency('Campus France South Africa – What is the cost of studying in France? (living EUR 800–1,200/month, Sep 2026)', 'https://www.southafrica.campusfrance.org/faq/cost-of-studying-in-france');
export const FR_SORBONNE_INTL = uni('Sorbonne Université – Registration procedures for international students (2027/28 exemption cap 25%)', 'https://www.sorbonne-universite.fr/en/news/registration-procedures-international-students');
export const FR_AMU_EEF = uni('Aix-Marseille Université (Faculty of Sciences) – Études en France (DAP 15 December; other programmes: deadline determined by the embassy)', 'https://sciences.univ-amu.fr/en/applications-registration/apply/campus-france');
