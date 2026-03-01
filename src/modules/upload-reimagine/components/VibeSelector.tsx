'use client';

import { motion } from 'framer-motion';
import { useUploadStore } from '../hooks/useUploadStore';
import { vibes } from '@/shared/data/vibes';

export function VibeSelector() {
  const selectedVibe = useUploadStore((s) => s.selectedVibe);
  const setVibe = useUploadStore((s) => s.setVibe);
  const setStep = useUploadStore((s) => s.setStep);

  return (
    <div className="max-w-3xl mx-auto p-6 w-full">
      <h2 className="text-gray-900 text-2xl font-semibold text-center mb-2">
        Vibeni Seç
      </h2>
      <p className="text-gray-500 text-center mb-8">
        Yeniden tasarlanacak masanız için estetiği belirle
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {vibes.map((vibe) => (
          <motion.button
            key={vibe.id}
            className={`relative p-6 rounded-[20px] text-center transition-all bg-gradient-to-br ${vibe.gradient} ${
              selectedVibe === vibe.id
                ? 'ring-2 ring-[var(--wraith-purple)] ring-offset-2 ring-offset-white'
                : ''
            }`}
            onClick={() => setVibe(vibe.id)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="text-3xl block mb-2">{vibe.emoji}</span>
            <span
              className={`font-semibold block ${
                vibe.id === 'minimal' || vibe.id === 'pink' ? 'text-gray-800' : 'text-white'
              }`}
            >
              {vibe.name}
            </span>
            <span
              className={`text-xs block mt-1 ${
                vibe.id === 'minimal' || vibe.id === 'pink' ? 'text-gray-500' : 'text-white/50'
              }`}
            >
              {vibe.description}
            </span>
            {selectedVibe === vibe.id && (
              <motion.div
                className="absolute inset-0 rounded-[20px] border-2 border-[var(--wraith-purple)]"
                layoutId="upload-vibe-check"
              />
            )}
          </motion.button>
        ))}
      </div>

      <div className="flex items-center justify-center gap-4 mt-8">
        <motion.button
          className="px-6 py-3 rounded-[50px] text-gray-500 hover:text-[var(--wraith-gold)] transition-colors"
          onClick={() => setStep('purpose')}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          &larr; Geri
        </motion.button>
        <motion.button
          className={`px-7 py-3 rounded-[50px] font-medium transition-colors ${
            selectedVibe
              ? 'bg-[var(--wraith-purple)] text-white hover:bg-[var(--wraith-gold)] hover:text-[var(--dark)]'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
          onClick={() => selectedVibe && setStep('products')}
          disabled={!selectedVibe}
          whileHover={selectedVibe ? { scale: 1.03 } : undefined}
          whileTap={selectedVibe ? { scale: 0.97 } : undefined}
        >
          Ürün Seç &rarr;
        </motion.button>
      </div>
    </div>
  );
}
