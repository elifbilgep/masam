'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useDreamStore } from './hooks/useDreamStore';

const StepController = dynamic(() => import('./components/StepController'), {
  ssr: false,
});

export interface DreamFromZeroProps {
  onBack?: () => void;
}

export function DreamFromZero({ onBack }: DreamFromZeroProps) {
  const reset = useDreamStore((s) => s.reset);

  useEffect(() => {
    reset();
  }, [reset]);

  return (
    <div className="w-full h-screen bg-gradient-to-br from-[#f8f8fa] to-[#eeeef2]">
      <StepController onBack={onBack} />
    </div>
  );
}
