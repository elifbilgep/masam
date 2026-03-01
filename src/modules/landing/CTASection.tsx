'use client';

import { ScrollReveal } from '@/design-system/components/ScrollReveal';
import { PillButton } from '@/design-system/components/PillButton';
import { PixelText } from '@/design-system/components/PixelText';

export function CTASection() {
  return (
    <section className="py-32 px-6 text-center">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl md:text-6xl mb-6">
            Hayalindeki masa düzeneğini{' '}
            <PixelText className="text-3xl md:text-5xl">şimdi</PixelText>{' '}
            tasarla
          </h2>
          <p className="text-[var(--mid)] text-lg mb-10">
            Powered by <PixelText className="text-base">Wraith</PixelText> x Fal AI
          </p>
          <PillButton href="/home" variant="primary" size="lg">
            Oluşturmaya Başla
          </PillButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
