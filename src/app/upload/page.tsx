'use client';

import { useRouter } from 'next/navigation';
import { UploadReimagine } from '@/modules/upload-reimagine';

export default function UploadPage() {
  const router = useRouter();

  return (
    <UploadReimagine onBack={() => router.push('/home')} />
  );
}
