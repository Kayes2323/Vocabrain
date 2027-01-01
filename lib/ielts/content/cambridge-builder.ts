import type {
  ObjectivePart,
  ObjectiveSection,
  Option,
  PracticeTest,
  Question,
  QuestionGroup,
  QuestionType,
  SpeakingPart,
  SpeakingSection,
  TestBook,
  WordLimit,
  WritingSection,
  WritingTask,
} from '../model';
import { recordings } from '../cambridge-recordings';

export interface RawOption {
  key: string;
  text: string;
}

export interface RawQuestion {
  id: string;
  number: number;
  prompt: string;
  answer?: string | string[];
  alternatives?: string[];
}

export interface RawGroup {
  id: string;
  type: string;
  instructions: string;
  range: number[];
  options?: RawOption[];
  choices?: Record<string, RawOption[]>;
  context?: string;
  imageSrc?: string;
  imageAlt?: string;
  selectCount?: number;
  questions: RawQuestion[];
}

export interface RawTestJson {
  id: string;
  title: string;
  sections: {
    listening?: {
      minutes: number;
      listeningParts: { id: string; part: number; groups: RawGroup[] }[];
    };
    reading?: {
      minutes: number;
      passages: {
        id: string;
        title: string;
        subtitle?: string;
        paragraphs: { label?: string; text: string }[];
        groups: RawGroup[];
      }[];
    };
    writing?: {
      minutes: number;
      writingTasks: { id: string; task: 1 | 2; minWords: number; minutes: number; prompt: string; imageSrc?: string }[];
    };
    speaking?: {
      speakingParts: {
        id: string;
        part: 1 | 2 | 3;
        title: string;
        intro?: string;
        questions: string[];
        cueCard?: { topic: string; bullets: string[]; closing: string };
      }[];
    };
  };
}

function parseWordLimit(instructions: string): WordLimit | undefined {
  if (/ONE WORD AND\/OR A NUMBER/i.test(instructions)) return { words: 1, number: true };
  if (/ONE WORD ONLY/i.test(instructions)) return { words: 1 };
  if (/NO MORE THAN TWO WORDS AND\/OR A NUMBER/i.test(instructions)) return { words: 2, number: true };
  if (/NO MORE THAN TWO WORDS/i.test(instructions)) return { words: 2 };
  if (/NO MORE THAN THREE WORDS AND\/OR A NUMBER/i.test(instructions)) return { words: 3, number: true };
  if (/NO MORE THAN THREE WORDS/i.test(instructions)) return { words: 3 };
  return undefined;
}

function mapOptions(list?: RawOption[]): Option[] | undefined {
  return list?.map((o) => ({ id: o.key, text: o.text }));
}

function replaceNumberedBlanks(text: string, numbers: number[]): { replaced: string; found: number[] } {
  const numSet = new Set(numbers);
  const found: number[] = [];
  const replaced = text.replace(/\b(\d{1,2})\s*(?:_____+|\.{3,})/g, (full, digits) => {
    const n = Number(digits);
    if (!numSet.has(n)) return full;
    found.push(n);
    return `{{${n}}}`;
  });
  return { replaced, found };
}

function tryParseTable(context: string | undefined, numbers: number[]): { caption?: string; headers: string[]; rows: string[][] } | undefined {
  if (!context) return undefined;
  const lines = context.split('\n');
  const firstPipe = lines.findIndex((l) => l.trim().startsWith('|'));
  if (firstPipe === -1) return undefined;
  const tableLines = lines.slice(firstPipe).filter((l) => l.trim().startsWith('|'));
  if (tableLines.length < 3) return undefined;

  const parseRow = (line: string) =>
    line
      .trim()
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((cell) => cell.trim());

  const headers = parseRow(tableLines[0]);
  const dataLines = tableLines.slice(2); // skip separator | --- |
  const rows = dataLines.map((line) => {
    const cells = parseRow(line);
    while (cells.length < headers.length) cells.push('');
    return cells.slice(0, headers.length).map((c) => replaceNumberedBlanks(c, numbers).replaced);
  });

  const allFound = rows
    .flat()
    .flatMap((c) => [...c.matchAll(/\{\{(\d+)\}\}/g)].map((m) => Number(m[1])))
    .sort((a, b) => a - b);
  const expected = [...numbers].sort((a, b) => a - b);
  if (allFound.join() !== expected.join()) return undefined;

  const caption = lines.slice(0, firstPipe).join('\n').trim() || undefined;
  return { caption, headers, rows };
}

function mapGroup(g: RawGroup, skill: 'listening' | 'reading'): QuestionGroup {
  const numbers = g.questions.map((q) => q.number);
  const wordLimit = parseWordLimit(g.instructions);

  if (g.type === 'multiple-choice') {
    const questions: Question[] = g.questions.map((q) => ({
      id: q.id,
      number: q.number,
      prompt: q.prompt,
      options: mapOptions(g.choices?.[q.id]),
      answer: { accepted: [String(q.answer ?? '')] },
    }));
    return { id: g.id, type: 'multiple-choice', instructions: g.instructions, questions };
  }

  if (g.type === 'multiple-select') {
    const stemLine = g.instructions
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !/^Choose TWO/i.test(l) && !/^Write the correct/i.test(l))
      .join(' ');
    const stem = (g.context?.trim() || stemLine || g.questions[0]?.prompt.replace(/\s*\([^)]+\)\s*$/, '')).trim();
    const questions: Question[] = g.questions.map((q, idx) => {
      const arr = Array.isArray(q.answer) ? q.answer : [String(q.answer ?? '')];
      return {
        id: q.id,
        number: q.number,
        answer: { accepted: [arr[idx] ?? arr[0]] },
      };
    });
    return {
      id: g.id,
      type: 'multiple-choice-multi',
      instructions: g.instructions,
      choose: g.selectCount ?? g.questions.length,
      stem,
      options: mapOptions(g.options),
      questions,
    };
  }

  if (g.type === 'true-false-ng' || g.type === 'yes-no-ng') {
    const type: QuestionType = g.type === 'true-false-ng' ? 'true-false-not-given' : 'yes-no-not-given';
    return {
      id: g.id,
      type,
      instructions: g.instructions,
      questions: g.questions.map((q) => ({
        id: q.id,
        number: q.number,
        prompt: q.prompt,
        answer: { accepted: [String(q.answer ?? '')] },
      })),
    };
  }

  if (g.type === 'matching') {
    let type: QuestionType;
    if (skill === 'listening') {
      type = g.imageSrc ? 'plan-map-diagram-labelling' : 'matching';
    } else if (/heading/i.test(g.instructions)) {
      type = 'matching-headings';
    } else if (/sentence.*ending/i.test(g.instructions)) {
      type = 'matching-sentence-endings';
    } else if (g.options?.every((o) => /^(?:Paragraph|Section)\s+[A-Z]$/i.test(o.text))) {
      type = 'matching-information';
    } else if (/summary/i.test(g.instructions)) {
      type = 'summary-completion';
    } else {
      type = 'matching-features';
    }

    const trimmedContext = g.context?.trim();
    const optionsTitle =
      type !== 'summary-completion' && trimmedContext && !trimmedContext.includes('\n')
        ? trimmedContext
        : undefined;

    if (type === 'summary-completion' && trimmedContext) {
      const { replaced, found } = replaceNumberedBlanks(trimmedContext, numbers);
      const expected = [...numbers].sort((a, b) => a - b).join();
      if ([...found].sort((a, b) => a - b).join() === expected) {
        return {
          id: g.id,
          type,
          instructions: g.instructions,
          options: mapOptions(g.options),
          template: replaced,
          questions: g.questions.map((q) => ({
            id: q.id,
            number: q.number,
            prompt: q.prompt,
            answer: { accepted: [String(q.answer ?? '')] },
          })),
        };
      }
    }

    return {
      id: g.id,
      type,
      instructions: g.instructions,
      optionsTitle,
      options: mapOptions(g.options),
      ...(g.imageSrc ? { image: { src: g.imageSrc, alt: g.imageAlt ?? 'Diagram' } } : {}),
      questions: g.questions.map((q) => ({
        id: q.id,
        number: q.number,
        prompt: q.prompt,
        answer: { accepted: [String(q.answer ?? '')] },
      })),
    };
  }

  // completion
  const questions: Question[] = g.questions.map((q) => ({
    id: q.id,
    number: q.number,
    prompt: q.prompt,
    answer: {
      accepted: [String(q.answer ?? ''), ...(q.alternatives ?? [])].filter(Boolean),
    },
  }));

  const parsedTable = tryParseTable(g.context, numbers);
  if (parsedTable) {
    const instructions = parsedTable.caption ? `${g.instructions}\n\n${parsedTable.caption}` : g.instructions;
    return {
      id: g.id,
      type: 'table-completion',
      instructions,
      wordLimit,
      table: { headers: parsedTable.headers, rows: parsedTable.rows },
      questions,
    };
  }

  if (g.context) {
    const { replaced, found } = replaceNumberedBlanks(g.context, numbers);
    const expected = [...numbers].sort((a, b) => a - b).join();
    if ([...found].sort((a, b) => a - b).join() === expected) {
      const type: QuestionType = /flow-chart/i.test(g.instructions)
        ? 'flow-chart-completion'
        : /summary/i.test(g.instructions)
          ? 'summary-completion'
          : skill === 'listening' && /form/i.test(g.instructions)
            ? 'form-completion'
            : 'note-completion';
      return {
        id: g.id,
        type,
        instructions: g.instructions,
        wordLimit,
        template: replaced,
        questions,
      };
    }
  }

  return {
    id: g.id,
    type: 'sentence-completion',
    instructions: g.instructions,
    wordLimit,
    questions,
  };
}

function buildCambridgeTest(
  raw: RawTestJson,
  edition: number,
  testNumber: 1 | 2 | 3 | 4,
  dateAdded: string,
): PracticeTest {
  const bookId = `cambridge-${edition}`;
  const id = `${bookId}-test-${testNumber}`;

  const listening: ObjectiveSection | undefined = raw.sections.listening
    ? {
        skill: 'listening',
        timeLimitMinutes: Math.max(raw.sections.listening.minutes, Math.ceil((recordings[id]?.end ?? 0) / 60)),
        parts: raw.sections.listening.listeningParts.map((lp): ObjectivePart => ({
          id: lp.id,
          number: lp.part,
          audio: recordings[id] ? { externalRecording: true } : {
            intro: `Cambridge IELTS ${edition} Academic, Test ${testNumber}, Listening Part ${lp.part}. Official MP3 tracks are not bundled yet.`,
            noun: 'recording',
            script: [
              {
                speaker: 'Notice',
                voice: 'female',
                accent: 'en-GB',
                text: `Cambridge IELTS ${edition} Academic, Test ${testNumber}, Listening Part ${lp.part}. Official audio tracks are not bundled with the book PDF.`,
              },
            ],
          },
          groups: lp.groups.map((g) => mapGroup(g, 'listening')),
        })),
      }
    : undefined;

  const reading: ObjectiveSection | undefined = raw.sections.reading
    ? {
        skill: 'reading',
        timeLimitMinutes: raw.sections.reading.minutes,
        parts: raw.sections.reading.passages.map((p, idx): ObjectivePart => ({
          id: p.id,
          number: idx + 1,
          passage: {
            title: p.title,
            ...(p.subtitle ? { subtitle: p.subtitle } : {}),
            paragraphs: p.paragraphs.map((para, pIdx) =>
              para.label ? { id: para.label, text: para.text, labelled: true } : { id: String(pIdx + 1), text: para.text },
            ),
          },
          groups: p.groups.map((g) => mapGroup(g, 'reading')),
        })),
      }
    : undefined;

  const writing: WritingSection | undefined = raw.sections.writing
    ? {
        skill: 'writing',
        timeLimitMinutes: raw.sections.writing.minutes,
        tasks: raw.sections.writing.writingTasks.map((t): WritingTask => ({
          id: t.id,
          task: t.task,
          prompt: t.prompt,
          ...(t.imageSrc ? { image: { src: t.imageSrc, alt: `Cambridge IELTS ${edition} Test ${testNumber} Writing Task ${t.task}` } } : {}),
          minWords: t.minWords,
          suggestedMinutes: t.minutes,
        })),
      }
    : undefined;

  const speaking: SpeakingSection | undefined = raw.sections.speaking
    ? {
        skill: 'speaking',
        parts: raw.sections.speaking.speakingParts.map((sp): SpeakingPart => ({
          id: sp.id,
          part: sp.part,
          topic: sp.title.replace(/^Part\s+\d+:\s*/i, ''),
          questions: sp.questions,
          ...(sp.cueCard
            ? {
                cueCard: {
                  task: sp.cueCard.topic,
                  points: sp.cueCard.bullets,
                  closing: sp.cueCard.closing,
                },
                prepSeconds: 60,
                speakSeconds: 120,
              }
            : {}),
        })),
      }
    : undefined;

  return {
    id,
    bookId,
    number: testNumber,
    title: `Cambridge IELTS ${edition} · Test ${testNumber}`,
    module: 'academic',
    source: `Cambridge IELTS ${edition} Academic`,
    sourceType: 'licensed-publisher',
    licenseStatus: 'licensed',
    dateAdded,
    sections: { listening, reading, writing, speaking },
  };
}

/** Builds a Cambridge Academic TestBook from its four raw test JSON payloads. */
export function buildCambridgeBook(opts: {
  edition: number;
  dateAdded: string;
  tests: [RawTestJson, RawTestJson, RawTestJson, RawTestJson];
}): TestBook {
  const { edition, dateAdded, tests } = opts;
  return {
    id: `cambridge-${edition}`,
    series: 'cambridge',
    title: `IELTS ${edition}`,
    edition,
    order: edition,
    source: `Cambridge IELTS ${edition} Academic`,
    sourceType: 'licensed-publisher',
    licenseStatus: 'licensed',
    dateAdded,
    tests: tests.map((t, idx) => buildCambridgeTest(t, edition, (idx + 1) as 1 | 2 | 3 | 4, dateAdded)),
  };
}
