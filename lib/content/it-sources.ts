import type { SourceRef } from '@/lib/models';

/**
 * Official Italian sources for the Italy guide, each read on IT_READ.
 * Confidence (internal): high = the Embassy of Italy in Dhaka / an Italian
 * consulate (MAECI) / MUR / the university itself; medium = other public
 * bodies' summaries (CISIA, regional DSU agencies, the migrants portal).
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });

/** Read on this date; re-check within six months. */
export const IT_READ = '2026-12-14';

// Embassy of Italy in Dhaka / Ministry of Foreign Affairs (MAECI)
export const IT_EMB_NOTICE = gov('Embassy of Italy in Dhaka – Notice for Student Visa Applicants (10 June 2026)', 'https://ambdhaka.esteri.it/en/news/dall_ambasciata/2026/06/notice-for-student-visa-applicants/');
export const IT_EMB_MAECI_GRANTS = gov('Embassy of Italy in Dhaka – Italian Government study grants A.Y. 2026-2027 (15 March 2026)', 'https://ambdhaka.esteri.it/en/news/dall_ambasciata/2026/03/italian-government-study-grants-for-foreign-and-italian-students-residing-abroad-a-y-2026-2027/');
export const IT_EMB_CHECKLIST = gov('Embassy of Italy in Dhaka – Checklist for study visa (university pre-enrolment) (PDF on the Embassy website)', 'https://ambdhaka.esteri.it/wp-content/uploads/2026/01/STUDY-VISA-University-pre-enrolment_updated.pdf');
export const IT_EMB_CONSULAR = gov('Embassy of Italy in Dhaka – Consular Services & Visas: free appointments, apostille via MyGov (updated 30 June 2026)', 'https://ambdhaka.esteri.it/en/servizi-consolari-e-visti/');
export const IT_EMB_FEES = gov('Embassy of Italy in Dhaka – Translation and Legalization Fee from 01/01/2026 (Declaration of Value free for study in Italy) (PDF)', 'https://ambdhaka.esteri.it/wp-content/uploads/2025/12/Translation-and-Legalization-Fee.pdf');
export const IT_CONSULATE_VISA_FEE = gov('Consulate General of Italy in Chicago (MAECI network) – Cost for a visa: national study visa (type D) EUR 50, Oct–Dec 2026', 'https://conschicago.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti/cost-for-a-visa-and-how-to-pay/');
export const IT_CONSULATE_PROCEDURE = gov('Consulate General of Italy (MAECI network) – 2026/27–2027/28 enrolment procedure for non-EU students (PDF)', 'https://consgerusalemme.esteri.it/wp-content/uploads/2026/07/ENG-2026-2027-IMMATRICOLAZIONE-STUDENTI-STRANIERI-EXTRA-UE.pdf');
export const IT_STUDY_IN_ITALY = gov('Study in Italy (MAECI) – calls for Italian Government scholarships', 'https://studyinitaly.esteri.it/ListaBandi');

// Ministry of University and Research (MUR) / Universitaly
export const IT_UNIVERSITALY_PROCEDURE = gov('Universitaly (MUR) – Procedures for international students 2026-2027 and 2027-2028', 'https://www.universitaly.it/studenti-stranieri');
export const IT_UNIVERSITALY_STEPS = gov('Universitaly (MUR) – First steps in Italy', 'https://www.universitaly.it/first-steps');
export const IT_MUR_CIRCULAR = gov('MUR – Circular: procedures for international students 2026-2027 (PDF, via Universitaly)', 'https://universitaly-private.cineca.it/uploads/universitaly-pubblico/Circolare_2026-2027_studenti_internazionali.pdf');
export const IT_MUR_POOR_COUNTRIES = gov('MUR – Decree no. 176 of 24 February 2026: list of particularly poor countries for 2026/2027 (PDF)', 'https://www.mur.gov.it/sites/default/files/2026-03/Decreto%20Ministeriale%20n.%20176%20del%2024-2-2026.pdf');

export const IT_MUR_DSU_AMOUNTS = gov('MUR – Directorial Decree no. 175 of 10 February 2026: minimum DSU scholarship amounts 2026/2027 (PDF)', 'https://www.mur.gov.it/sites/default/files/2026-03/Decreto%20Direttoriale%20n.%20175%20del%2010-02-2026.pdf');
export const IT_MUR_DSU_CAPS = gov('MUR – Directorial Decree no. 176 of 10 February 2026: maximum ISEE/ISPE for right-to-study benefits 2026/2027 (PDF)', 'https://www.mur.gov.it/sites/default/files/2026-03/Decreto%20Direttoriale%20n.%20176%20del%2010-02-2026.pdf');

// Other public bodies
export const IT_CISIA_TOLC = gov('CISIA (inter-university consortium) – What is the TOLC', 'https://www.cisiaonline.it/en/tolc/all-about-TOLC/what-is-the-TOLC');
export const IT_MIGRANTS_STUDY = gov('Integrazione Migranti (Italian Government portal) – Study: residence permit, work and conversion', 'https://integrazionemigranti.gov.it/it-it/Ricerca-norme/Dettaglio-norma/id/14/Studio');
export const IT_ERGO_INTL = gov('ER.GO (Emilia-Romagna regional agency for the right to study) – International students: documents', 'https://www.er-go.it/studenti-internazionali');
export const IT_ERGO_GRANT = gov('ER.GO – Borsa di studio (DSU scholarship)', 'https://www.er-go.it/esplora-i-benefici/benefici-erogati-da-er.go/borsa-di-studio');

// Universities (their own websites)
export const IT_POLIMI_FOREIGN_INCOME = uni('Politecnico di Milano – Students with income and assets abroad (2026/2027)', 'https://www.polimi.it/studenti/tasse-universitarie/studenti-con-reddito-e-patrimonio-allestero');
export const IT_UNIBO_FEES = uni('University of Bologna – Fees and exemptions: amounts and deadlines (2026/27)', 'https://www.unibo.it/en/study/enrolment-fees-and-other-procedures/degree-programmes/tuition-fees-and-exemptions');
export const IT_UNIPI_PHD = uni('University of Pisa – PhD admission calls 2026/2027', 'https://www.unipi.it/didattica/corsi/dottorati/bando2026-27/');
export const IT_UNIPV_PREENROL = uni('University of Pavia – Pre-enrolment and visa application a.y. 2026/2027', 'https://apply.unipv.eu/en_GB/news/new/88-information-pre-enrollment-and-visa-application-ay-20262027');
export const IT_POLIMI = uni('Politecnico di Milano', 'https://www.polimi.it/en');
export const IT_UNIBO = uni('University of Bologna', 'https://www.unibo.it/en');
export const IT_UNIPI = uni('University of Pisa', 'https://www.unipi.it/en/');
export const IT_UNIPD = uni('University of Padua', 'https://www.unipd.it/en/');
export const IT_SAPIENZA = uni('Sapienza University of Rome', 'https://www.uniroma1.it/en');

export const IT_INPS_ASSEGNO = gov('INPS – Social allowance (assegno sociale): EUR 546.24 for 13 months in 2026 (updated 9 November 2026)', 'https://www.inps.it/it/en/dettaglio-scheda.en.schede-servizio-strumento.schede-servizi.assegno-sociale-50184.assegno-sociale.html');
export const IT_CIMEA = gov('CIMEA (Italian ENIC-NARIC centre) – Statements of Comparability and Verification', 'https://www.cimea.it/EN/pagina-attestati-di-comparabilita-e-verifica-dei-titoli');
export const IT_CIMEA_DIPLOME = gov('CIMEA-Diplome – Comparability & Verification service: EUR 300 per qualification, 60 working days, urgent comparability +EUR 100 / 30 working days', 'https://www.cimea-diplome.it/page-comparability-verification-service');
export const IT_MAECI_TRANSLATION = gov('MAECI – Translation and legalisation of documents: an apostille replaces consular legalisation for public documents', 'https://www.esteri.it/it/servizi-opportunita/italiani-all-estero/traduzione-e-legalizzazione-documenti/');
export const IT_ERGO_CALL = gov('ER.GO – 2026/2027 DSU call, general rules (Section I): international students, ISEE documents and particularly-poor countries (PDF)', 'https://www.er-go.it/cosa-fare-per/bandi-di-concorso/leggi-il-bando/sezione-i-norme-generali/@@download/file/sezione-i-norme-generali.pdf');
export const IT_UNIV_TURIN = uni('University of Turin – Application for international students 2027-2028: Universitaly pre-enrolment by 15 July 2027', 'https://www.en.unito.it/studying-unito/international-degree-seeking-students/application-international-students');
export const IT_CODICE_FISCALE = gov('Embassy of Italy in Lisbon (MAECI network) – Codice fiscale for foreign students: temporary code on Universitaly, finalised at the Questura', 'https://amblisbona.esteri.it/it/servizi-consolari-e-visti/servizi-per-il-cittadino-italiano/codice-fiscale/');
export const IT_POSTE_PERMESSO = gov('Poste Italiane – Residence permits: yellow-band kit, Sportello Amico, costs (EUR 16 stamp, EUR 30 post office, EUR 30.46 card)', 'https://www.poste.it/guide-to-obtaining-and-renewing-residence-permits');
export const IT_PORTALE_COSTI = gov('Portale Immigrazione (Ministry of the Interior / Poste Italiane) – Residence permit cost table: contribution EUR 40 (up to 1 year) / EUR 50 (1–2 years)', 'https://www.portaleimmigrazione.it/ITA/tabelleCosti.html');
export const IT_NORMATTIVA_39BIS1 = gov('Normattiva – Legislative Decree 286/1998, art. 39-bis.1: graduate job-search / entrepreneurship permit, 9–12 months', 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1998-07-25;286~art39bis.1');
export const IT_SALUTE_SSN = gov('Ministry of Health – FAQ: voluntary SSN registration for students, EUR 700 a year via F24', 'https://www.salute.gov.it/new/it/faq/faq-cittadini-stranieri-con-regolare-permesso-di-soggiorno-che-non-appartengono-ai-paesi/');
export const IT_SALUTE_EXTRA_UE = gov('Ministry of Health – Healthcare for non-EU citizens in Italy: voluntary SSN registration, calendar year (updated 18 November 2026)', 'https://www.salute.gov.it/new/it/tema/assistenza-sanitaria-paesi-extra-ue/assistenza-ai-cittadini-dei-paesi-extra-ue-italia/');
