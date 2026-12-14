import { DevCheck } from '@/components/dev/DevCheck';

export const metadata = { title: 'Developer check', robots: { index: false, follow: false } };

export default function DeveloperPage() {
  return <DevCheck />;
}
