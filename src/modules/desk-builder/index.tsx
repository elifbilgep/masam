'use client';

import dynamic from 'next/dynamic';

const StepController = dynamic(() => import('./components/StepController'), {
  ssr: false,
});

export interface DeskBuilderProps {
  onComplete?: (result: { imageUrl: string; products: string[]; vibe: string }) => void;
  onBack?: () => void;
}

export function DeskBuilder({ onComplete, onBack }: DeskBuilderProps) {
  return (
    <div className="w-full h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e]">
      <StepController onComplete={onComplete} onBack={onBack} />
    </div>
  );
}

export default DeskBuilder;
