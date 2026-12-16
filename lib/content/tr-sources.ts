import type { SourceRef } from '@/lib/models';

/**
 * Official Turkish sources for the Turkey guide, each read on TR_READ.
 * Confidence (internal): high = Ministry of Foreign Affairs, Presidency of
 * Migration Management, Council of Higher Education (YÖK) "Study in Türkiye",
 * Türkiye Scholarships (YTB); medium = pages that only point elsewhere.
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });

/** Read on this date; re-check within six months. */
export const TR_READ = '2026-12-14';

// Council of Higher Education (YÖK) – Study in Türkiye
export const TR_SIT_SYSTEM = gov('Study in Türkiye (Council of Higher Education) – Turkish higher education system, admissions and tuition', 'https://www.studyinturkiye.gov.tr/StudyinTurkey/ShowDetail?rID=Ec/rgHEN8Zg=&&cId=PE4Nr0mMoY4=');
export const TR_SIT_VISA = gov('Study in Türkiye (Council of Higher Education) – Visa and residence', 'https://www.studyinturkiye.gov.tr/StudyinTurkey/ShowDetail?rID=Egqvn0o1tiU=&&cId=PE4Nr0mMoY4=');
export const TR_SIT_WORK = gov('Study in Türkiye (Council of Higher Education) – Work opportunities', 'https://www.studyinturkiye.gov.tr/StudyinTurkey/ShowDetail?rID=rlsyTUzKZzY=&&cId=PE4Nr0mMoY4=');
export const TR_SIT_HOUSING = gov('Study in Türkiye (Council of Higher Education) – Accommodation', 'https://www.studyinturkiye.gov.tr/StudyinTurkey/ShowDetail?rID=zYA/A7eMEsM=&&cId=PE4Nr0mMoY4=');
export const TR_SIT_HEALTH = gov('Study in Türkiye (Council of Higher Education) – Healthcare services and insurance', 'https://www.studyinturkiye.gov.tr/StudyinTurkey/ShowDetail?rID=aOSryNclUYg=&&cId=PE4Nr0mMoY4=');
export const TR_SIT_TRYOS = gov('Study in Türkiye (Council of Higher Education) – What is TR-YÖS', 'https://www.studyinturkiye.gov.tr/StudyinTurkey/ShowDetail?rID=U85vwhrYhog=&&cId=rVtWfWaOnRc=');
export const TR_SIT_TRYOS_FAQ = gov('Study in Türkiye (Council of Higher Education) – TR-YÖS frequently asked questions', 'https://www.studyinturkiye.gov.tr/StudyinTurkey/StudyinTurkeyTRYOS');

// Türkiye Scholarships (YTB)
export const TR_TB_CRITERIA = gov('Türkiye Scholarships – Criteria & scholarship programs', 'https://www.turkiyeburslari.gov.tr/scholarshipsprograms');
export const TR_TB_FULLTIME = gov('Türkiye Scholarships – Full-time scholarship programs (scope, stipends, application period)', 'https://www.turkiyeburslari.gov.tr/fulltimeprograms');

// Ministry of Foreign Affairs / Presidency of Migration Management
export const TR_MFA_VISA = gov('Ministry of Foreign Affairs of Türkiye – General information about Turkish visas (student – education visa)', 'https://www.mfa.gov.tr/general-information-about-turkish-visas.en.mfa');
export const TR_EMB_DHAKA = gov('Embassy of the Republic of Türkiye in Dhaka', 'https://dhaka-emb.mfa.gov.tr/');
export const TR_GOC_PERMITS = gov('Presidency of Migration Management – Residence permit types (student, short-term after graduation)', 'https://en.goc.gov.tr/residence-permit-types');

export const TR_TB_ANNOUNCE_2026 = gov('Türkiye Scholarships – 2026 applications announcement (dated 2025-12-29; 10 January–20 February 2026; read 2026-12-14, 2027 not yet announced)', 'https://turkiyeburslari.gov.tr/announcements/turkiye-scholarships-2026-applications-121');

// Authorised Dhaka visa centre (entrusted by the Embassy/Consulate; undated pages, read 2026-12-14)
export const TR_MOSAIC_FEES = gov('Mosaic Visa Dhaka (only authorised Türkiye visa centre in Bangladesh since 2026-02-01) – Visa and service charges in BDT, cash, non-refundable; no student row named (undated, read 2026-12-14)', 'https://mosaicvisa.com/dhaka/general-visa-service-charges.php');
export const TR_MOSAIC_FAQ = gov('Mosaic Visa Dhaka – FAQ: authorised centre, appointment, student passport validity 1 year, processing usually around 45 days (undated, read 2026-12-14)', 'https://mosaicvisa.com/dhaka/faq.php');
export const TR_MOSAIC_DOCS = gov('Mosaic Visa Dhaka – Required documents: student bank statement only from applicant/parents/spouse, cash in BDT, submit no more than 90 days before travel (undated, read 2026-12-14)', 'https://mosaicvisa.com/dhaka/visa-required-documents.php');

// ÖSYM / official university examples
export const TR_OSYM_TRYOS = gov('ÖSYM – 2026 TR-YÖS/2 guide (exam 2026-10-11, applications 2026-07-09–08-03, Bangladesh fee TRY 1,150, score valid 2 years; search-indexed text read 2026-12-14, PDF itself rate-limited)', 'https://dokuman.osym.gov.tr/pdfdokuman/2026/TR-YOS-2/ingkilavuz_04072026.pdf');
export const TR_METU_TUITION = uni('Middle East Technical University (METU) – 2026–2027 tuition fees for international students per semester (USD 800/1,200 undergraduate, 375 graduate)', 'https://iso.metu.edu.tr/en/system/files/2026-2027_tuition_fees_14092026.pdf');
export const TR_METU_LIVING = uni('Middle East Technical University (METU) International Students Office – Cost of living in Ankara (updated 2026-06-22; estimate)', 'https://iso.metu.edu.tr/en/node/101');
export const TR_BILKENT_TUITION = uni('Bilkent University (foundation) – Tuition fees for international students 2026–2027 (USD 18,400 for 2026 entrants, incl. 10% VAT)', 'https://w3.bilkent.edu.tr/en/international-and-other-students-tuition-fees/');
export const TR_DEU_GSS = uni('Dokuz Eylül University – International students health insurance: student GSS premium TRY 1,321.20/month in 2026', 'https://ogrenci.deu.edu.tr/en/international-students-health-insurance/');
// Istanbul examples added 2026-12-14 (reader-test fix): state + foundation, each labelled an example
export const TR_ITU_TUITION = uni('Istanbul Technical University (İTÜ, state, Istanbul) – 2026–2027 tuition fees for international-quota students: TRY 79,000–119,000/year most faculties (engineering/architecture 94,500; management 86,500; arts and sciences 79,000), conservatory 264,000, two instalments', 'https://www.sis.itu.edu.tr/EN/student/tuition-fee/fees/20271020/tutionfees.php');
export const TR_BOGAZICI_TUITION = uni('Boğaziçi University (state, Istanbul) – Tuition fees for international students: undergraduate USD 8,000–10,000/year by faculty, no scholarships/financial aid for international students (undated page, read 2026-12-14)', 'https://globalstudents.bogazici.edu.tr/en/pages/tuition-fees/3022');
export const TR_BOGAZICI_HOUSING = uni('Boğaziçi University (Istanbul) – Accommodation: international undergraduate degree students whose families live outside Istanbul guaranteed on-campus housing for the first year only (undated page, read 2026-12-14)', 'https://intl.bogazici.edu.tr/en/pages/accommodation/11521');
export const TR_SABANCI_GRAD_TUITION = uni('Sabancı University (foundation, Istanbul) – Graduate scholarships page: 2026–2027 annual tuition for newly admitted academic graduate programs USD 24,500 for international students', 'https://www.sabanciuniv.edu/en/graduate-scholarships');
export const TR_ITU_GUARANTEE = uni('Istanbul Technical University (İTÜ) – Letter of undertaking for international students: financial guarantee of TRY 138,000 set by Board decision dated 2026-06-26 (university registration declaration, not a visa balance rule)', 'https://www.sis.itu.edu.tr/duyuru_ekler/yabanci/202711/th2027.pdf');

// Universities (their own websites)
export const TR_ANKARA = uni('Ankara University', 'https://en.ankara.edu.tr/');
export const TR_BOGAZICI = uni('Boğaziçi University', 'https://bogazici.edu.tr/en');
export const TR_HACETTEPE = uni('Hacettepe University', 'https://www.hacettepe.edu.tr/english/');
export const TR_ITU = uni('Istanbul Technical University', 'https://www.itu.edu.tr/en');
export const TR_METU = uni('Middle East Technical University', 'https://www.metu.edu.tr/');
