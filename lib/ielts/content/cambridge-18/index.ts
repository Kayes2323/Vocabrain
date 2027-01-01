import type { PracticeTest, TestBook } from '../../model';
import test1 from './test1.json';
import test2 from './test2.json';
import test3 from './test3.json';
import test4 from './test4.json';

/** Cambridge 18 Academic, transcribed from the owner-provided scanned edition.
 * Exact cropped question sheets preserve layout and diagrams; the native engine
 * handles answer entry, marking, exam timing and sessions. Full user-supplied recordings are registered in cambridge-recordings.ts.
 */
export const cambridge18Book: TestBook = {
  id: 'cambridge-18',
  series: 'cambridge',
  title: 'IELTS 18',
  edition: 18,
  order: 18,
  source: 'Cambridge IELTS 18 Academic',
  sourceType: 'licensed-publisher',
  licenseStatus: 'licensed',
  dateAdded: '2027-01-01',
  tests: [test1, test2, test3, test4] as unknown as PracticeTest[],
};
