'use client';

import dynamic from 'next/dynamic';

const StepController = dynamic(() => import('./components/StepController'), {
  ssr: false,
});

export interface DreamFromZeroProps {
  onBack?: () => void;
}

export function DreamFromZero({ onBack }: DreamFromZeroProps) {
  return (
    <div className="w-full h-screen bg-gradient-to-br from-[#f8f8fa] to-[#eeeef2]">
      <StepController onBack={onBack} />
    </div>
  );
}
