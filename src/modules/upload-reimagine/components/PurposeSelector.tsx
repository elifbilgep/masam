'use client';

import { motion } from 'framer-motion';
import { useUploadStore } from '../hooks/useUploadStore';
import { purposes } from '../data/purposes';
import { staggerContainer, fadeInUp } from '@/design-system/animations';

export function PurposeSelector() {
  const selectedPurpose = useUploadStore((s) => s.selectedPurpose);
  const setPurpose = useUploadStore((s) => s.setPurpose);
  const setStep = useUploadStore((s) => s.setStep);

  return (
    <div className="max-w-2xl mx-auto p-6 w-full">
      <h2 className="text-gray-900 text-2xl font-semibold text-center mb-2">
        Masanız Ne İçin?
      </h2>
      <p className="text-gray-500 text-center mb-8">
        Düzeneğinin ana amacını seç
      </p>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {purposes.map((purpose) => (
          <motion.button
            key={purpose.id}
            className={`relative p-6 rounded-[20px] text-center transition-all bg-white/65 backdrop-blur-[20px] border ${
              selectedPurpose === purpose.id
                ? 'border-[var(--wraith-purple)] ring-2 ring-[var(--wraith-purple)]/20'
                : 'border-black/6 hover:border-[var(--wraith-gold)]'
            }`}
            onClick={() => setPurpose(purpose.id)}
            variants={fadeInUp}
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="text-4xl block mb-3">{purpose.emoji}</span>
            <span className="text-gray-900 font-semibold block">{purpose.name}</span>
            <span className="text-gray-500 text-xs block mt-1">{purpose.description}</span>
          </motion.button>
        ))}
      </motion.div>

      <div className="flex items-center justify-center gap-4 mt-8">
        <motion.button
          className="px-6 py-3 rounded-[50px] text-gray-500 hover:text-[var(--wraith-gold)] transition-colors"
          onClick={() => setStep('upload')}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          &larr; Geri
        </motion.button>
        <motion.button
          className={`px-7 py-3 rounded-[50px] font-medium transition-colors ${
            selectedPurpose
              ? 'bg-[var(--wraith-purple)] text-white hover:bg-[var(--wraith-gold)] hover:text-[var(--dark)]'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
          onClick={() => selectedPurpose && setStep('vibe')}
          disabled={!selectedPurpose}
          whileHover={selectedPurpose ? { scale: 1.03 } : undefined}
          whileTap={selectedPurpose ? { scale: 0.97 } : undefined}
        >
          Vibe Seç &rarr;
        </motion.button>
      </div>
    </div>
  );
}
