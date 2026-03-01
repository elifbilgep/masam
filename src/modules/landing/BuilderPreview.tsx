'use client';

import { ScrollReveal } from '@/design-system/components/ScrollReveal';
import { PillButton } from '@/design-system/components/PillButton';
import { PixelText } from '@/design-system/components/PixelText';

export function BuilderPreview() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <ScrollReveal direction="left">
          <div>
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[var(--wraith-purple)] mb-4">
              INTERAKTIF KURUCU
            </p>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.15] text-[var(--dark)] mb-6">
              Masanı bir oyun gibi{' '}
              <PixelText className="text-3xl md:text-4xl lg:text-5xl">kur</PixelText>
              <br />

            </h2>
            <p className="text-[var(--mid)] text-lg mb-8 leading-relaxed max-w-lg">
              Gerçek Wraith 3D ürünlerini sanal masana sürükle bırak. Monitörleri, klavyeleri,
              fareleri &mdash; ne istersen düzenle. Oluştur&apos;a bas, yapay zeka senin tasarımını
              fotogerçekçi bir görsele dönüştürsün.
            </p>
            <PillButton href="/builder" variant="primary" size="lg">
              Kurucuyu Dene &rarr;
            </PillButton>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <div className="bg-white/50 backdrop-blur-sm rounded-[24px] aspect-[4/3] flex flex-col items-center justify-center relative overflow-hidden border border-white/40 shadow-lg">
            <div className="text-center">
              <span className="text-5xl mb-4 block opacity-60">{'\u{1F9CA}'}</span>
              <p className="text-[var(--mid)] text-sm">3D interaktif kurucu</p>
            </div>
            <div className="absolute bottom-6">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-[#2a2a2e] text-white/80">
                Sürükle & bırak
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
