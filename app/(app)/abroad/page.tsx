'use client';

import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useProfile } from '@/components/providers/ProfileProvider';
import { PageHeader, ScreenSkeleton } from '@/components/ds';
import { HubBar } from '@/components/abroad/HubBar';
import { StudyDestinations } from '@/components/abroad/StudyDestinations';

/** Study Abroad: the countries first. Each card opens that country's guide. */
export default function AbroadPage() {
  const { t, locale } = useLocale();
  const bn = locale === 'bn';
  const { profile } = useProfile();
  if (!profile) return <ScreenSkeleton />;
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <PageHeader title={t('sa.home.title')} />
        <HubBar />
      </div>
      <section className="rounded-2xl border border-brand/30 bg-brand-soft/30 p-5 sm:p-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex-1 space-y-2"><div className="flex items-center gap-2 text-brand"><Compass className="size-5" /><h2 className="text-lg font-semibold">{bn ? 'আপনার ব্যক্তিগত স্টাডি অ্যাব্রড অ্যাডভাইজার' : 'Your personal Study Abroad Adviser'}</h2></div><p className="text-sm text-muted-foreground">{bn ? 'বাজেট, ডিগ্রি, IELTS ও পছন্দের ভিত্তিতে নিজের জন্য দেশ ও স্কলারশিপ খুঁজুন।' : 'Find destinations and scholarship leads based on your budget, degree, IELTS and preferences.'}</p></div>
        <Button asChild><Link href="/abroad/adviser">{bn ? 'আমার পরিকল্পনা তৈরি করুন' : 'Build my plan'}<ArrowRight /></Link></Button>
      </section>
      <StudyDestinations />
    </div>
  );
}
