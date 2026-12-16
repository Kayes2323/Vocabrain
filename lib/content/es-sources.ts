import type { SourceRef } from '@/lib/models';

/**
 * Official sources for the Spain guide. Re-verified 2026-12-14 (Batch 7):
 * Ministerio de Inclusión, Seguridad Social y Migraciones (inclusion.gob.es,
 * Hojas 1 / 4 bis / 58 — student long-stay authorisation under the new
 * Reglamento de Extranjería, Real Decreto 1155/2024, in force 20 May 2025),
 * Ministerio de Asuntos Exteriores (exteriores.gob.es — Embassy of Spain in
 * Dhaka, updated 23 Nov 2026: national visas are handed in at BLS Dhaka with
 * a prior phone appointment; BLS's own long-term page still says students
 * apply directly at the Embassy — both are kept and the discrepancy is
 * shown in the guide), SEPE (official IPREM figure), AECID (aecid.es —
 * 2026/2027 MAEC-AECID country lists, which do not include Bangladesh),
 * UNEDasiss (homologación + PCE route), HCCH (Bangladesh apostille in force
 * 30 Mar 2025; Spain did not object) and university fee pages (UCM/UAB/UB/
 * UAM/IE). Amounts stay in the source's own currency, never converted.
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const sch = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-scholarship' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });

/** Read on this date; re-check within six months. */
export const ES_READ = '2026-12-14';

// Ministerio de Inclusión, Seguridad Social y Migraciones — Migraciones (inclusion.gob.es)
export const ES_MIGRACIONES_ESTANCIA = gov('Migraciones (Ministerio de Inclusión) – Hoja 1: Autorización de estancia de larga duración para estudios superiores (actualizada nov 2025)', 'https://www.inclusion.gob.es/web/migraciones/w/estancia-por-estudios');
export const ES_MIGRACIONES_EMPLEO = gov('Migraciones (Ministerio de Inclusión) – Hoja 4 bis: Acceso al empleo de titulares de autorización de estancia por estudios (actualizada may 2025)', 'https://www.inclusion.gob.es/web/migraciones/w/hoja-4-bis-acceso-al-empleo-de-las-personas-titulares-de-una-autorizacion-de-estancia-de-larga-duracion-por-estudios-movilidad-de-alumnos-servicios-de-voluntariado-o-actividades-formativas');
export const ES_MIGRACIONES_MODIFICACIONES = gov('Migraciones (Ministerio de Inclusión) – Hoja 58: Modificaciones desde autorizaciones de estancia por estudios, incl. búsqueda de empleo 24 meses (actualizada abr 2026)', 'https://inclusion.gob.es/web/migraciones/w/58.-modificaciones-desde-autorizaciones-de-estancia-por-estudios-superiores-ensenanza-secundaria-actividades-formativas-o-formacion-sanitaria-especializada');
export const ES_MIGRACIONES_IPREM = gov('SEPE (Servicio Público de Empleo Estatal) – Cuantías anuales: IPREM 2026, EUR 600/mes', 'https://sepe.es/HomeSepe/prestaciones-desempleo/Cuantias-anuales.html');

// Ministerio de Asuntos Exteriores, Unión Europea y Cooperación (exteriores.gob.es) + BLS Dhaka
export const ES_EXTERIORES_VISADO_ESTUDIOS = gov('Exteriores.gob.es – Study visa', 'https://www.exteriores.gob.es/Consulados/losangeles/en/ServiciosConsulares/Paginas/Consular/Visado-de-estudios.aspx');
export const ES_EMBAJADA_DHAKA = gov('Embassy of Spain in Bangladesh (Dhaka) – Hours, location and contact (23 Nov 2026: national visas handed in at BLS, prior phone appointment)', 'https://www.exteriores.gob.es/Embajadas/dhaka/en/Embajada/Paginas/Horario,-localizaci%c3%b3n-y-contacto.aspx');
export const ES_BLS_DHAKA_LONG_TERM = gov('BLS International Dhaka – Spain Long Term Visa from Bangladesh (fees BDT 12,587 + service BDT 2,402; page also says students apply directly at the Embassy)', 'https://bgd.blsspainvisa.com/long-term-visa.php');
export const ES_EMBAJADA_SLU_CHECKLIST = gov('Embassy of Spain in Dhaka – Student Visa (SLU) checklist, more than 180 days (sponsor: ID, kinship proof, affidavit, 6-month bank statement, 2-year tax; fee paid at BLS on submission day)', 'https://bgd.blsspainvisa.com/assets/pdf/STUDENT-VISA-FOR-STUDIES-IN-SPAIN-SLU.pdf');
export const ES_GENCAT_CONVOCATORIES = gov('Generalitat de Catalunya, Canal Universitats – Convocatòries de preinscripció (juny i setembre; 2027 dates pending)', 'https://universitats.gencat.cat/ca/preinscripcions/convocatories/');
export const ES_UAB_MASTER_CALENDAR = uni('UAB – Calendario administrativo 2027-2028: official master applications from 11 Jan 2027, programme periods vary', 'https://www.uab.cat/web/calendario-administrativo-de-la-facultad-1345782405178.html');
export const ES_BLS_DHAKA_FAQ = gov('BLS International Dhaka – FAQs for Spain Visa from Bangladesh', 'https://bgd.blsspainvisa.com/faq.php');

// AECID — Agencia Española de Cooperación Internacional para el Desarrollo
export const ES_AECID_BECAS_LATAM_AFRICA_ASIA = sch('AECID – Becas para ciudadanos de países de América Latina, África y Asia (Convocatoria 2026/2027)', 'https://www.aecid.es/becas-para-ciudadanos-de-paises-de-america-latina-africa-y-asia');
export const ES_AECID_BECAS_FAQ = sch('AECID – Preguntas frecuentes Becas MAEC-AECID 2026/2027 (lista de países: en Asia solo Filipinas; Bangladesh no figura)', 'https://www.aecid.es/preguntas-frecuentes-becas-para-ciudadanos-de-america-latina-%C3%A1frica-y-asia');
export const ES_AECID_BECAS_LECTORADOS = sch('AECID – Becas y Lectorados (overview page)', 'https://www.aecid.es/becas-lectorados');

// Acceso a grado con estudios extranjeros: homologación + UNEDasiss/PCE; apostilla
export const ES_UNEDASISS_FAQ = uni('UNEDasiss (UNED) – FAQs: homologación al Bachiller, acreditación y PCE', 'https://unedasiss.uned.es/faqs');
export const ES_HCCH_BANGLADESH_APOSTILLE = gov('HCCH – 1961 Apostille Convention entered into force for Bangladesh on 30 March 2025', 'https://www.hcch.net/en/news-archive/details/?varevent=1060');

// Universidad Complutense de Madrid (ucm.es)
export const ES_UCM_FEES = uni('UCM – Tuition fees / Precios públicos', 'https://www.ucm.es/informacion/tuition-fees-precios-publicos');
export const ES_UCM_PRECIOS_GRADO = uni('UCM – Precios de Grado 2026/2027 (cuarta matrícula no residentes: EUR 113.71–136.44/crédito)', 'https://www.ucm.es/informacion/precios-de-grado');
export const ES_UCM_PRECIOS_MASTER = uni('UCM – Precios Másteres 2026/2027 (general: tercera matrícula EUR 84.07/crédito)', 'https://www.ucm.es/informacion/precios-masteres');
export const ES_UCM_APPLICATION = uni('UCM – The Application (international students)', 'https://www.ucm.es/english/the-application');

// Universitat de Barcelona (ub.edu) + Generalitat de Catalunya
export const ES_UB_PREUS = uni('Universitat de Barcelona – Preu de la matrícula', 'https://www.ub.edu/acad/matricula/preus.html');
export const ES_UB_ENROLMENT = uni('University of Barcelona – Enrolment, master’s fees 2026-2027 (non-EU non-resident EUR 82/credit, Decret 96/2026)', 'https://www.ub.edu/portal/web/philosophy/enrolment');
export const ES_UB_INTERNATIONAL = uni('University of Barcelona – International students', 'https://web.ub.edu/en/web/estudiants/international-students');
export const ES_GENCAT_PREUS = gov('Generalitat de Catalunya – Preus dels estudis universitaris 2026-2027 (grau EUR 17.69/crèdit, preu general)', 'https://universitats.gencat.cat/ca/acces-universitat/sobre-preus-beques/preus-estudis-universitaris/');

// Universitat Autònoma de Barcelona (uab.cat)
export const ES_UAB_PRICES = uni('UAB – Prices (official master’s degrees: UE EUR 19.37/crédito, non-UE EUR 66 habilitantes; equivalence study EUR 218.15)', 'https://www.uab.cat/web/study/graduate/official-master-s-degrees/prices-1345666814947.html');
export const ES_UAB_ADMISSION = uni('UAB – Admission process (master’s degrees)', 'https://www.uab.cat/sites/ContentServer/studies/graduate/master-s-degrees-and-graduate-diplomas-continuing-education-/admission-process-1345674013054.html');

// Universidad Autónoma de Madrid (uam.es)
export const ES_UAM_PRECIOS = uni('UAM – Precios públicos (grado)', 'https://www.uam.es/uam/estudios/precios-publicos');
export const ES_UAM_STUDY_ABROAD = uni('UAM – Study abroad at UAM', 'https://www.uam.es/uam/en/studyabroad');

// IE University (ie.edu)
export const ES_IEU_ADMISSION_PROCESS = uni('IE University – Admission Process (rounds 2027-2028: Round 2 by 15 Jan 2027, Round 3 by 5 Mar 2027)', 'https://www.ie.edu/university/admission/admission-process/');
export const ES_IEU_ENTRY_REQUIREMENTS = uni('IE University – Entry Requirements', 'https://www.ie.edu/university/admission/access-to-university/');
export const ES_IEU_BIR_FEES = uni('IE University – Bachelor in International Relations: Admissions & Fees (2027-2028 first year EUR 27,300)', 'https://www.ie.edu/university/studies/academic-programs/bachelor-international-relations/admissions-fees/');
export const ES_IEU_MIR_FEES = uni('IE University – Master in International Relations: Admissions and Fees (tuition EUR 36,000)', 'https://www.ie.edu/school-politics-economics-global-affairs/programs/master-in-international-relations/admissions-and-fees/');
export const ES_IEU_TUITION = uni('IE University – Tuition Fees by Program 2027-2028 (admission fee EUR 150, IE Foundation contribution EUR 1,200)', 'https://www.ie.edu/university/admission/payment-methods/');

// European Commission — Study in Europe (living-cost estimate)
export const ES_EC_STUDY_IN_EUROPE = gov('European Commission, Study in Europe – Studying in Spain: living costs about EUR 1,000–1,200/month Madrid/Barcelona, EUR 700–900 smaller cities', 'https://spain.studies-in-europe.eu/s/4176/81761-Studying-in-Spain.htm');

// QS World University Rankings 2027 (topuniversities.com)
export const ES_UCM_QS = uni('QS World University Rankings 2027 – Complutense University of Madrid (topuniversities.com)', 'https://www.topuniversities.com/universities/complutense-university-madrid');
export const ES_UB_QS = uni('QS World University Rankings 2027 – Universitat de Barcelona (topuniversities.com)', 'https://www.topuniversities.com/universities/university-of-barcelona');
export const ES_UAB_QS = uni('QS World University Rankings 2027 – Universitat Autònoma de Barcelona (topuniversities.com)', 'https://www.topuniversities.com/universities/universitat-autonoma-de-barcelona');
export const ES_UAM_QS = uni('QS World University Rankings 2027 – Universidad Autónoma de Madrid (topuniversities.com)', 'https://www.topuniversities.com/universities/universidad-autonoma-de-madrid');
export const ES_IEU_QS = uni('QS World University Rankings 2027 – IE University (topuniversities.com)', 'https://www.topuniversities.com/universities/ie-university');
