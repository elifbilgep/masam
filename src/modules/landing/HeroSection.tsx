'use client';

import { motion } from 'framer-motion';
import { PillButton } from '@/design-system/components/PillButton';
import { PixelText } from '@/design-system/components/PixelText';
import { FloatingProduct } from './components/FloatingProduct';

const floatingProducts = [
  {
    modelPath: '/models/keyboard/wraith-w60-mavi.glb',
    className: 'absolute top-[2%] left-[0%] w-80 h-80 md:w-96 md:h-96',
    delay: 0,
    initialRotationY: 0.8,
    cameraPosition: [0, 2, 2.5] as [number, number, number],
  },
  {
    modelPath: '/models/headset/atk-white-gaming.glb',
    className: 'absolute top-[0%] right-[0%] w-72 h-72 md:w-88 md:h-88',
    delay: 1.2,
  },
  {
    modelPath: '/models/mouse/finalmouse-ulx-frost.glb',
    className: 'absolute bottom-[2%] left-[8%] w-64 h-64 md:w-80 md:h-80',
    delay: 2.4,
  },
  {
    modelPath: '/models/microphone/rainbow-gradient.glb',
    className: 'absolute bottom-[0%] right-[5%] w-64 h-64 md:w-80 md:h-80',
    delay: 3.6,
  },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Radial gradient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at center, #ffffff 0%, #e8e8ec 35%, #c8c9cd 75%, #bfc1c7 100%)',
        }}
      />

      {/* Floating 3D Products */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        {floatingProducts.map((product, i) => (
          <motion.div
            key={product.modelPath}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 + i * 0.2 }}
            className={product.className}
          >
            <FloatingProduct
              modelPath={product.modelPath}
              className="w-full h-full"
              delay={product.delay}
              initialRotationY={product.initialRotationY}
              cameraPosition={product.cameraPosition}
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="relative z-10 text-center max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <motion.h1
          className="font-[family-name:var(--font-instrument-serif)] text-4xl md:text-6xl lg:text-7xl leading-tight mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Masanı{' '}
          <PixelText className="text-4xl md:text-6xl lg:text-7xl">Wraith</PixelText>{' '}
          Setupına Dönüştür
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-[var(--mid)] mb-10 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Yapay zeka destekli masa tasarım aracı. Fotoğraf yükle, sıfırdan hayal et veya 3D olarak kur —
          Wraith x Fal AI hayalini gerçeğe dönüştürür.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <PillButton href="/home" variant="primary" size="lg">
            Tasarlamaya Başla
          </PillButton>
          <PillButton href="#features" variant="ghost" size="lg">
            Keşfet
          </PillButton>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-[var(--mid)]/30 flex items-start justify-center pt-2">
            <div className="w-1.5 h-3 rounded-full bg-[var(--mid)]/40" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
