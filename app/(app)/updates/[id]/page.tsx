'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowRight, ExternalLink, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Callout, EmptyState, PageHeader, Panel, StatusChip } from '@/components/ds';
import { CATEGORY_LABEL, formatDate } from '@/components/updates/UpdateRow';
import { useLocale } from '@/components/providers/LocaleProvider';
import { localized, safeHref } from '@/lib/home/select';
import { findUpdate } from '@/lib/home/updates';
import { useHomeContent } from '@/lib/home/useHomeContent';
import { useUpdatesRead } from '@/lib/home/useUpdatesRead';

const TEXT = {
  en: { back: 'All updates', notFoundTitle: 'This update is not available', notFoundBody: 'It may have been removed, or the link is wrong.', published: 'Published', updated: 'Updated', ended: 'This has ended and is no longer active.', fallback: 'This update has not been translated to Bangla yet, so it is shown in English.', open: 'Open', openExternal: 'Open link' },
  bn: { back: 'সব আপডেট', notFoundTitle: 'এই আপডেটটা পাওয়া যাচ্ছে না', notFoundBody: 'এটা সরানো হয়ে থাকতে পারে, অথবা লিংকটা ভুল।', published: 'প্রকাশিত', updated: 'হালনাগাদ', ended: 'এটা শেষ হয়ে গেছে, আর চালু নেই।', fallback: 'এই আপডেটের বাংলা এখনও নেই, তাই ইংরেজিতে দেখানো হচ্ছে।', open: 'খুলুন', openExternal: 'লিংক খুলুন' },
} as const;

export default function UpdateDetailPage() {
  const { locale } = useLocale();
  const lang = locale === 'bn' ? 'bn' : 'en';
  const T = TEXT[lang];
  const params = useParams<{ id: string }>();
  const { now, updates } = useHomeContent();
  const { read } = useUpdatesRead();
  const update = findUpdate(updates, params.id, now);

  // Opening it counts as reading it.
  useEffect(() => {
    if (update) read(update.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [update?.id]);

  if (!update) {
    return (
      <div className="mx-auto max-w-2xl space-y-5" data-testid="update-not-found">
        <PageHeader title={T.notFoundTitle} backHref="/updates" backLabel={T.back} />
        <EmptyState icon={SearchX} title={T.notFoundTitle} description={T.notFoundBody} />
      </div>
    );
  }

  const title = localized(update.title, lang);
  const summary = localized(update.summary, lang);
  const body = localized(update.body, lang);
  const text = update.body ? body.text : summary.text;
  const paragraphs = text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const fellBack = title.fellBack || summary.fellBack || (update.body ? body.fellBack : false);
  const ended = update.endsAt !== undefined && Date.parse(update.endsAt) <= now;
  const href = safeHref(update.ctaHref);
  const external = href?.startsWith('https://');

  return (
    <article className="mx-auto max-w-2xl space-y-5" data-testid="update-detail" data-id={update.id}>
      <PageHeader title={title.text} backHref="/updates" backLabel={T.back} />
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <StatusChip tone="brand">{CATEGORY_LABEL[update.category][lang]}</StatusChip>
        <span className="tabular-nums">{T.published}: {formatDate(update.publishedAt, lang)}</span>
        {update.updatedAt && <span className="tabular-nums" data-testid="update-updated">{T.updated}: {formatDate(update.updatedAt, lang)}</span>}
      </div>
      {ended && <Callout tone="warning">{T.ended}</Callout>}
      {fellBack && lang === 'bn' && <Callout>{T.fallback}</Callout>}
      <Panel className="space-y-3 text-[15px] leading-relaxed">
        {paragraphs.map((p, i) => (
          <p key={i} lang={fellBack ? 'en' : lang}>{p}</p>
        ))}
      </Panel>
      {href && !ended && (
        <Button asChild size="lg" variant="brand" className="w-full sm:w-auto">
          {external ? (
            <a href={href} target="_blank" rel="noopener noreferrer" data-testid="update-cta">
              {T.openExternal} <ExternalLink />
            </a>
          ) : (
            <Link href={href!} data-testid="update-cta">
              {T.open} <ArrowRight />
            </Link>
          )}
        </Button>
      )}
    </article>
  );
}
