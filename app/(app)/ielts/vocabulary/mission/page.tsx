'use client';

import { Suspense } from 'react';
import { WordMission } from '@/components/brain/WordMission';

export default function WordMissionPage() {
  return (
    <Suspense>
      <WordMission />
    </Suspense>
  );
}
