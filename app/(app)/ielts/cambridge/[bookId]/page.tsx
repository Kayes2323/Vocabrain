'use client';

import { notFound, useParams } from 'next/navigation';
import { BookOpen } from 'lucide-react';
import { testSkills } from '@/lib/ielts/content';
import { ListRow, PageHeader, RowGroup, Section, StatusChip } from '@/components/ds';
import { recordings } from '@/components/test/CambridgePlayer';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getCambridgeBook, launchableTest } from '@/lib/ielts/content/cambridge-catalog';

export default function CambridgeBookPage() {
  const { bookId } = useParams<{ bookId: string }>();
  const { t, locale } = useLocale();
  const bn = locale === 'bn';

  const book = getCambridgeBook(bookId);
  if (!book) notFound();

  return (
    <div className="space-y-8">
      <PageHeader title={book.title} subtitle={t('cambridge.bookSubtitle')} backHref="/ielts/cambridge" backLabel={t('cambridge.libraryTitle')} />

      <Section title={t('ielts.groups.test')} variant="label">
        <RowGroup>
          {book.tests.map((test) => {
            const real = launchableTest(test);
            const available = Boolean(real);
            const audio = recordings[test.id];
            return (
              <ListRow
                key={test.id}
                href={`/ielts/cambridge/${book.id}/${test.number}`}
                icon={BookOpen}
                iconTone={available ? 'success' : 'neutral'}
                title={t('cambridge.testN', { n: test.number })}
                description={real ? testSkills(real).map(skill => t(`skills.${skill}`)).join(' · ') : book.title}
                trailing={<StatusChip tone={audio ? 'success' : 'neutral'}>{available ? (audio ? (bn ? 'অডিওসহ' : 'Audio') : (bn ? 'অডিও নেই' : 'No audio')) : t('cambridge.comingSoon')}</StatusChip>}
              />
            );
          })}
        </RowGroup>
      </Section>


    </div>
  );
}
