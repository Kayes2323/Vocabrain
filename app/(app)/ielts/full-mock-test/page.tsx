'use client';

import { BadgeCheck } from 'lucide-react';
import { Callout, ListRow, PageHeader, RowGroup, Section, StatusChip } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { BOOKS, testSkills } from '@/lib/ielts/content';

/**
 * A Full Mock Test is only a test that has all four skills, because only then can it end in a combined result. A test with
 * fewer skills is still useful, but it is shown apart as practice, so nobody expects an overall band from it.
 */
export default function FullMockLibraryPage() {
  const { t } = useLocale();
  const all = BOOKS.flatMap((book) => book.tests.map((test) => ({ book, test }))).filter(({ test }) => testSkills(test).length >= 1);
  const fullTests = all.filter(({ test }) => testSkills(test).length === 4);
  const practiceOnly = all.filter(({ test }) => testSkills(test).length < 4);

  return (
    <div className="space-y-8">
      <PageHeader title={t('fullMock.libraryTitle')} subtitle={t('fullMock.librarySubtitle')} backHref="/ielts" backLabel="IELTS" />

      <Section title={t('ielts.groups.test')} variant="label">
        <RowGroup data-testid="full-mock-list">
          {fullTests.map(({ book, test }) => (
            <ListRow key={test.id} href={`/ielts/full-mock-test/${test.id}`} icon={BadgeCheck} iconTone="brand" title={test.title} description={book.title} />
          ))}
        </RowGroup>
      </Section>

      {practiceOnly.length > 0 && (
        <Section title={t('fullMock.practiceOnly')} variant="label">
          <RowGroup data-testid="practice-only-list">
            {practiceOnly.map(({ book, test }) => (
              <ListRow
                key={test.id}
                href={`/ielts/full-mock-test/${test.id}`}
                icon={BadgeCheck}
                iconTone="neutral"
                title={test.title}
                description={`${book.title} · ${t('fullMock.practiceOnlyNote', { n: testSkills(test).length })}`}
                trailing={<StatusChip tone="neutral">{t('fullMock.partialBadge')}</StatusChip>}
              />
            ))}
          </RowGroup>
        </Section>
      )}

      <Callout>{t('fullMock.libraryNote')}</Callout>
    </div>
  );
}
