// Layer 2: Mino product knowledge. The app map is generated from the
// same registries the UI renders (lib/navigation.ts, the test library), so
// Mino can never call a planned feature available. Guides describe real flows
// and are checked against real routes in scripts/test-mino-knowledge.ts.
import { en } from '@/lib/i18n/locales/en';
import { BOOKS, testSkills } from '@/lib/ielts/content';
import { ABROAD_SECTION_GROUPS, IELTS_SECTIONS, IELTS_TOOLS, PRIMARY_NAV, type SectionDef } from '@/lib/navigation';
import { COUNTRY_GUIDES } from '@/lib/content/country-guides';
import { UNI_LAYERS } from '@/lib/content/university-layers';
import { getCountry } from '@/lib/content/countries';

export type FeatureStatus = 'AVAILABLE' | 'PLANNED';

const sectionCopy = en.sections as unknown as Record<string, { title: string; description: string }>;
const navCopy = en.nav as unknown as Record<string, string>;

/**
 * Country names for a registry keyed by country code, so the map can never
 * claim coverage the app does not actually have (or miss coverage it does).
 */
function countryNames(registry: Record<string, unknown>): string {
  return Object.keys(registry)
    .map((code) => getCountry(code)?.name ?? code)
    .sort((a, b) => a.localeCompare(b))
    .join(', ');
}

function sectionLine(s: SectionDef): string {
  const copy = sectionCopy[s.id];
  const status: FeatureStatus = s.status === 'available' ? 'AVAILABLE' : 'PLANNED';
  return `  - ${copy?.title ?? s.id} [${status}]${s.status === 'available' ? ` ${s.href}` : ''}: ${copy?.description ?? ''}`;
}

/** Compact always-on map of the app (roughly 300 tokens). */
export function appMapLayer(): string {
  const tabs = PRIMARY_NAV.map((n) => navCopy[n.labelKey.replace('nav.', '')] ?? n.labelKey).join(' · ');
  const tests = BOOKS.flatMap((b) => b.tests.flatMap((t) => testSkills(t).map((s) => `${t.title} (${s})`))).join(', ');
  return `APP MAP (Mino, current build). Main tabs: ${tabs}.
Home [AVAILABLE] /: goal, IELTS journey stage, Today's Learning (daily plan: Vocabulary Review → Reading → use a word in Writing → Speaking; "I only have 15 minutes" switches to a 15-minute plan), Mino's note.
IELTS [AVAILABLE] /ielts: target/estimate/weeks left, "Find your starting point" diagnostic, journey, and sections:
${[...IELTS_SECTIONS, ...IELTS_TOOLS].map(sectionLine).join('\n')}
  - Practice test library now: ${tests || 'none'}. Band estimates only for full 40-question sections.
Mino [AVAILABLE] /mino: your next 3 actions, chat, "what Mino knows about you".
Study Abroad [AVAILABLE] /abroad: journey, study-abroad profile, and:
${ABROAD_SECTION_GROUPS.flatMap((g) => g.sections).map(sectionLine).join('\n')}
  - Journey: 10 stages for ONE dream country (+ a shortlist); each country page (/abroad/countries/<code>) has 24 sections marked Verified / Partly verified / Not verified yet, and a 16-step roadmap (/abroad/countries/<code>/roadmap) the student ticks and dates.
  - Universities = the student's own list, plus researched university profiles (ranking, tuition, deadlines, entry requirements) for: ${countryNames(UNI_LAYERS) || 'none yet'}. Documents: readiness + general preparation guides; Visa: 12-part guide per country.
  - Country guides written from official government and university sources, each fact marked Verified / Partly verified / Not verified yet with its source and date: ${countryNames(COUNTRY_GUIDES) || 'none yet'}. Any other country, and anything not marked verified, is not confirmed.
Profile [AVAILABLE] /profile: language, IELTS goal, starting point, study-abroad goal, band calculator, sign in/out.
Not built yet (PLANNED): applications tracker, pre-departure checklist, SOP/CV builders, a separate mistake notebook (Foundation keeps your own mistakes per unit instead).`;
}

export interface AppGuide {
  id: string;
  status: FeatureStatus;
  title: string;
  /** Where the student goes, by tapping. */
  where: string;
  steps: string[];
  notes?: string[];
}

/** Real workflows in the current build. Every `where` route must exist. */
export const APP_GUIDES: AppGuide[] = [
  {
    id: 'reading-library',
    status: 'AVAILABLE',
    title: 'IELTS Reading Library (30 original passages with questions)',
    where: 'IELTS → Reading (/ielts/reading)',
    steps: [
      '30 original Mino passages in IELTS Academic style, not copied from any published test: 9 Foundation, 12 Intermediate, 9 Advanced. Topics include wildlife, agriculture, education, health and medicine, technology, culture, psychology, history, environment, economics, space, architecture, climate, archaeology, marine science and urban development.',
      'Every word in a passage can be tapped. Underlined key words show their meaning in THIS passage from the Mino lexicon (Bangla and English, example with its Bangla, word type, synonyms, tier Core / Useful / Advanced). Any other word: Mino shows a short loading animation and then, in a card on the same page, its Bangla meaning, a simple English meaning, part of speech, its meaning in this sentence and a short example. A word is explained once per passage and then reused (no repeated AI call). Nothing opens a separate dictionary page.',
      '"Save to Brain" saves the word to the same My Brain notebook and review schedule, with the passage sentence.',
      'Each passage has 10–17 IELTS-style questions (TRUE/FALSE/NOT GIVEN, YES/NO/NOT GIVEN, multiple choice, choose TWO, matching headings, matching information, matching names, sentence / summary / note / table completion, short answer). Answers save automatically; "Check answers" shows each answer with an explanation, in Bangla when the answer was wrong.',
      'Levels are a guide, never a lock: after 3 checked passages at a level the next level is suggested. There is no ranking or points; the result is simply how many answers were correct.',
      'Stuck on a sentence? The word card has "Ask Mino about this sentence". Mino then explains that sentence simply; Mino is not called for every word.',
    ],
  },
  {
    id: 'save-to-brain',
    status: 'AVAILABLE',
    title: 'Save to Brain (save a word while reading)',
    where: 'IELTS → Reading (/ielts/reading)',
    steps: [
      'Open a passage and read.',
      'Tap any word you don’t know: Mino shows its meaning in that sentence (Bangla and English), part of speech and a short example, on the same page.',
      'Tap "Save to Brain". The word is saved with the exact sentence where you met it and the passage as its source.',
      'Saved words appear in My Brain and come back in Review on a spaced schedule.',
    ],
  },
  {
    id: 'my-brain',
    status: 'AVAILABLE',
    title: 'My Brain (your vocabulary notebook)',
    where: 'Home → My Brain, or IELTS → Vocabulary → Open My Brain (/ielts/vocabulary/notebook)',
    steps: [
      'Top: stats (words, review today, learning, mastered), then Today\'s Recall with a Start Recall button, then My Vocabulary with filters All / Learning / Review / Mastered.',
      'Each word shows its part of speech, meaning and where it came from (e.g. the Reading passage).',
      'Open a word to see its sentence, meaning, synonyms, saved date, recall history and Writing/Speaking use.',
    ],
  },
  {
    id: 'reading-vocabulary',
    status: 'AVAILABLE',
    title: 'Reading Vocabulary (words from your reading)',
    where: 'Home → Reading Vocabulary (/ielts/vocabulary/reading)',
    steps: [
      'Lists the key words of the Reading passages the student has opened that are not in My Brain yet, with one-tap Save to My Brain, and the words already saved from reading ("In My Brain").',
      'A word is stored once: saving it again from Reading or from this page never makes a duplicate.',
    ],
  },
  {
    id: 'review',
    status: 'AVAILABLE',
    title: 'Today\'s Recall (active recall + spaced review)',
    where: 'My Brain → Start Recall, or Home → Today\'s Learning → Vocabulary Review (/review)',
    steps: [
      'Due words come back in a format that fits how well the student knows them: choose the meaning (new words), Bangla → type the English word, the word in its original or an example sentence, a similar word, and finally the student\'s own sentence.',
      'After a right answer the student can rate it Hard / Good / Easy (and Again when self-checking). The answer decides; the rating only tunes the next interval.',
      'Correct answers push the next review further away (1 → 3 → 7 → 14 → 30 → 60 days); misses bring the word back tomorrow, or in 4 hours after two misses in a row.',
      'Mastered needs many successful recalls over weeks plus using the word in Writing and Speaking; saving or one right answer never masters a word.',
    ],
  },
  {
    id: 'use-words',
    status: 'AVAILABLE',
    title: 'Use a saved word in Writing or Speaking',
    where: 'Home → Today\'s Learning (/practice/writing, /practice/speaking)',
    steps: [
      'Writing: write one sentence using a saved word; the app checks the word is used and the sentence is complete.',
      'Speaking: say a sentence with the word (voice or typed), with a prompt to answer.',
      'This is word-usage practice, not full IELTS Writing/Speaking tasks. Full Writing and Speaking tasks are in Practice Tests and Full Mock Test, and the Writing Studio gives estimated band feedback (an estimate, never an official IELTS score).',
    ],
  },
  {
    id: 'practice-tests',
    status: 'AVAILABLE',
    title: 'Practice Tests (computer-based IELTS practice)',
    where: 'IELTS → Practice Tests (/ielts/tests)',
    steps: [
      'Choose a test and skill, then Start. Timer, question navigator, flag for review, Review screen, Submit.',
      'Desktop: passage left, questions right. Mobile: Passage / Questions tabs.',
      'Answers save automatically; after a refresh you continue where you were. The timer pauses when you leave the page.',
      'Results: score, per passage, per question type, where to focus, and every answer with an explanation and the evidence sentence.',
    ],
    notes: ['The library has Mino practice tests with all four skills (Listening, Reading, Writing and Speaking); see also Full Mock Test. Scores and feedback are estimates. Not an official IELTS test.'],
  },
  {
    id: 'ielts-foundation',
    status: 'AVAILABLE',
    title: 'IELTS Foundation course (for beginners)',
    where: 'IELTS → IELTS Foundation (/ielts/foundation); check at /ielts/foundation/diagnostic',
    steps: [
      'Start with the Foundation check: 20 short questions (grammar incl. 3 tense items, vocabulary, sentences, a short reading, a little listening). Result: Strong / Developing / Needs Foundation, strong and weak areas, and an adaptive start: lessons the check proved are skipped (still open for review).',
      'The course has two levels. LEVEL 1 — Foundation Grammar: Module 1 Sentence Basics (9 lessons), Module 2 Tenses for IELTS (15 lessons), Module 3 Parts of Speech (see the parts-of-speech guide), Module 4 Articles (9 lessons), Module 5 Subject–Verb Agreement (9 lessons), Module 6 Prepositions (9 lessons), Module 7 Connectors (9 lessons), Module 8 Complex Sentences (9 lessons), Module 9 Punctuation & Capitalisation (9 lessons), Module 10 Common Errors to Fix (9 lessons), Module 11 Vocabulary Foundation (9 skill lessons + the daily word missions). LEVEL 2 — IELTS Basics: Module 1 What is IELTS?, Module 2 Understanding IELTS Listening, Module 3 Understanding IELTS Reading, Module 4 Understanding IELTS Writing and Module 5 Understanding IELTS Speaking (9 lessons + a Final Mastery Challenge each).',
      'Every lesson is open (no locks); the dashboard recommends one next step. An unfinished lesson resumes where the student left it, on any device.',
      'Tenses for IELTS (/ielts/foundation/tenses), 15 lessons in this order: Understanding Time, Present Simple, Present Continuous, Past Simple, Past Continuous, Present Perfect, Present Perfect Continuous, Past Perfect, Future Forms, Tense Comparisons (choosing by meaning), Common Tense Mistakes, Tenses in IELTS Writing, Tenses in IELTS Speaking, Mixed Practice (no tense hints), Review Test.',
      'Each tense lesson: a real situation first (hook) → discover the pattern → when to use it and when NOT to (with the reason Bangla speakers slip) → examples → IELTS use in Reading, Listening, Writing and Speaking → common mistakes → option practice → free recall with no options → error correction → mini challenge → a personal sentence Mino checks (with one follow-up question) → summary.',
      'Tenses Final Mastery Challenge at /ielts/foundation/challenge/tenses: 8 parts (identify the time, choose from context, correct the verb, free recall, explain, Reading & Listening, IELTS Writing, Speaking & building sentences), 24 adaptive questions (harder after correct answers, easier after misses). Report: overall %, by part, by tense, strongest and weakest tense, the student’s own mistakes, tenses to review, recommended practice, and "Ask Mino about my Tenses report". It is a Mino learning assessment, not an official IELTS score.',
      'Articles (/ielts/foundation/articles), 9 lessons in this order: a or an? (the sound decides), a / an: one of many, the: the one we both know, No article: talking in general, a / the / nothing by meaning, Article mistakes Bangla speakers make, Articles in IELTS Writing and Speaking, Mixed practice (no hints), Review Test. Same v2 lesson shape as Tenses, with a personal sentence Mino checks in every taught lesson. Concepts: article-a-an, article-a, article-the, article-zero (mastery and spaced review like tenses).',
      'Articles Final Mastery Challenge at /ielts/foundation/challenge/articles: 6 parts (a or an, one of many or the one, general or particular, free recall, fix the sentence, IELTS Writing & Speaking), 18 adaptive questions; report topic by topic with strongest/weakest, own mistakes, what to practise and "Ask Mino about my Articles report". A learning assessment, not an IELTS score. Article patterns: missing-article, general-the, a-an-sound, plus noun-count (a/an with uncountable nouns like advice, information).',
      'Subject–Verb Agreement (/ielts/foundation/agreement), 9 lessons in this order: One or more? The -s on the verb, Two subjects: and, or, nor, everyone, each, every and group nouns, Long subjects: find the real subject (of…, one of, who / which clauses), Amounts and numbers (the number of / a number of, percentages, there is / are, money and time), Agreement mistakes Bangla speakers make, Agreement in IELTS Writing and Speaking, Mixed practice: find and fix (no hints), Review Test. Same v2 lesson shape, with a personal sentence Mino checks in every taught lesson. Concepts: sva-basic, sva-compound, sva-indefinite, sva-long, sva-quantity.',
      'Subject–Verb Agreement Final Mastery Challenge at /ielts/foundation/challenge/agreement: 6 parts (one or more, two subjects, everyone / each / groups, long subjects, numbers and amounts, IELTS in action), 18 adaptive questions; report rule by rule with strongest/weakest, own mistakes and "Ask Mino about my report". A learning assessment, not an IELTS score. Agreement patterns: sv-agreement, sva-compound, sva-indefinite, sva-long-subject, sva-quantity.',
      'Prepositions (/ielts/foundation/prepositions), 9 lessons in this order: Time: in, on or at?, Time spans: for, since, during, by, until, Place: in, on or at?, Movement: to, into, through, across (arrive in / at, reach and go home with no preposition), Word partners (depend on, interested in, an effect on), Prepositions for data (by = change, to = new level, at = peak), Preposition mistakes Bangla speakers make, Prepositions in IELTS Writing and Speaking (no hints), Review Test. Concepts: prep-time, prep-duration, prep-place, prep-movement, prep-partner, prep-data.',
      'Prepositions Final Mastery Challenge at /ielts/foundation/challenge/prepositions: 6 parts (time, how long / since when, place and movement, word partners, data, IELTS in action), 18 adaptive questions; report topic by topic. A learning assessment, not an IELTS score. Preposition patterns: prep-time-words, prep-place-words, prep-word-partner, prep-data-words, prep-extra (extra or missing prepositions like discuss about, reach to), plus prep-choice from Parts of Speech.',
      'Connectors (/ielts/foundation/connectors), 9 lessons in this order: Adding ideas (also, in addition, moreover), Contrast (however, although, whereas, despite), Cause and result (because, due to, so, therefore), Examples, order and conclusions (for example, such as, finally, overall, in conclusion), Position and punctuation (conjunctions, subordinators, sentence connectors, prepositions; no comma splices), Natural linking (this / which, fewer connectors), Linking mistakes Bangla speakers make, Connectors in IELTS Writing and Speaking (no hints), Review Test. Concepts: conn-add, conn-contrast, conn-cause, conn-example, conn-grammar, conn-cohesion.',
      'Connectors Final Mastery Challenge at /ielts/foundation/challenge/connectors: 6 parts (adding, contrast, cause and result, examples and endings, position and punctuation, natural linking), 18 adaptive questions; report topic by topic. A learning assessment, not an IELTS score. Connector patterns: conn-meaning (logic), conn-double (although … but), conn-form (grammar and punctuation, comma splices), conn-fragment (a stand-alone Because …), plus conj-logic from Parts of Speech.',
      'Complex Sentences (/ielts/foundation/complex-sentences), 9 lessons in this order: Clauses (complete sentences, fragments and run-ons), Reason, contrast and purpose clauses (because, although, to, so that), Time and condition clauses (no will after when / if; If + past, would), Relative clauses (who, which, that, whose, where; no repeated pronoun), Relative clauses with and without commas (+ -ing / -ed shortened clauses), Noun clauses and indirect questions (statement word order, whether), Complex-sentence mistakes Bangla speakers make, Combining sentences for IELTS (no hints), Review Test. Concepts: cx-clause, cx-adverbial, cx-time-if, cx-relative, cx-relative-comma, cx-noun-clause.',
      'Complex Sentences Final Mastery Challenge at /ielts/foundation/challenge/complex-sentences: 6 parts (complete sentences, reason / contrast / purpose, time and condition, relative clauses, commas and shortened clauses, noun clauses and IELTS), 18 adaptive questions; report topic by topic. A learning assessment, not an IELTS score. Patterns: cx-fragment-runon, cx-comma, cx-clause-form, cx-clause-tense, cx-relative-form, cx-word-order.',
      'Punctuation & Capitalisation (/ielts/foundation/punctuation), 9 lessons in this order: Capital letters, Full stops and question marks (including indirect questions), Commas that help (lists, openings, , but / , so), Commas that break (comma splices, commas before verbs or that), Apostrophes (’s, s’, its / it’s, no apostrophe in plurals or decades), Colons, semicolons and paragraphs, Punctuation mistakes Bangla speakers make, Proofreading IELTS writing (no hints), Review Test. Capital-letter and end-mark questions are graded exactly (capitals and the final mark count). Concepts: pn-capital, pn-end, pn-comma, pn-comma-error, pn-apostrophe, pn-colon.',
      'Punctuation Final Mastery Challenge at /ielts/foundation/challenge/punctuation: 6 parts (capitals, ending sentences, helpful commas, wrong commas, apostrophes, colons / semicolons and IELTS proofreading), 18 adaptive questions; report topic by topic. A learning assessment, not an IELTS score. Patterns: pn-capitals, pn-end-mark, pn-run-on, pn-comma-use, pn-apostrophes, pn-colon-semi.',
      'Common Errors to Fix (/ielts/foundation/common-errors), 9 lessons in this order: Direct translation from Bangla (I agree, take an exam, take medicine, turn on the light, cousin), Uncountable nouns (information, advice, research, equipment, luggage, news; much / less), Singular and plural after numbers and quantifiers (two years, one of the …s, every + singular, a two-week course), Collocations (make / do / take / have, heavy rain, high price), Confusing word pairs (say / tell, lend / borrow, learn / teach, rise / raise, lose / miss), Repetition and natural phrasing (return back, discuss about, more better, the reason is that), Translation habits Bangla speakers bring (mixed), Fixing common errors in IELTS Writing and Speaking (no hints), Review Test. Concepts: ce-translation, ce-countable, ce-plural, ce-collocation, ce-word-pair, ce-natural.',
      'Common Errors Final Mastery Challenge at /ielts/foundation/challenge/common-errors: 6 parts (translated phrases, uncountable nouns, singular and plural, collocations, confusing word pairs, repetition), 18 adaptive questions; report topic by topic. A learning assessment, not an IELTS score. Patterns: ce-translation, ce-uncountable, ce-plural-form, ce-collocation-pair, ce-confused-pair, ce-redundant.',
      'Vocabulary Foundation (/ielts/foundation/vocabulary-foundation), 9 skill lessons in this order: Knowing a word (meaning, form, pattern: afford to, access to, benefit from), Guessing meaning from context and word parts (un-, re-, over-, under-, -less, -able), Synonyms and paraphrasing, Formal and informal words, Precise words instead of good / bad / thing / very, Using new words accurately (affect / effect, economic / economical, tone), Vocabulary habits Bangla speakers bring (mixed), Vocabulary in IELTS Writing and Speaking (no hints), Review Test. The module page links to the daily word missions (/ielts/vocabulary/foundation), which teach the course words and save them to the Brain. Concepts: voc-learn, voc-context, voc-paraphrase, voc-register, voc-precise, voc-use.',
      'Vocabulary Final Mastery Challenge at /ielts/foundation/challenge/vocabulary-foundation: 6 parts (word patterns, meaning from context, synonyms and paraphrasing, formal and informal, precise words, form / meaning / tone), 18 adaptive questions; report topic by topic. A learning assessment, not an IELTS score. Patterns: voc-word-pattern, voc-context-clue, voc-synonym-fit, voc-register-mix, voc-vague-word, voc-form-tone.',
      'What is IELTS? (/ielts/foundation/ielts-intro, LEVEL 2), 9 lessons in this order: IELTS Academic and General Training, The four skills and test timing, IELTS on computer, Band Scores and the overall score, How each skill is marked, Targets and official requirements, IELTS myths and facts, Your IELTS plan, Review Test. Facts only from the IELTS format and scoring cards; fees, dates, result times and institution requirements are always sent to official sources. Concepts: ib-versions, ib-format, ib-delivery, ib-bands, ib-marking, ib-plan.',
      'What is IELTS? Final Mastery Challenge at /ielts/foundation/challenge/ielts-intro: 6 parts (versions, skills and timing, IELTS on computer, Band Scores, marking, requirements and planning), 18 adaptive questions. A learning assessment, not an IELTS score. Patterns: ib-version-fact, ib-format-fact, ib-delivery-fact, ib-band-calc, ib-marking-fact, ib-requirement.',
      'Understanding IELTS Listening (/ielts/foundation/listening-foundation, LEVEL 2), 9 lessons in this order: How Listening works, Part 1 forms / spelling / numbers, Part 2 monologues / maps / plans, Part 3 academic discussions, Part 4 lectures and note completion, Question types and answer rules, Listening traps, A strategy for the whole test, Review Test. Lessons use short written transcripts; timed audio practice is in the Listening tests (planned). Concepts: ls-format, ls-part1, ls-part2, ls-part3, ls-part4, ls-rules.',
      'Listening Final Mastery Challenge at /ielts/foundation/challenge/listening-foundation: 6 parts (how Listening works, Part 1 details, Part 2 maps, Part 3 opinions, Part 4 lectures, answer rules), 18 adaptive questions. A learning assessment, not an IELTS score. Patterns: ls-format-fact, ls-spelling-number, ls-distractor, ls-map-language, ls-opinion, ls-signpost, ls-answer-rules.',
      'Understanding IELTS Reading (/ielts/foundation/reading-foundation, LEVEL 2), 9 lessons in this order: Skimming and scanning, Keywords and paraphrasing, True / False / Not Given, Matching Headings, Multiple choice and matching, Completion tasks and time management, Reading traps, A strategy for a whole passage, Review Test. Short original passages. Concepts: rd-skim, rd-paraphrase, rd-tfng, rd-headings, rd-choice, rd-completion.',
      'Reading Final Mastery Challenge at /ielts/foundation/challenge/reading-foundation: 6 parts (skimming and scanning, paraphrasing, True / False / Not Given, headings, multiple choice and matching, completion and timing), 18 adaptive questions. A learning assessment, not an IELTS score. Patterns: rd-skim-scan, rd-paraphrase-match, rd-tfng-logic, rd-main-idea, rd-option-elimination, rd-word-limit.',
      'Understanding IELTS Writing (/ielts/foundation/writing-foundation, LEVEL 2), 9 lessons in this order: How Writing works and is marked, Task 1 introduction and overview, Task 1 describing and comparing data, Task 2 understanding the question, Task 2 paragraphs that develop ideas, Coherence cohesion and word choice, Writing traps, A plan for the whole hour, Review Test. Task 1 uses example tables with invented numbers. Concepts: wr-format, wr-task1, wr-data, wr-task2, wr-paragraph, wr-cohesion. Full timed Task 1 + Task 2 practice with estimated bands is in the Writing practice test (/ielts/tests), not in these lessons.',
      'Writing Final Mastery Challenge at /ielts/foundation/challenge/writing-foundation: 6 parts (how Writing works, Task 1 overview, describing data, Task 2 questions, paragraphs, cohesion and words), 18 adaptive questions. A learning assessment, not an IELTS score. Patterns: wr-format-fact, wr-overview, wr-data-language, wr-task-response, wr-paragraph-unit, wr-cohesion-word.',
      'Understanding IELTS Speaking (/ielts/foundation/speaking-foundation, LEVEL 2), 9 lessons in this order: How Speaking works and is marked, Part 1 answer and extend, Part 2 the long turn, Part 3 opinions comparing speculating, Fluency and natural spoken language, Pronunciation being easy to understand, Speaking traps, A plan for the whole test, Review Test. Students write what they would say; spoken practice with feedback is the Speaking practice test (/ielts/tests). Concepts: sp-format, sp-part1, sp-part2, sp-part3, sp-fluency, sp-pron.',
      'Speaking Final Mastery Challenge at /ielts/foundation/challenge/speaking-foundation: 6 parts (how Speaking works, Part 1, Part 2, Part 3, fluency and natural language, pronunciation), 18 adaptive questions. A learning assessment, not an IELTS score. Patterns: sp-format-fact, sp-extend, sp-long-turn, sp-discussion, sp-natural, sp-pronunciation.',
      'Tense mistakes are tracked as named patterns (past-vs-perfect = Past Simple or Present Perfect, simple-vs-continuous, tense-time = the time word decides the tense, plus verb-form and sv-agreement). 3 in 14 days opens a 5-question fix at /ielts/foundation/fix/<pattern>.',
      'Spaced review: after a lesson the concept comes back the same day, then after 1, 3, 7, 14 and 30 days (a miss brings it back tomorrow). Mastery needs recognition, recall, application (a correct personal sentence) and 2 passed spaced reviews — not just finishing the lesson.',
      'Every wrong answer is stored. 3+ mistakes on one topic in 14 days → a 5-minute review (key points + 5 questions, a retest that includes missed questions) at /ielts/foundation/review/<topic>. Module quiz at /ielts/foundation/quiz/<module> after finishing lessons.',
      'The Foundation dashboard shows one next step, Mino’s reason, today’s goal (lessons + practice questions) and a short daily plan.',
    ],
    notes: [
      'Only the modules named above as having lessons are available; never invent other modules, dates or links. Vocabulary Foundation is available in its own section (see the vocabulary-foundation guide).',
      'For the student’s grammar performance use the snapshot or getFoundationProgress. Never invent scores, counts or mistakes.',
    ],
  },
  {
    id: 'parts-of-speech',
    status: 'AVAILABLE',
    title: 'Parts of Speech (Foundation module 3)',
    where: 'IELTS → IELTS Foundation → Parts of Speech (/ielts/foundation/parts-of-speech)',
    steps: [
      '12 units in a recommended order (all open): Noun, Verb, Adjective, Adverb, Word Forms & Families, Pronoun, Preposition, Conjunction, Interjection, Parts of Speech in IELTS, Common Mistakes Lab, Final Mastery Challenge.',
      'Written now (49 lessons): Noun (What is a noun?, Countable or uncountable?, Noun mistakes to stop making, Nouns in IELTS), Verb (What is a verb?, Main and helping verbs, Verb forms, Common verb mistakes, Verbs in IELTS), Adjective (What is an adjective?, Comparing things, -ed or -ing?, Adjectives in IELTS), Adverb (What is an adverb?, Adjective or adverb?, Where adverbs go, Adverbs in IELTS), Word Forms (The gap tells you the form, Endings that show the job, Word families, Opposites with prefixes, Word forms in IELTS), Pronoun (What pronouns do, Possessives and -self, What does "it" refer to?), Preposition (What prepositions do, Words that need a partner, Prepositions for data), Conjunction (Joining words; because, although, while, if; although, however, despite), Interjection (Oh, well, wow). Parts of Speech in IELTS (9: Reading: understand words you don’t know; Reading: predict the gap; Listening: predict the answer; Writing: the word that breaks the sentence; Building an academic sentence; Speaking: upgrade your answer; Word-form clues; Grammar + vocabulary: words that go together; IELTS application challenge), Common Mistakes Lab (8 repair stations: noun, verb, pronoun, adjective/adverb, preposition, conjunction, word form, subject–verb; each repair = tap the wrong word, type the fix, say why; plus "Your own mistakes first" with the student’s recent wrong questions at /ielts/foundation/parts-of-speech/lab/mine), Final Mastery Challenge (/ielts/foundation/parts-of-speech/final: 10 parts A–J, 30 adaptive questions, many without options; report by part and by word job; a practice result, never an IELTS band).',
      'Each unit with a finished lesson has a unit check: 8 questions from the finished lessons (recent mistakes first) at /ielts/foundation/parts-of-speech/<unit>/check; it counts as a spaced review of that unit.',
      'Each lesson: a real situation → tag the words (the student gives each word its job before any rule) → simple explanation → examples → IELTS use → common mistakes → guided practice → practice without options → mini challenge (incl. "why" and spot-and-fix) → own sentence checked by Mino → remember.',
      'Every wrong answer records the job that was needed and the job the student chose, and named patterns (subject–verb agreement, verb form after helping verbs, countable nouns, pronoun forms, preposition choice, linking-word logic). The same pattern 3 times in 14 days (or twice in a row) opens it: the dashboard offers a 2-minute, 5-question fix (link: ielts/foundation/fix/<expected>><chosen> or ielts/foundation/fix/<pattern>, e.g. adjective>adverb, sv-agreement); passing it (80%+) closes the pattern until the mistake returns. After the fix: what was confused, why it happens, how to recognise it, how to avoid it.',
      'Unit status comes from answers: New, Learning, Practising, Needs review, Mastered (recognition, recall, a correct own sentence and 2 passed spaced reviews).',
    ],
    notes: ['Use the snapshot lines "Parts of Speech" and "Open Parts of Speech pattern" for the student’s real status and mistakes. Quote their own wrong sentence when explaining; never invent counts.'],
  },
  {
    id: 'vocabulary-foundation',
    status: 'AVAILABLE',
    title: 'Vocabulary Foundation (daily word mission)',
    where: 'IELTS → Vocabulary → Vocabulary Foundation (/ielts/vocabulary/foundation), also linked from the Foundation Module 11 page as "Daily word missions"; mission at /ielts/vocabulary/foundation/mission',
    steps: [
      'Today’s mission (about 15 minutes): 5 new words, 10 free-recall questions, 2 sentence challenges, plus up to 5 due review words.',
      'Each word: meet it in a sentence → guess the meaning from context → meaning, pronunciation, examples, collocations, synonyms (with traps), word family, IELTS use revealed step by step → Save to Brain.',
      'Then free recall without options (a clue after a first miss), a sentence with the word that Mino checks (a rule-based quick check if Mino is busy), and spaced reviews in /review.',
      'First set: significant, decline, benefit, impact, access, contribute, sustainable, crucial, consequence, afford.',
    ],
    notes: ['Saved words live in My Brain (/ielts/vocabulary/notebook). Use the snapshot / getVocabulary for the student’s real word data; never invent counts.'],
  },
  {
    id: 'starting-point',
    status: 'AVAILABLE',
    title: 'Find your starting point (diagnostic)',
    where: 'IELTS → Find your starting point (/ielts/diagnostic)',
    steps: [
      'About 5 minutes of "can you do this?" statements for each skill.',
      'Gives an estimated band per skill and your biggest opportunity. It is a self-assessment estimate, not a test score.',
    ],
  },
  {
    id: 'daily-plan',
    status: 'AVAILABLE',
    title: "Today's Learning (daily plan)",
    where: 'Home (/)',
    steps: [
      'Up to four tasks: Vocabulary Review, Reading, Writing (use a word), Speaking (use a word). Tasks tick themselves when you finish the activity.',
      '"I only have 15 minutes" switches to a 15-minute plan. After 3+ days away, a lighter catch-up plan appears.',
    ],
  },
  {
    id: 'study-plan',
    status: 'AVAILABLE',
    title: 'My IELTS Plan (7–90 days or until the test)',
    where: 'IELTS → My IELTS Plan (/ielts/plan)',
    steps: [
      'Pick 7, 14, 30, 60 or 90 days, or "Until test" when a test date is set.',
      'Shows minutes a day, where the time goes and why (gap to target, weak test areas, due words), phases, and each day’s tasks with links.',
      'Built from your data; it changes when your goal, study time or results change. Missing data is listed as assumptions.',
    ],
  },
  {
    id: 'goals',
    status: 'AVAILABLE',
    title: 'Change goal, target band, test date or study time',
    where: 'Profile → IELTS goal (/setup/ielts); Study abroad goal (/setup/abroad)',
    steps: ['Update any answer; the plan and Mino use it straight away.'],
  },
  {
    id: 'band-calculator',
    status: 'AVAILABLE',
    title: 'Band Score calculator',
    where: 'IELTS → Band Score calculator (/ielts/band-calculator)',
    steps: ['Enter four skill bands to see the overall band (average rounded to the nearest half band).'],
  },
  {
    id: 'countries',
    status: 'AVAILABLE',
    title: 'Country Explorer',
    where: 'Study Abroad → Country Explorer (/abroad/countries)',
    steps: ['Browse destinations and add preferred countries to your study-abroad profile.'],
    notes: ['No tuition, visa or requirement figures yet; they will only appear with an official source and a date.'],
  },
  {
    id: 'country-match',
    status: 'AVAILABLE',
    title: 'Country Match (find destinations that fit you)',
    where: 'Study Abroad → Country Match (/abroad/country-match)',
    steps: [
      'Choose up to 3 priorities (e.g. post-study work, affordability, career), optionally countries you like and a yearly living budget.',
      'See destinations compared on those priorities using only official, dated information, with a fit score, how much of your priorities could be checked, and links to the official pages.',
      'Your budget is compared only with official figures in the same currency; nothing is converted. Priorities without verified data are listed as not verified yet.',
    ],
  },
  {
    id: 'progress',
    status: 'AVAILABLE',
    title: 'Progress dashboard',
    where: 'IELTS → Progress (/ielts/progress)',
    steps: [
      'Counted from your real activity only: Foundation lessons done, words in My Brain and their stage, reading passages checked, and the tests you have submitted.',
      'Your latest score per test also shows in IELTS → Practice Tests, and per-word progress in My Brain.',
    ],
    notes: ['A separate mistake notebook does not exist; Foundation keeps your own mistakes per unit instead.'],
  },
  {
    id: 'listening',
    status: 'AVAILABLE',
    title: 'Listening practice',
    where: 'IELTS → Listening (/ielts/practice/listening)',
    steps: [
      'Opens the listening practice hub: the listening sections of the practice tests, plus the words you saved from them.',
      'Full listening sections with band estimates live in IELTS → Practice Tests (/ielts/tests).',
      'In all of these Mock Tests every Part are real recordings: a narrator announces each part and each set of questions, there is half a minute of silence to read the questions, a short break before the second set (Parts 1, 2 and 3), and half a minute at the end to check answers. Voices: British for the conversations in Parts 1 and 3 and the lecture in Part 4, an Australian guide in Part 2. Each part plays once, like the real test.',
    ],
  },
  {
    id: 'full-mock-test',
    status: 'AVAILABLE',
    title: 'Full Mock Test (all four skills, exam-day order)',
    where: 'IELTS → Full Mock Test (/ielts/full-mock-test)',
    steps: [
      'Mino Academic Mock Tests 1 to 7 and 9 to 22 each have all four skills in exam-day order: Listening, Reading, Writing, then Speaking, about 2 hours 45 minutes in total. The start button always opens the next section, and after each section a Next button leads on to the following one.',
      'Exam conditions: Listening is four narrated recordings played once with no pause or replay; Reading and Writing each run on one timer and submit themselves when time is up, and in both Listening and Reading you can select any text (the passage in Reading, and the questions in Listening and Reading) with the mouse or a finger, or right-click it, and choose Highlight, Notes or Clear, as in the real computer-delivered test: click highlighted text to clear it and click a note to read, edit or delete it (highlights and notes are kept if you refresh); Speaking is the voice examiner.',
      'Listening and Reading can also be taken one part at a time: when you open a test from the Practice Tests list a pop-up asks whether you want the Full test (exam conditions: timer, recording plays once, no pause) or One part at a time (your own pace: no countdown, pause, go back or forward ten seconds, drag to any point, skip the reading time and jump to any part, or move between passages). A Full Mock Test always runs as the exam, and practice-mode attempts are not counted in the Full Mock result. Results come as a Mino practice result sheet in the style of an IELTS online score page: candidate and date, a card for each of the four module bands with its CEFR level, an overall band card, and then Your scores explained, a plain-language description of what each band means in that skill. A student who sat only one module sees just that module, with the others shown as Not taken, and the overall band appears only when all four are done. The sheet can be printed or saved as PDF. It is practice only, not an official IELTS score, and has no test number or verification code.',
    ],
  },
  {
    id: 'writing-test',
    status: 'AVAILABLE',
    title: 'Writing test with Mino feedback (Task 1 + Task 2)',
    where: 'IELTS → Practice Tests → Practice Test 1 · Writing (/ielts/tests)',
    steps: [
      'Task 1 (data table, 150+ words) and Task 2 (essay, 250+ words); switch tasks with the tabs.',
      'Live word count, a 60-minute timer that pauses when you leave, and automatic saving (a refresh continues where you were).',
      'After Submit, Mino gives practice feedback for each task on the four criteria with an estimated band, strengths, mistakes with fixes, better sentences, useful vocabulary and next steps. Task 2 counts double. It is an estimate, never an official score.',
    ],
  },
  {
    id: 'speaking-test',
    status: 'AVAILABLE',
    title: 'Speaking test with Mino feedback (Part 1–3)',
    where: 'IELTS → Practice Tests → Practice Test 1 · Speaking (/ielts/tests)',
    steps: [
      'Real examiner mode (the default in Chrome and Edge): a voice asks every question aloud, the microphone opens by itself and your answer ends when you stop talking, then the next question follows. There is nothing to tap between questions. Part 1 short questions, Part 2 a cue card with 1 minute to prepare (notes allowed) and up to 2 minutes to talk, then Part 3 discussion questions. You choose the accent and voice of the examiner on the start screen (British, Indian or Australian, male or female); tapping a name plays a sample, and the same voice asks every question. Before it starts you test your microphone by saying one sentence and seeing what Mino heard; the test only starts once your voice is coming through. While you answer, the screen shows what Mino hears. If two answers in a row are not picked up, the test pauses and offers to re-check the microphone or to carry on by typing; it never finishes a test nobody heard. On phones use Chrome, and turn off any Bluetooth headset. Leaving saves your place and you can continue later.',
      'If the browser cannot speak, listen and use speech-to-text, or you choose "Tap each question" on the start screen, you read each question on screen and start and stop each answer yourself, and you can play back and correct the transcript.',
      'Your browser turns speech into text for Mino; no recording is kept or uploaded. If nothing is heard at all, the test is not submitted and you can try again.',
      'Mino then estimates Fluency & Coherence, Lexical Resource and Grammatical Range & Accuracy from the transcript. Pronunciation is not scored because it can’t be judged from text.',
    ],
  },
  {
    id: 'abroad-journey',
    status: 'AVAILABLE',
    title: 'Study Abroad journey, dream country and country roadmap',
    where: 'Study Abroad (/abroad); a country page → Build my plan / Open my roadmap',
    steps: [
      'Pick one dream country (on its country page or Study Abroad home); others stay on your shortlist.',
      'The journey shows 10 stages (Discover → Prepare to travel) with your current stage and what needs attention.',
      'Each country has a 16-step roadmap: tick steps, set your own target dates; a close or missed date is flagged.',
    ],
  },
  {
    id: 'abroad-universities',
    status: 'AVAILABLE',
    title: 'University shortlist',
    where: 'Study Abroad → Universities (/abroad/universities), Study profile (/abroad/profile)',
    steps: [
      'Add universities you are considering (name, program, official website), mark each ambitious / good match / safer, and track its status (interested → shortlisted → applied → offer…).',
      'Filter reviewed programs by study language, public/private, city and scholarship; filters start from your study profile and you can change them.',
      'Compare up to three entries side by side (/abroad/universities/compare) — facts only, no winner.',
      'Your study profile (/abroad/profile): language, TOPIK, result, preferences, budget — all optional, edit or remove any time.',
    ],
    notes: ['No verified university or program profiles yet: requirements and fees must be checked on each university’s official website. No rankings.'],
  },
  {
    id: 'abroad-deadlines',
    status: 'AVAILABLE',
    title: 'Deadlines',
    where: 'Study Abroad → Deadlines (/abroad/deadlines)',
    steps: ['See your own dates, roadmap target dates and your IELTS test date by This week / This month / Later; add a date from an official page; mark it done.'],
  },
  {
    id: 'abroad-documents',
    status: 'AVAILABLE',
    title: 'Documents (CV, SOP, recommendation letters, transcripts…)',
    where: 'Study Abroad → Documents (/abroad/documents)',
    steps: [
      'See the documents your route needs (country, pathway, visa, chosen universities/programs/scholarships), each with why / who asks / when / where and the official requirement when verified.',
      'Set each to Not started / In progress / Ready and add your own valid-until date (past it → Needs update). Roadmap steps link straight to their documents.',
    ],
  },
  {
    id: 'abroad-scholarships-visa',
    status: 'AVAILABLE',
    title: 'Scholarships, student visa guide and country comparison',
    where: 'Study Abroad → Scholarships (/abroad/scholarships), Visa (/abroad/visa), Compare (/abroad/compare)',
    steps: ['Scholarships and visa parts appear only with an official source and date; everything else is marked not verified yet. Compare puts up to three countries side by side.'],
  },
  {
    id: 'abroad-cost',
    status: 'AVAILABLE',
    title: 'Cost planner (How much might I need?)',
    where: 'Study Abroad → Money → Cost (/abroad/cost)',
    steps: [
      'Per group (tuition, living, visa & application, accommodation, other) see OFFICIAL figures (sourced), ESTIMATES (low/typical/high, labelled) and YOUR BUDGET — never mixed.',
      'Enter your own tuition budget, monthly living budget and total money; the planning view shows the estimated total, your money and the difference when currencies match. No currency conversion, no affordability verdict.',
    ],
    notes: ['No official costs or estimates are verified for most countries yet; the page says so.'],
  },
  {
    id: 'study-abroad-tools',
    status: 'PLANNED',
    title: 'Applications tracker, pre-departure checklist, SOP/CV builders',
    where: 'Not in the app yet',
    steps: ['Mino can explain general concepts (what an SOP is, how intakes work) but not current fees, deadlines or rules.'],
  },
];

export function findGuide(topic: string): AppGuide[] {
  const q = topic.toLowerCase();
  const words = q.split(/[^a-z0-9]+/).filter((w) => w.length > 2);
  const scored = APP_GUIDES.map((g) => {
    const hay = `${g.id} ${g.title} ${g.where} ${g.steps.join(' ')}`.toLowerCase();
    // A word in the title or id outranks one buried in the steps, so a guide named for the question wins ties.
    const head = `${g.id} ${g.title}`.toLowerCase();
    return { g, score: (hay.includes(q) ? 5 : 0) + words.filter((w) => hay.includes(w)).length + words.filter((w) => head.includes(w)).length };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, 2).map((x) => x.g);
}
