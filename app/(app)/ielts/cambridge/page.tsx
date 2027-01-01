'use client';

import { useState } from 'react';
import { CardGrid, PageHeader, Section } from '@/components/ds';
import { CambridgeBookCard } from '@/components/ielts/CambridgeBookCard';
import { recordings } from '@/components/test/CambridgePlayer';
import { useLocale } from '@/components/providers/LocaleProvider';
import { CAMBRIDGE_CATALOG, launchableTest } from '@/lib/ielts/content/cambridge-catalog';

export default function CambridgeLibraryPage() {
  const { t, locale } = useLocale();
  const bn = locale === 'bn';

  const [filter, setFilter] = useState('ready');
  const books = CAMBRIDGE_CATALOG.map(book => {
    const tests = book.tests.filter(test => launchableTest(test));
    return { book, count: tests.length, audio: tests.filter(test => recordings[test.id]).length };
  });
  const filters = [
    { id: 'ready', label: t('cambridge.available'), items: books.filter(b => b.count) },
    { id: 'audio', label: bn ? 'অডিওসহ' : 'With audio', items: books.filter(b => b.audio) },
    { id: 'all', label: bn ? 'সব বই' : 'All books', items: books },
  ];
  const selected = filters.find(f => f.id === filter)!;
  return (
    <div className="space-y-8">
      <PageHeader title={t('cambridge.libraryTitle')} subtitle={bn ? 'IELTS Academic ১০–২১ · বই বেছে নিয়ে সেকশন অনুযায়ী অনুশীলন করো।' : 'IELTS Academic 10–21 · Choose a book, then practise a skill.'} backHref="/ielts" backLabel="IELTS" />

      <div className="flex flex-wrap gap-2">
        {filters.map(f => <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}
          className="rounded-full border px-4 py-2 text-sm font-medium aria-pressed:bg-primary aria-pressed:text-primary-foreground">
          {f.label} · {f.items.length}
        </button>)}
      </div>
      <Section title={t('ielts.groups.test')} variant="label">
        <CardGrid className="xl:grid-cols-3">
          {selected.items.map(({ book, count, audio }) => (
            <CambridgeBookCard
              key={book.id}
              book={book}
              availableCount={count}
              academicLabel={count ? (bn ? `${count}টি টেস্ট · ${audio}টিতে অডিও` : `${count} tests · ${audio} with audio`) : t('cambridge.academic')}
              availableLabel={t('cambridge.available')}
              comingSoonLabel={t('cambridge.comingSoon')}
            />
          ))}
        </CardGrid>
      </Section>

      <a className="block text-sm underline underline-offset-4" href="https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test" target="_blank" rel="noopener noreferrer">
        {bn ? 'IELTS-এর অফিসিয়াল নমুনা প্রশ্ন ↗' : 'Official IELTS sample questions ↗'}
      </a>
    </div>
  );
}
