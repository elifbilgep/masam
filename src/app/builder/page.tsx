'use client';

import { useRouter } from 'next/navigation';
import { DeskBuilder } from '@/modules/desk-builder';

export default function BuilderPage() {
  const router = useRouter();

  return (
    <DeskBuilder
      onBack={() => router.push('/home')}
      onComplete={(result) => {
        console.log('Builder result:', result);
      }}
    />
  );
}
