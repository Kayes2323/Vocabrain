// Mino Writing Studio — prototype data model.
//
// Everything here is content/state shape only; no network calls, no
// Firestore. The Studio runs entirely on mock data and local component
// state, per the prototype brief. Scores produced anywhere in this feature
// are indicative estimates for practice, never an official IELTS result.

export type TaskId = 'task1' | 'task2';

/**
 * Learner-facing text that may need a Bangla counterpart. A plain string
 * renders the same in every language — used for English sample sentences,
 * target vocabulary/phrases, IELTS prompts and quoted text that must never be
 * translated. Existing lesson content (a plain string) is still a valid
 * `L10n`, so nothing elsewhere has to change for this type to be introduced.
 */
export type L10n = string | { en: string; bn: string };

/** Resolves an `L10n` value for the given locale. A plain string is returned as-is for every locale. */
export function localize(locale: 'en' | 'bn', value: L10n): string {
  return typeof value === 'string' ? value : value[locale];
}

/** The four levels of the gradual-independence system (spec §13). */
export type IndependenceLevel = 1 | 2 | 3 | 4;

export const INDEPENDENCE_LABEL: Record<IndependenceLevel, string> = {
  1: 'Mino demonstrates',
  2: 'Mino guides',
  3: 'You write',
  4: 'Independent',
};

/** One row in a Task's module list (Dashboard/Academy overview). Static curriculum metadata only — a student's real completion is looked up separately from their profile. */
export interface ModuleSummary {
  id: string;
  number: number;
  title: L10n;
  description: L10n;
  /** If set, "Open" routes to this fully built lesson. Otherwise it opens a labelled content preview. */
  builtLessonId?: string;
}

/** One of the seven Task 1 visual-specific training areas (spec Module 7). */
export interface VisualTrainingArea {
  id: string;
  title: L10n;
  description: L10n;
  /**
   * LEGACY generic link (kept for the existing registry tests). It points at a general lesson that is shared with other
   * parts of the course, NOT at a chart-specific course, so navigation never reads it.
   */
  builtLessonId?: string;
  /**
   * The id of this chart type's OWN course lesson, once one is authored and registered in lib/writing-studio/lessons.
   * Unset = the chart-type screen shows an honest preview. Setting it is all the UI needs to start offering the course.
   * For a course with more than one lesson, this is always its first lesson (kept for the existing single-lesson
   * courses and tests); `courseLessonIds` is the authoritative, ordered list when a chart type has several.
   */
  courseLessonId?: string;
  /**
   * The ordered lesson ids of this chart type's course, when it has more than one. Omitted (or a single entry) for a
   * single-lesson course — the chart-type screen then falls back to `courseLessonId` alone, unchanged.
   */
  courseLessonIds?: string[];
}

export interface AcademyStats {
  task: TaskId;
  modulesTotal: number;
  lessonsCompleted: number;
  lessonsTotal: number;
  practiceSessions: number;
  mockTestsTaken: number;
  /** Finished lessons of this task that are not one of the core modules (e.g. the chart-type courses: Bar, Pie, Tables). */
  extraLessonsCompleted: number;
  currentLevel: IndependenceLevel;
  focusAreas: string[];
}

// ---------------------------------------------------------------- Charts

export interface ChartSeries {
  name: string;
  color: string;
  values: number[];
}

/** A single labelled point on a 'map' dataset (e.g. a proposed site). Coordinates are percentages (0-100) of the map canvas, so the SVG scales to any width. */
export interface MapSite {
  id: string;
  label: string;
  x: number;
  y: number;
  /** Plain description of what is at/near this point, used for the accessible text description. */
  description?: string;
}

/** A linear feature (road/railway/river) or an area feature (residential zone, town centre) on a 'map' dataset. */
export interface MapFeature {
  id: string;
  kind: 'road' | 'railway' | 'river' | 'area';
  label?: string;
  /** For 'road' | 'railway' | 'river': an ordered polyline, in the same 0-100 percentage space as MapSite coordinates. */
  points?: { x: number; y: number }[];
  /** For 'area': a rectangle in the same 0-100 percentage space. */
  rect?: { x: number; y: number; width: number; height: number };
}

/** One stage of a 'process' dataset (e.g. a step in a manufacturing or natural cycle). */
export interface ProcessStage {
  id: string;
  order: number;
  label: string;
  description?: string;
}

export interface ChartDataset {
  id: string;
  kind: 'line' | 'bar' | 'pie' | 'table' | 'map' | 'mixed' | 'process';
  title: string;
  unit: string;
  /** For 'mixed' only: two or more sub-charts of different kinds shown together as one Task 1 "mixed chart" task (e.g. a bar chart of totals over time alongside a pie chart of one year's breakdown). Rendered stacked, each with its own label, by recursively calling WSChart on each sub-dataset. */
  mixedCharts?: { label: string; dataset: ChartDataset }[];
  /** For 'process' only: the ordered stages of the process/diagram, in `order`. */
  processStages?: ProcessStage[];
  /** For 'process' only: true when the process loops back to its first stage (e.g. a natural cycle) rather than ending at the last stage (e.g. a one-off manufacturing process). */
  processCyclic?: boolean;
  /** For 'map' only: the labelled points (e.g. proposed sites) shown on the diagram. Becomes the "before" panel when `mapAfter` is also set (a before/after map-change lesson). */
  mapSites?: MapSite[];
  /** For 'map' only: roads, railways, rivers and named areas shown on the diagram. Becomes the "before" panel when `mapAfter` is also set. */
  mapFeatures?: MapFeature[];
  /** For 'map' only: the panel label shown above `mapSites`/`mapFeatures` when `mapAfter` is set (e.g. "2005"). Omitted when there is only one panel. */
  mapBeforeLabel?: string;
  /** For 'map' only: a second ("after") panel, rendered side-by-side with the first — for a map-change lesson (e.g. "before: 2005" vs "after: 2020"). Omitted for a single-map lesson. */
  mapAfter?: { label: string; sites?: MapSite[]; features?: MapFeature[] };
  /** For 'table': the column headers (the categories/variables measured). */
  categories: string[];
  /** For 'table': one series per ROW of the table (e.g. one per country) — series.name is the row label, series.values line up with `categories` as the columns. */
  series: ChartSeries[];
  /** For 'table' only, when columns measure different things (e.g. a percentage column next to a raw-count column). One entry per `categories` column, used in place of `unit` for that column. Omitted columns, or an omitted array, fall back to `unit` for every column — every existing table keeps rendering exactly as before. */
  columnUnits?: string[];
  /** For 'table' only: the header label for the row-name column (series.name). Defaults to 'Country' when omitted, so every existing table keeps rendering exactly as before. */
  rowHeader?: string;
  /** For 'table' only: zero-based `categories` column indices to render as a plain number (e.g. "1863"), never with a thousands separator — for a year or other value where grouping would misrepresent it. Omitted columns, or an omitted array, keep the existing toLocaleString formatting for every column. */
  plainNumberColumns?: number[];
  /** One honest line of context a student would be given with the real chart. */
  note?: string;
  /** Bar charts only. 'horizontal' draws bars left-to-right with categories on the Y-axis (the orientation of the original Cambridge chart this course's Lesson 03 reproduces). Omitted/'vertical' keeps every existing chart's current rendering unchanged. */
  orientation?: 'horizontal' | 'vertical';
  /** Bar charts only. Fixes the numeric axis domain/tick spacing instead of Recharts' automatic scale — needed when the source chart itself specifies a scale (e.g. 0-40% in 5-point steps). */
  axisDomain?: [number, number];
  axisTickInterval?: number;
}

export interface ChartBoardTask {
  id: string;
  order: number;
  prompt: L10n;
  /** Shown once the student checks their answer. Always the English model sentence being taught — never translated. */
  modelAnswer: string;
  /** Which part of a Task 1 response this feature belongs in. */
  belongsIn: 'introduction' | 'overview' | 'body';
  /**
   * What language the learner's answer is checked in. 'bn-or-en' (the default
   * when unset, for every pre-existing task) is a chart-understanding check:
   * Bangla, English, short or long — only the information matters. 'en' is an
   * IELTS writing-production check (an introduction/overview/paragraph
   * sentence): the answer must itself be the English sentence being taught.
   */
  requiredLanguage?: 'bn-or-en' | 'en';
  /** Other phrasings of `modelAnswer` the AI evaluator should also accept as correct. */
  acceptableAlternatives?: string[];
  /**
   * Extra, task-specific things a fully correct answer must get right (e.g.
   * "includes the location and year", "does not add unsupported information").
   * Optional — omitted for simple one-fact concept checks.
   */
  evaluationCriteria?: string[];
}

// ---------------------------------------------------------------- Idea board

export interface IdeaRung {
  id: string;
  order: number;
  prompt: string;
  hint: string;
  placeholder: string;
}

export interface IdeaBoardQuestion {
  id: string;
  prompt: string;
  questionType: 'agree-disagree' | 'discuss-both' | 'advantages-disadvantages' | 'problem-solution';
  ladder: IdeaRung[];
}

// ---------------------------------------------------------------- Lessons

export type MaterialBlock =
  /** `paragraphs` is teaching prose — translatable. */
  | { type: 'text'; paragraphs: L10n[] }
  /** `good`/`weak` are the literal English sample sentences being taught and are never translated; `note` is the surrounding explanation. */
  | { type: 'examples'; good: string; weak: string; note: L10n }
  /** `phrase` is the target English vocabulary/collocation (never translated); `use` explains it. */
  | { type: 'vocab'; items: { phrase: string; use: L10n }[] }
  | { type: 'chart-board'; dataset: ChartDataset; tasks: ChartBoardTask[] }
  | { type: 'idea-board'; question: IdeaBoardQuestion };

export type StepKind = 'intro' | 'explain' | 'demonstrate' | 'check' | 'guided' | 'independent' | 'review';

export interface CheckQuestion {
  prompt: L10n;
  /** The candidate answers. Left untranslated by default: most Task 1 checks test recognising/choosing correct IELTS English, so the options are the literal English skill being tested. */
  options: string[];
  correctIndex: number;
  explain: L10n;
}

export interface LessonStep {
  id: string;
  kind: StepKind;
  title: L10n;
  /** What Mino says for this step (Trainer Zone). */
  trainerMessage: L10n;
  hint?: L10n;
  material?: MaterialBlock;
  check?: CheckQuestion;
}

export interface FinalPrompt {
  title: L10n;
  instructions: L10n;
  minWords: number;
  /** Reference chart id, when the final task needs one rendered alongside the editor. */
  chartId?: string;
  /**
   * Set when this final task is a short, targeted skill drill (e.g. "Paraphrasing
   * accuracy for a Task 1 introduction") rather than a full Task 1/2 response.
   * When set, the Feedback Zone evaluates this named skill and avoids presenting
   * a number that looks like a full-task IELTS band.
   */
  skillFocus?: string;
  /**
   * Overrides deriveScope()'s word-count guess for which local checks apply,
   * for a final task that guess would misjudge (e.g. an introduction-only
   * task, which must not be checked for an overview sentence or figures —
   * those belong in later parts of a response). Leave unset for a normal
   * full/overview/paragraph task; deriveScope() infers it from minWords.
   */
  checkScope?: 'full' | 'overview-only' | 'paragraph-only' | 'introduction-only';
}

export interface Lesson {
  id: string;
  task: TaskId;
  moduleId: string;
  title: L10n;
  objective: L10n;
  estMinutes: number;
  steps: LessonStep[];
  finalPrompt: FinalPrompt;
}

// ---------------------------------------------------------------- Mistakes / progress

export interface MistakeCategory {
  id: string;
  label: string;
  occurrences: number;
  trend: 'up' | 'down' | 'flat';
  example: { quote: string; fix: string; why: string };
  relatedLessonId?: string;
}

export interface ProgressPoint {
  label: string;
  band: number;
}

// ---------------------------------------------------------------- Exam

export type ExamMode = 'task1' | 'task2' | 'full';

export interface ExamTaskContent {
  task: TaskId;
  title: string;
  instructions: string;
  prompt: string;
  minWords: number;
  minutes: number;
  chartId?: string;
}
