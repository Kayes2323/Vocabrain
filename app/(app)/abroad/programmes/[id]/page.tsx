'use client';

import { useParams } from 'next/navigation';
import { HubBar } from '@/components/abroad/HubBar';
import { ProgrammeDetail } from '@/components/abroad/finder/ProgrammeDetail';

export default function ProgrammePage() {
  const params = useParams<{ id: string }>();
  const id = decodeURIComponent(String(params?.id ?? ''));
  return (
    <div className="space-y-6">
      <HubBar />
      <ProgrammeDetail id={id} />
    </div>
  );
}
