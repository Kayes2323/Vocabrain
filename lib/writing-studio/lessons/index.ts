import type { Lesson } from '../types';
import { overviewWritingLesson } from './overview-writing';
import { ideaDevelopmentLesson } from './idea-development';
import { task1UnderstandingLesson } from './task1-understanding';
import { visualInformationLesson } from './visual-information';
import { task1IntroductionLesson } from './task1-introduction';
import { bodyParagraphsLesson } from './body-paragraphs';
import { task1VocabGrammarLesson } from './task1-vocab-grammar';
import { task1FullPracticeLesson } from './task1-full-practice';
import { task1CompleteWritingLesson } from './task1-complete-writing';
import { task2UnderstandingLesson } from './task2-understanding';
import { questionTypesLesson } from './question-types';
import { questionAnalysisLesson } from './question-analysis';
import { ideaGenerationLesson } from './idea-generation';
import { introConclusionLesson } from './intro-conclusion';
import { task2VocabGrammarLesson } from './task2-vocab-grammar';
import { task2FullPracticeLesson } from './task2-full-practice';
import { highLevelWritingLesson } from './high-level-writing';
import { lineGraphMasteryLesson } from './line-graph-mastery';
import { barChartMasteryLesson } from './bar-chart-mastery';
import { barChartMasteryLesson2 } from './bar-chart-mastery-2';
import { barChartMasteryLesson3 } from './bar-chart-mastery-3';
import { pieChartMasteryLesson } from './pie-chart-mastery';
import { pieChartMasteryLesson2 } from './pie-chart-mastery-2';
import { pieChartMasteryLesson3 } from './pie-chart-mastery-3';
import { tableMasteryLesson } from './table-mastery';
import { tableMasteryLesson2 } from './table-mastery-2';
import { tableMasteryLesson3 } from './table-mastery-3';
import { tableMasteryLesson4 } from './table-mastery-4';
import { pieChartMasteryLesson4 } from './pie-chart-mastery-4';
import { pieChartMasteryLesson5 } from './pie-chart-mastery-5';
import { mapMasteryLesson } from './map-mastery';
import { mapMasteryLesson2 } from './map-mastery-2';
import { mapMasteryLesson3 } from './map-mastery-3';
import { mapMasteryLesson4 } from './map-mastery-4';
import { mixedChartMasteryLesson } from './mixed-chart-mastery';
import { mixedChartMasteryLesson2 } from './mixed-chart-mastery-2';
import { mixedChartMasteryLesson3 } from './mixed-chart-mastery-3';
import { processDiagramMasteryLesson } from './process-diagram-mastery';
import { processDiagramMasteryLesson2 } from './process-diagram-mastery-2';
import { processDiagramMasteryLesson3 } from './process-diagram-mastery-3';

export const LESSONS: Record<string, Lesson> = {
  [overviewWritingLesson.id]: overviewWritingLesson,
  [ideaDevelopmentLesson.id]: ideaDevelopmentLesson,
  [task1UnderstandingLesson.id]: task1UnderstandingLesson,
  [visualInformationLesson.id]: visualInformationLesson,
  [task1IntroductionLesson.id]: task1IntroductionLesson,
  [bodyParagraphsLesson.id]: bodyParagraphsLesson,
  [task1VocabGrammarLesson.id]: task1VocabGrammarLesson,
  [task1FullPracticeLesson.id]: task1FullPracticeLesson,
  [task1CompleteWritingLesson.id]: task1CompleteWritingLesson,
  [task2UnderstandingLesson.id]: task2UnderstandingLesson,
  [questionTypesLesson.id]: questionTypesLesson,
  [questionAnalysisLesson.id]: questionAnalysisLesson,
  [ideaGenerationLesson.id]: ideaGenerationLesson,
  [introConclusionLesson.id]: introConclusionLesson,
  [task2VocabGrammarLesson.id]: task2VocabGrammarLesson,
  [task2FullPracticeLesson.id]: task2FullPracticeLesson,
  [highLevelWritingLesson.id]: highLevelWritingLesson,
  [lineGraphMasteryLesson.id]: lineGraphMasteryLesson,
  [barChartMasteryLesson.id]: barChartMasteryLesson,
  [barChartMasteryLesson2.id]: barChartMasteryLesson2,
  [barChartMasteryLesson3.id]: barChartMasteryLesson3,
  [pieChartMasteryLesson.id]: pieChartMasteryLesson,
  [pieChartMasteryLesson2.id]: pieChartMasteryLesson2,
  [pieChartMasteryLesson3.id]: pieChartMasteryLesson3,
  [tableMasteryLesson.id]: tableMasteryLesson,
  [tableMasteryLesson2.id]: tableMasteryLesson2,
  [tableMasteryLesson3.id]: tableMasteryLesson3,
  [tableMasteryLesson4.id]: tableMasteryLesson4,
  [pieChartMasteryLesson4.id]: pieChartMasteryLesson4,
  [pieChartMasteryLesson5.id]: pieChartMasteryLesson5,
  [mapMasteryLesson.id]: mapMasteryLesson,
  [mapMasteryLesson2.id]: mapMasteryLesson2,
  [mapMasteryLesson3.id]: mapMasteryLesson3,
  [mapMasteryLesson4.id]: mapMasteryLesson4,
  [mixedChartMasteryLesson.id]: mixedChartMasteryLesson,
  [mixedChartMasteryLesson2.id]: mixedChartMasteryLesson2,
  [mixedChartMasteryLesson3.id]: mixedChartMasteryLesson3,
  [processDiagramMasteryLesson.id]: processDiagramMasteryLesson,
  [processDiagramMasteryLesson2.id]: processDiagramMasteryLesson2,
  [processDiagramMasteryLesson3.id]: processDiagramMasteryLesson3,
};

export function getLesson(id: string): Lesson | undefined {
  return LESSONS[id];
}
