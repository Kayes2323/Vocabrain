import { buildCambridgeBook, type RawTestJson } from '../cambridge-builder';
import test1Json from './test1.json';
import test2Json from './test2.json';
import test3Json from './test3.json';
import test4Json from './test4.json';

export const cambridge21Book = buildCambridgeBook({
  edition: 21,
  dateAdded: '2026-12-05',
  tests: [
    test1Json as unknown as RawTestJson,
    test2Json as unknown as RawTestJson,
    test3Json as unknown as RawTestJson,
    test4Json as unknown as RawTestJson,
  ],
});
