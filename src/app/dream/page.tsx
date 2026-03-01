'use client';

import { useRouter } from 'next/navigation';
import { DreamFromZero } from '@/modules/dream-from-zero';

export default function DreamPage() {
  const router = useRouter();

  return <DreamFromZero onBack={() => router.push('/home')} />;
}
