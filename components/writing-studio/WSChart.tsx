'use client';

import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import type { ChartDataset, MapFeature, MapSite } from '@/lib/writing-studio/types';
import { ArrowRight, RotateCcw } from 'lucide-react';

const MAP_FEATURE_STYLE: Record<string, { stroke?: string; strokeDasharray?: string; fill?: string }> = {
  road: { stroke: '#8a8f98', strokeDasharray: undefined },
  railway: { stroke: '#44403c', strokeDasharray: '2 3' },
  river: { stroke: '#56B4E9', strokeDasharray: undefined },
  area: { fill: 'rgba(0,114,178,0.08)' },
};

// Okabe-Ito: a colour-blind-accessible categorical palette. Indexed by
// category (not series), so the same meal/segment keeps the same colour
// across every pie in a multi-pie dataset (Pie Chart Mastery's own
// requirement) — unlike bar/line charts, which colour by series.
const CATEGORY_PALETTE = ['#E69F00', '#56B4E9', '#009E73', '#CC79A7', '#0072B2', '#D55E00', '#999999'];

/** Renders a Task 1 chart dataset as a line, bar, (one-per-series) pie chart or data table, for the Chart Analysis Board and the exam/material panels. */
export function WSChart({ dataset, height }: { dataset: ChartDataset; height?: number }) {
  if (dataset.kind === 'pie') return <WSPieCharts dataset={dataset} />;
  if (dataset.kind === 'table') return <WSTable dataset={dataset} />;
  if (dataset.kind === 'map') return <WSMap dataset={dataset} />;
  if (dataset.kind === 'mixed') return <WSMixed dataset={dataset} />;
  if (dataset.kind === 'process') return <WSProcess dataset={dataset} />;

  const rows = dataset.categories.map((cat, i) => {
    const row: Record<string, string | number> = { category: cat };
    dataset.series.forEach((s) => { row[s.name] = s.values[i]; });
    return row;
  });
  const config: ChartConfig = Object.fromEntries(dataset.series.map((s) => [s.name, { label: s.name, color: s.color }]));
  const horizontal = dataset.kind === 'bar' && dataset.orientation === 'horizontal';
  // A horizontal chart needs one row of vertical room per category, so it
  // always sizes itself from the category count rather than a caller's
  // generic height prop (callers pass a fixed height tuned for the old,
  // single-row vertical layout, which would crush eight category rows).
  // Every existing vertical bar/line chart keeps its previous height
  // exactly as before.
  const resolvedHeight = horizontal ? dataset.categories.length * 44 + 40 : (height ?? 260);

  return (
    <div className="w-full space-y-2">
    <ChartContainer config={config} className="w-full" style={{ height: resolvedHeight }}>
      {dataset.kind === 'line' ? (
        <LineChart data={rows} margin={{ left: 4, right: 12, top: 8, bottom: 0 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="category" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis tickLine={false} axisLine={false} tickMargin={8} width={32} unit={dataset.unit.includes('%') ? '%' : undefined} />
          <ChartTooltip content={<ChartTooltipContent />} />
          {dataset.series.map((s) => (
            <Line key={s.name} type="monotone" dataKey={s.name} stroke={s.color} strokeWidth={2.5} dot={{ r: 3, fill: s.color }} />
          ))}
        </LineChart>
      ) : horizontal ? (
        <BarChart
          data={rows}
          layout="vertical"
          margin={{ left: 4, right: 16, top: 8, bottom: 0 }}
          barCategoryGap="20%"
        >
          <CartesianGrid horizontal={false} />
          <XAxis
            type="number"
            domain={dataset.axisDomain ?? [0, 'auto']}
            ticks={dataset.axisDomain && dataset.axisTickInterval
              ? Array.from({ length: Math.floor((dataset.axisDomain[1] - dataset.axisDomain[0]) / dataset.axisTickInterval) + 1 }, (_, i) => dataset.axisDomain![0] + i * dataset.axisTickInterval!)
              : undefined}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            unit={dataset.unit.includes('%') ? '%' : undefined}
          />
          <YAxis type="category" dataKey="category" tickLine={false} axisLine={false} tickMargin={8} width={132} />
          <ChartTooltip content={<ChartTooltipContent />} />
          {dataset.series.map((s) => (
            <Bar key={s.name} dataKey={s.name} fill={s.color} radius={[0, 4, 4, 0]} />
          ))}
        </BarChart>
      ) : (
        <BarChart data={rows} margin={{ left: 4, right: 12, top: 8, bottom: 0 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="category" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis tickLine={false} axisLine={false} tickMargin={8} width={32} />
          <ChartTooltip content={<ChartTooltipContent />} />
          {dataset.series.map((s) => (
            <Bar key={s.name} dataKey={s.name} fill={s.color} radius={[4, 4, 0, 0]} />
          ))}
        </BarChart>
      )}
    </ChartContainer>
    {/* With two or more series the reader must be able to tell which colour is which (e.g. 2010 vs 2023). */}
    {dataset.series.length > 1 && (
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5" role="list" aria-label="Legend" data-testid="chart-legend">
        {dataset.series.map((s) => (
          <span key={s.name} role="listitem" className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="size-2.5 shrink-0 rounded-sm" style={{ backgroundColor: s.color }} aria-hidden />
            {s.name}
          </span>
        ))}
      </div>
    )}
    </div>
  );
}

/**
 * One small pie per series, sharing one category→colour mapping and one
 * legend (Pie Chart Mastery Part 4: "do not create three charts with
 * different category colour mappings"). Each pie's own slice values are
 * read straight off its series — never recomputed — so a dataset whose
 * per-pie total isn't exactly 100 (a data error) is never silently
 * renormalised into looking correct.
 */
function WSPieCharts({ dataset }: { dataset: ChartDataset }) {
  const config: ChartConfig = Object.fromEntries(
    dataset.categories.map((cat, i) => [cat, { label: cat, color: CATEGORY_PALETTE[i % CATEGORY_PALETTE.length] }]),
  );
  // Up to 3 pies sit in one row; 4 or more go 2-per-row (a 2x2 grid for the
  // 4-pie case this lesson introduces) rather than squeezing into one row.
  const gridCols = dataset.series.length >= 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-3';
  return (
    <div className="w-full space-y-3">
      <div className={`grid gap-3 ${gridCols}`}>
        {dataset.series.map((s) => {
          const rows = dataset.categories.map((cat, i) => ({ category: cat, value: s.values[i] }));
          return (
            <div key={s.name} className="space-y-1.5">
              <p className="text-center text-sm font-medium">{s.name}</p>
              {/* Room around the pie for the outside % labels, which must never be cut off by the frame or the title. */}
              <ChartContainer config={config} className="mx-auto aspect-square w-full max-w-[260px] [&_.recharts-surface]:overflow-visible">
                <PieChart margin={{ top: 22, right: 30, bottom: 22, left: 30 }}>
                  <ChartTooltip content={<ChartTooltipContent nameKey="category" />} />
                  <Pie data={rows} dataKey="value" nameKey="category" outerRadius="62%" label={({ value }: { value: number }) => `${value}%`} labelLine>
                    {rows.map((r, i) => (
                      <Cell key={r.category} fill={CATEGORY_PALETTE[i % CATEGORY_PALETTE.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5" role="list" aria-label="Legend">
        {dataset.categories.map((cat, i) => (
          <span key={cat} role="listitem" className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: CATEGORY_PALETTE[i % CATEGORY_PALETTE.length] }} aria-hidden />
            {cat}
          </span>
        ))}
      </div>
      {/* Accessible text description: the same figures as the visual, for screen readers and the colour-independent record. */}
      <p className="sr-only">
        {dataset.title}.{' '}
        {dataset.series
          .map((s) => `${s.name}: ${dataset.categories.map((cat, i) => `${cat} ${s.values[i]}%`).join(', ')}.`)
          .join(' ')}
      </p>
    </div>
  );
}

/** One map panel's SVG body (shared by a single-map lesson and each side of a before/after lesson). */
function WSMapPanel({ title, sites, features }: { title: string; sites: MapSite[]; features: MapFeature[] }) {
  return (
    <svg viewBox="0 0 100 100" className="h-auto w-full" role="img" aria-labelledby={`map-title-${title}`}>
      <title id={`map-title-${title}`}>{title}</title>
      <rect x={0} y={0} width={100} height={100} className="fill-muted/20" />
      {features.map((f) => {
        const style = MAP_FEATURE_STYLE[f.kind] ?? {};
        if (f.kind === 'area' && f.rect) {
          return (
            <g key={f.id}>
              <rect x={f.rect.x} y={f.rect.y} width={f.rect.width} height={f.rect.height} fill={style.fill} stroke="none" />
              {f.label && (
                <text x={f.rect.x + f.rect.width / 2} y={f.rect.y + f.rect.height / 2} textAnchor="middle" fontSize={3.2} className="fill-muted-foreground">
                  {f.label}
                </text>
              )}
            </g>
          );
        }
        if (f.points && f.points.length > 1) {
          const d = f.points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
          return (
            <path key={f.id} d={d} fill="none" stroke={style.stroke} strokeDasharray={style.strokeDasharray} strokeWidth={1.4} strokeLinecap="round" />
          );
        }
        return null;
      })}
      {sites.map((s) => (
        <g key={s.id}>
          <circle cx={s.x} cy={s.y} r={3.2} className="fill-destructive stroke-background" strokeWidth={0.8} />
          <text x={s.x} y={s.y - 5} textAnchor="middle" fontSize={4} fontWeight={600} className="fill-foreground">
            {s.label}
          </text>
        </g>
      ))}
      {/* Compass rose, fixed top-right */}
      <g transform="translate(90,10)">
        <circle r={6} className="fill-background stroke-border" strokeWidth={0.6} />
        <path d="M 0 -5 L 1.6 0 L 0 5 L -1.6 0 Z" className="fill-muted-foreground" />
        <text y={-7.5} textAnchor="middle" fontSize={3.5} className="fill-muted-foreground">N</text>
      </g>
    </svg>
  );
}

/**
 * A MINO-drawn map diagram (never a copy of any copyrighted exam artwork) —
 * roads, railways, rivers and named areas as simple lines/rectangles on a
 * 0-100 percentage canvas, with labelled sites on top and a compass rose.
 * When `dataset.mapAfter` is set, renders two side-by-side panels (a
 * before/after map-change lesson) instead of one.
 */
function WSMap({ dataset }: { dataset: ChartDataset }) {
  const beforeSites = dataset.mapSites ?? [];
  const beforeFeatures = dataset.mapFeatures ?? [];
  const after = dataset.mapAfter;
  const describe = (sites: MapSite[]) => sites.map((s) => `${s.label}: ${s.description ?? ''}`).join(' ');

  if (after) {
    return (
      <div className="w-full space-y-2">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <p className="text-center text-sm font-medium">{dataset.mapBeforeLabel ?? 'Before'}</p>
            <div className="relative w-full overflow-hidden rounded-md border bg-card">
              <WSMapPanel title={`${dataset.title} — ${dataset.mapBeforeLabel ?? 'before'}`} sites={beforeSites} features={beforeFeatures} />
            </div>
          </div>
          <div className="space-y-1.5">
            <p className="text-center text-sm font-medium">{after.label}</p>
            <div className="relative w-full overflow-hidden rounded-md border bg-card">
              <WSMapPanel title={`${dataset.title} — ${after.label}`} sites={after.sites ?? []} features={after.features ?? []} />
            </div>
          </div>
        </div>
        <p className="sr-only">
          {dataset.title}. {dataset.mapBeforeLabel ?? 'Before'}: {describe(beforeSites)} {after.label}: {describe(after.sites ?? [])}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-2">
      <div className="relative w-full overflow-hidden rounded-md border bg-card">
        <WSMapPanel title={dataset.title} sites={beforeSites} features={beforeFeatures} />
      </div>
      <p className="sr-only">
        {dataset.title}. {describe(beforeSites)}
      </p>
    </div>
  );
}

/**
 * A Mixed Charts dataset: two or more sub-charts of different kinds shown
 * together as one Task 1 task (e.g. a bar chart of totals over time
 * alongside a pie chart of one year's breakdown). Stacked vertically, each
 * recursively rendered by WSChart itself, each with its own caption — a
 * student must read both as one combined story, not two separate charts.
 */
function WSMixed({ dataset }: { dataset: ChartDataset }) {
  const charts = dataset.mixedCharts ?? [];
  return (
    <div className="w-full space-y-4">
      {charts.map(({ label, dataset: sub }) => (
        <div key={sub.id} className="space-y-1.5 rounded-md border p-2">
          <p className="text-center text-sm font-medium">{label}</p>
          <WSChart dataset={sub} height={200} />
        </div>
      ))}
    </div>
  );
}

/**
 * A MINO-drawn process diagram (never a copy of any copyrighted exam
 * artwork) — numbered stages in a left-to-right flow, each with its own
 * label and short description, connected by arrows. When
 * `dataset.processCyclic` is set, the final stage links back to the first
 * (a natural cycle) instead of ending (a one-off manufacturing process).
 */
function WSProcess({ dataset }: { dataset: ChartDataset }) {
  const stages = [...(dataset.processStages ?? [])].sort((a, b) => a.order - b.order);
  return (
    <div className="w-full space-y-2">
      <div className="flex flex-wrap items-stretch justify-center gap-2">
        {stages.map((stage, i) => (
          <div key={stage.id} className="flex items-center gap-2">
            <div className="flex w-36 flex-col gap-0.5 rounded-md border bg-card p-2.5 text-center">
              <span className="text-xs font-semibold text-muted-foreground">Stage {stage.order}</span>
              <span className="text-sm font-medium">{stage.label}</span>
              {stage.description && <span className="text-xs text-muted-foreground">{stage.description}</span>}
            </div>
            {i < stages.length - 1 && <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />}
          </div>
        ))}
        {dataset.processCyclic && stages.length > 0 && (
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground" aria-hidden>
            <RotateCcw className="size-4 shrink-0" />
            <span>repeats from Stage 1</span>
          </div>
        )}
      </div>
      <p className="sr-only">
        {dataset.title}. {stages.map((s) => `Stage ${s.order}: ${s.label}${s.description ? ` — ${s.description}` : ''}.`).join(' ')}
        {dataset.processCyclic ? ' The process then repeats from Stage 1.' : ''}
      </p>
    </div>
  );
}

/**
 * A real IELTS Task 1 data table — never converted into a chart. Rows are
 * `dataset.series` (e.g. countries), columns are `dataset.categories`.
 * Plain semantic HTML (`<table>`/`<th scope>`), horizontally scrollable on
 * narrow screens rather than shrinking past readability, so it never causes
 * page-level sideways scroll at a 390px viewport.
 */
function WSTable({ dataset }: { dataset: ChartDataset }) {
  const cell = (row: ChartDataset['series'][number], i: number) =>
    `${dataset.plainNumberColumns?.includes(i) ? row.values[i] : row.values[i].toLocaleString('en-US')}${dataset.columnUnits?.[i] ?? dataset.unit}`;
  return (
    <div className="w-full space-y-1.5">
      {/* From the sm breakpoint up: the real table. On a phone it stays in the page for screen readers (sr-only) and the same
          figures are shown as one card per row, so nothing has to be scrolled sideways to be read. */}
      <div className="w-full overflow-x-auto rounded-md border max-sm:sr-only">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <caption className="sr-only">{dataset.title}</caption>
          <thead>
            <tr className="border-b bg-muted/40">
              <th scope="col" className="px-3 py-2 text-left font-medium text-muted-foreground">{dataset.rowHeader ?? 'Country'}</th>
              {dataset.categories.map((cat) => (
                <th key={cat} scope="col" className="px-3 py-2 text-right font-medium text-muted-foreground">{cat}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dataset.series.map((row) => (
              <tr key={row.name} className="border-b last:border-b-0">
                <th scope="row" className="px-3 py-2 text-left font-medium">{row.name}</th>
                {row.values.map((_, i) => (
                  <td key={dataset.categories[i]} className="px-3 py-2 text-right tabular-nums">{cell(row, i)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="space-y-2 sm:hidden" aria-hidden="true" data-testid="table-cards">
        {dataset.series.map((row) => (
          <div key={row.name} className="rounded-md border">
            <p className="border-b bg-muted/40 px-3 py-1.5 text-sm font-medium">
              <span className="text-muted-foreground">{dataset.rowHeader ?? 'Country'}: </span>
              {row.name}
            </p>
            <dl className="divide-y text-sm">
              {dataset.categories.map((cat, i) => (
                <div key={cat} className="flex items-baseline justify-between gap-3 px-3 py-1.5">
                  <dt className="min-w-0 text-muted-foreground">{cat}</dt>
                  <dd className="shrink-0 font-medium tabular-nums">{cell(row, i)}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
