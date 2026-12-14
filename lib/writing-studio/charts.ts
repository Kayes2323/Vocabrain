import type { ChartDataset } from './types';
import { CAMBRIDGE_12_T1_PHYSICAL_ACTIVITY, CAMBRIDGE_13_T2_OWNED_RENTED, CAMBRIDGE_17_T3_FAMILY_EXPENDITURE } from './bar-charts';
import { CAMBRIDGE_11_T1_WATER_USE_REGIONS, CAMBRIDGE_11_T2_ADDITIONAL_LANGUAGES, CAMBRIDGE_14_T1_THREE_NUTRIENTS, CAMBRIDGE_8_T2_UK_SCHOOL_SPENDING, CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION } from './pie-charts';
import { LINE_GRAPH_DATASETS } from './line-graphs';
import { CAMBRIDGE_20_T1_NYC_MANHATTAN_POPULATION, CAMBRIDGE_20_T1_NYC_OTHER_DISTRICTS_POPULATION, CAMBRIDGE_20_T1_NYC_POPULATION_COMBINED, CAMBRIDGE_20_T1_NYC_TOTAL_POPULATION, CAMBRIDGE_4_T1_FAMILY_POVERTY, CAMBRIDGE_5_T4_UNDERGROUND_RAILWAYS, CAMBRIDGE_7_T1_CONSUMER_SPENDING } from './tables';
import { MINO_M01_TOWN_MAP, MINO_M02_ELMBRIDGE_BEFORE_AFTER, MINO_M03_RIVERSIDE_PARK_PLAN, MINO_M04_ELMSWORTH_CAPSTONE } from './maps';
import { MINO_MX01_SCHOOL_SPENDING_MIXED, MINO_MX02_INTERNET_USE_MIXED, MINO_MX03_LIBRARY_VISITS_MIXED } from './mixed-charts';
import { MINO_PD01_BOTTLED_WATER_PROCESS, MINO_PD02_PAPER_RECYCLING_PROCESS, MINO_PD03_GLASS_RECYCLING_PROCESS } from './process-diagrams';

/** Turns a chart dataset into the plain table shape Mino's AI assessment takes as task data. */
export function chartToTable(chart: ChartDataset): { caption: string; headers: string[]; rows: string[][] } {
  if (chart.kind === 'mixed') {
    const rows = (chart.mixedCharts ?? []).flatMap(({ label, dataset: sub }) => {
      const subTable = chartToTable(sub);
      return subTable.rows.map((r) => [label, r.join(' | ')]);
    });
    return { caption: chart.title, headers: ['Chart', 'Data'], rows };
  }
  if (chart.kind === 'process') {
    const stages = [...(chart.processStages ?? [])].sort((a, b) => a.order - b.order);
    return {
      caption: chart.title,
      headers: ['Stage', 'Description'],
      rows: stages.map((s) => [`${s.order}. ${s.label}`, s.description ?? '']),
    };
  }
  if (chart.kind === 'map') {
    const beforeLabel = chart.mapAfter ? (chart.mapBeforeLabel ?? 'Before') : undefined;
    const beforeRows = (chart.mapSites ?? []).map((s) => [s.label, ...(beforeLabel ? [beforeLabel] : []), s.description ?? '']);
    const afterRows = chart.mapAfter ? (chart.mapAfter.sites ?? []).map((s) => [s.label, chart.mapAfter!.label, s.description ?? '']) : [];
    return {
      caption: chart.title,
      headers: beforeLabel ? ['Site', 'Map', 'Description'] : ['Site', 'Description'],
      rows: [...beforeRows, ...afterRows],
    };
  }
  return {
    caption: chart.title,
    headers: ['', ...chart.series.map((s) => s.name)],
    rows: chart.categories.map((cat, i) => [cat, ...chart.series.map((s) => `${s.values[i]}${chart.unit}`)]),
  };
}

/**
 * Sample Task 1 chart datasets for the prototype. Original, invented figures
 * — not from a real report — written to have a clear overall trend plus a
 * couple of features worth comparing, as a real Task 1 chart would. The one
 * deliberate exception is 'cambridge-12-t1-physical-activity' below: Bar
 * Chart Mastery's whole premise is an authentic Cambridge IELTS chart, so
 * that one entry is real exam data, sourced and cross-checked as described
 * in bar-charts.ts.
 */
export const CHART_DATASETS: Record<string, ChartDataset> = {
  'renewable-electricity': {
    id: 'renewable-electricity',
    kind: 'line',
    title: 'Electricity generated from renewable sources in three countries, 2000–2020',
    unit: '% of total electricity generation',
    categories: ['2000', '2005', '2010', '2015', '2020'],
    series: [
      { name: 'Denmark', color: 'var(--chart-1)', values: [14, 21, 33, 48, 62] },
      { name: 'Country B', color: 'var(--chart-2)', values: [6, 8, 12, 18, 27] },
      { name: 'Country C', color: 'var(--chart-3)', values: [9, 10, 11, 13, 16] },
    ],
    note: 'Figures are illustrative, written for this trainer; they are not real national statistics.',
  },
  'commute-methods': {
    id: 'commute-methods',
    kind: 'bar',
    title: 'Main method of travelling to work in a city, 2010 and 2023',
    unit: '% of commuters',
    categories: ['Car', 'Bus', 'Bicycle', 'Train', 'Walking'],
    series: [
      { name: '2010', color: 'var(--chart-1)', values: [52, 24, 6, 11, 7] },
      { name: '2023', color: 'var(--chart-2)', values: [38, 21, 19, 15, 7] },
    ],
    note: 'Figures are illustrative, written for this trainer; they are not real city data.',
  },
  // The Line Graph Mastery course's unseen independent-test chart. It is
  // looked up by id here (same as every other final-task chart) rather
  // than embedded in a lesson step, since it is never shown during the
  // five guided levels.
  'lg-06-independent-test': LINE_GRAPH_DATASETS['lg-06-independent-test'],
  'cambridge-12-t1-physical-activity': CAMBRIDGE_12_T1_PHYSICAL_ACTIVITY,
  'cambridge-13-t2-owned-rented-accommodation': CAMBRIDGE_13_T2_OWNED_RENTED,
  'cambridge-17-t3-family-expenditure': CAMBRIDGE_17_T3_FAMILY_EXPENDITURE,
  'cambridge-14-t1-three-nutrients': CAMBRIDGE_14_T1_THREE_NUTRIENTS,
  'cambridge-9-t3-yemen-italy-population': CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION,
  'cambridge-11-t2-additional-languages': CAMBRIDGE_11_T2_ADDITIONAL_LANGUAGES,
  'cambridge-7-t1-consumer-spending': CAMBRIDGE_7_T1_CONSUMER_SPENDING,
  'cambridge-4-t1-family-poverty': CAMBRIDGE_4_T1_FAMILY_POVERTY,
  'cambridge-5-t4-underground-railways': CAMBRIDGE_5_T4_UNDERGROUND_RAILWAYS,
  'cambridge-20-t1-nyc-total-population': CAMBRIDGE_20_T1_NYC_TOTAL_POPULATION,
  'cambridge-20-t1-nyc-manhattan-population': CAMBRIDGE_20_T1_NYC_MANHATTAN_POPULATION,
  'cambridge-20-t1-nyc-other-districts-population': CAMBRIDGE_20_T1_NYC_OTHER_DISTRICTS_POPULATION,
  'cambridge-20-t1-nyc-population-combined': CAMBRIDGE_20_T1_NYC_POPULATION_COMBINED,
  'cambridge-11-t1-water-use-regions': CAMBRIDGE_11_T1_WATER_USE_REGIONS,
  'cambridge-8-t2-uk-school-spending': CAMBRIDGE_8_T2_UK_SCHOOL_SPENDING,
  'mino-m01-hamley-town-map': MINO_M01_TOWN_MAP,
  'mino-m02-elmbridge-before-after': MINO_M02_ELMBRIDGE_BEFORE_AFTER,
  'mino-m03-riverside-park-plan': MINO_M03_RIVERSIDE_PARK_PLAN,
  'mino-m04-elmsworth-capstone': MINO_M04_ELMSWORTH_CAPSTONE,
  'mino-mx01-school-spending-mixed': MINO_MX01_SCHOOL_SPENDING_MIXED,
  'mino-mx02-internet-use-mixed': MINO_MX02_INTERNET_USE_MIXED,
  'mino-mx03-library-visits-mixed': MINO_MX03_LIBRARY_VISITS_MIXED,
  'mino-pd01-bottled-water-process': MINO_PD01_BOTTLED_WATER_PROCESS,
  'mino-pd02-paper-recycling-process': MINO_PD02_PAPER_RECYCLING_PROCESS,
  'mino-pd03-glass-recycling-process': MINO_PD03_GLASS_RECYCLING_PROCESS,
};
