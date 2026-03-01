'use client';

import { ScrollReveal } from '@/design-system/components/ScrollReveal';
import { PixelText } from '@/design-system/components/PixelText';

const steps = [
  {
    number: '01',
    title: 'Yolunu Seç',
    description: 'Fotoğraf yükle, sıfırdan başla veya 3D kurucuyu aç.',
  },
  {
    number: '02',
    title: 'Amacını Belirle',
    description: 'Gaming, üretkenlik, streaming veya içerik üretimi.',
  },
  {
    number: '03',
    title: 'Vibe Seç',
    description: 'Dark, forest, pink, minimal, cozy veya RGB.',
  },
  {
    number: '04',
    title: 'AI Üretir',
    description: 'Gerçek Wraith ürünleriyle birden fazla sonuç. 3D modelleri görebilirsin.',
  },
];

export function FlowSection() {
  return (
    <section id="flow" className="py-24 px-6 bg-[#1a1a1e] text-white">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="mb-14">
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[var(--mid)] mb-4">
              AKIŞ
            </p>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.15] text-white">
              <PixelText className="text-3xl md:text-4xl lg:text-5xl">Hayalden</PixelText>{' '}
              gerçeğe
              <br />
              dört adımda
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="rounded-[20px] border border-white/10 overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-x divide-white/10 bg-white/[0.03]">
            {steps.map((step) => (
              <div key={step.number} className="p-8 flex flex-col">
                <span className="font-[family-name:var(--font-instrument-serif)] text-6xl text-white/10 mb-6 block">
                  {step.number}
                </span>
                <h3 className="text-lg font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-white/40 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
