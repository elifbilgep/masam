'use client';

import { motion } from 'framer-motion';
import { PixelText } from '@/design-system/components/PixelText';

export function HomeHero() {
  return (
    <section className="relative z-[1] pt-[72px] pb-10 px-6 md:px-12 max-w-[1320px] mx-auto">
      <motion.div
        className="flex items-center gap-2.5 mb-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_12px_rgba(22,163,74,0.6)] animate-pulse" />
        <span className="text-[13px] text-[var(--mid)]">
          Wraith Desk Studio — AI Tasarım Motoru
        </span>
      </motion.div>

      <motion.h1
        className="font-[family-name:var(--font-instrument-serif)] text-[clamp(36px,4.5vw,56px)] font-normal leading-[1.15] tracking-tight mb-3"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Bugün ne <PixelText className="text-[clamp(32px,4vw,50px)]">oluşturacaksın</PixelText>?
      </motion.h1>

      <motion.p
        className="text-[15px] text-[var(--mid)] font-light leading-relaxed max-w-[480px]"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
      >
        Masanı dönüştür, sıfırdan hayal et veya Wraith ürünleriyle parça parça kur.
      </motion.p>
    </section>
  );
}
