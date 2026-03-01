'use client';

import { ScrollReveal } from '@/design-system/components/ScrollReveal';
import { PixelText } from '@/design-system/components/PixelText';

const vibes = [
  {
    id: 'cozy',
    name: 'COZY',
    emoji: '\u{1F56F}\uFE0F',
    bg: 'linear-gradient(145deg, #92400e, #7c2d12)',
    textColor: 'text-white/70',
  },
  {
    id: 'minimal',
    name: 'MINIMAL',
    emoji: '\u{1F90D}',
    bg: 'linear-gradient(145deg, #f5f5f5, #ebebeb)',
    textColor: 'text-[var(--mid)]',
  },
  {
    id: 'rgb',
    name: 'RGB',
    emoji: '\u{1F308}',
    bg: 'linear-gradient(145deg, #7c3aed, #ec4899)',
    textColor: 'text-white/70',
  },
  {
    id: 'pink',
    name: 'PINK',
    emoji: '\u{1FA77}',
    bg: 'linear-gradient(145deg, #f9a8d4, #fb7185)',
    textColor: 'text-[var(--dark)]',
  },
];

export function VibesSection() {
  return (
    <section id="vibes" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[var(--mid)] mb-4">
              ESTETIK VIBELAR
            </p>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.15] text-[var(--dark)]">
              Masanın{' '}
              <PixelText className="text-3xl md:text-4xl lg:text-5xl">kişiliğini</PixelText>
              <br />
              seç
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {vibes.map((vibe, i) => (
            <ScrollReveal key={vibe.id} delay={i * 0.1}>
              <div
                className="aspect-[4/5] rounded-[20px] flex flex-col items-center justify-center gap-3 cursor-pointer transition-transform hover:scale-[1.03]"
                style={{ background: vibe.bg }}
              >
                <span className="text-4xl">{vibe.emoji}</span>
                <span className={`text-xs font-medium tracking-[0.2em] ${vibe.textColor}`}>
                  {vibe.name}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
