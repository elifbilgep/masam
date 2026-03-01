'use client';

import { ScrollReveal } from '@/design-system/components/ScrollReveal';
import { PixelText } from '@/design-system/components/PixelText';

const features = [
  {
    step: '01',
    label: 'Dönüştür',
    title: 'Yükle & Yeniden Tasarla',
    description:
      'Mevcut masanın fotoğrafını yükle. Amacını seç — üretkenlik, gaming, streaming — bir vibe seç ve yapay zekanın gerçek Wraith ürünleriyle yeniden tasarlamasını izle.',
    icon: '\u{1F4F7}',
    badge: 'Foto \u2192 AI Sihir',
  },
  {
    step: '02',
    label: 'Dekore Et',
    title: 'Wraith ile Dekore Et',
    description:
      'Amacını seç, bir estetik belirle ve yapay zekanın Wraith ürünleriyle hazır bir masa düzeni oluşturmasını izle. Ürünleri kendin seç veya bize bırak.',
    icon: '\u2728',
    badge: 'Amaç + Vibe \u2192 Hazır Masa',
  },
  {
    step: '03',
    label: 'Kur',
    title: '3D Masa Kurucusu',
    description:
      'Wraith 3D ürünlerini sanal bir masaya sürükle bırak — Sims kurma modu gibi. Bitince bir vibe seç, yapay zeka fotogerçekçi bir görsele dönüştürsün.',
    icon: '\u{1F3AE}',
    badge: '3D \u2192 Fotogerçekçi',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="mb-14">
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[var(--mid)] mb-4">
              ÜÇ FARKLI YOL
            </p>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.15] text-[var(--dark)]">
              Hayalindeki masayı{' '}
              <PixelText className="text-3xl md:text-4xl lg:text-5xl">tasarla</PixelText>
              <br />
              yapay zeka destekli araçlarla
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <ScrollReveal key={feature.step} delay={i * 0.15}>
              <div className="bg-[#e2e3e7]/60 backdrop-blur-sm rounded-[20px] p-8 flex flex-col h-full border border-white/30">
                <div className="w-14 h-14 rounded-[14px] bg-[#d5d6da] flex items-center justify-center text-2xl mb-8">
                  {feature.icon}
                </div>

                <p className="text-xs font-medium tracking-wider text-[var(--mid)] mb-2">
                  {feature.step} &mdash; {feature.label}
                </p>

                <h3 className="text-xl font-semibold text-[var(--dark)] mb-3">
                  {feature.title}
                </h3>

                <p className="text-sm text-[var(--mid)] leading-relaxed flex-1 mb-6">
                  {feature.description}
                </p>

                <div className="mt-auto">
                  <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-[#d5d6da]/80 text-[var(--dark)] border border-[#c0c1c5]">
                    {feature.badge}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
