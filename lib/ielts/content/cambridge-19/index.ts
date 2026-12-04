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
} from '../../model';
import test1Json from './test1.json';
import test2Json from './test2.json';
import test3Json from './test3.json';
import test4Json from './test4.json';

interface RawOption {
  key: string;
  text: string;
}

interface RawQuestion {
  id: string;
  number: number;
  prompt: string;
  answer?: string | string[];
  alternatives?: string[];
}

interface RawGroup {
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

interface RawTestJson {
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
    } else if (/sentence.*ending/i.test(g.instructions)) {
      type = 'matching-sentence-endings';
    } else if (g.options?.every((o) => /^Paragraph\s+[A-Z]$/i.test(o.text))) {
      type = 'matching-information';
    } else if (/summary/i.test(g.instructions)) {
      type = 'summary-completion';
    } else {
      type = 'matching-features';
    }

    const firstLine = g.context?.split('\n')[0]?.trim();
    const optionsTitle =
      firstLine && /^(Opinions|Reasons|Information|Location of books|List of (Experts|People))$/i.test(firstLine)
        ? firstLine
        : undefined;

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
      const type: QuestionType = /summary/i.test(g.instructions) ? 'summary-completion' : 'note-completion';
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

function buildTest(raw: RawTestJson, testNumber: 1 | 2 | 3 | 4): PracticeTest {
  const id = `cambridge-19-test-${testNumber}`;

  const listening: ObjectiveSection | undefined = raw.sections.listening
    ? {
        skill: 'listening',
        timeLimitMinutes: raw.sections.listening.minutes,
        parts: raw.sections.listening.listeningParts.map((lp): ObjectivePart => ({
          id: lp.id,
          number: lp.part,
          audio: {
            intro: `Cambridge IELTS 19 Academic, Test ${testNumber}, Listening Part ${lp.part}. Official MP3 tracks are not bundled yet.`,
            noun: 'recording',
            script: [
              {
                speaker: 'Notice',
                voice: 'female',
                accent: 'en-GB',
                text: `Cambridge IELTS 19 Academic, Test ${testNumber}, Listening Part ${lp.part}. Official audio tracks are not bundled with the book PDF.`,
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
          ...(t.imageSrc ? { image: { src: t.imageSrc, alt: `Cambridge IELTS 19 Test ${testNumber} Writing Task ${t.task}` } } : {}),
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
    bookId: 'cambridge-19',
    number: testNumber,
    title: `Cambridge IELTS 19 · Test ${testNumber}`,
    module: 'academic',
    source: 'Cambridge IELTS 19 Academic',
    sourceType: 'licensed-publisher',
    licenseStatus: 'licensed',
    dateAdded: '2026-12-04',
    sections: { listening, reading, writing, speaking },
  };
}

export const cambridge19Book: TestBook = {
  id: 'cambridge-19',
  series: 'cambridge',
  title: 'IELTS 19',
  edition: 19,
  order: 19,
  source: 'Cambridge IELTS 19 Academic',
  sourceType: 'licensed-publisher',
  licenseStatus: 'licensed',
  dateAdded: '2026-12-04',
  tests: [
    buildTest(test1Json as unknown as RawTestJson, 1),
    buildTest(test2Json as unknown as RawTestJson, 2),
    buildTest(test3Json as unknown as RawTestJson, 3),
    buildTest(test4Json as unknown as RawTestJson, 4),
  ],
};
