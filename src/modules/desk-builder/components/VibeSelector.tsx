'use client';

import { motion } from 'framer-motion';
import { useDeskStore } from '../hooks/useDeskStore';
import { vibes } from '../data/vibes';
import { PipelineSelector } from '@/shared/components/PipelineSelector';

export function VibeSelector() {
  const selectedVibe = useDeskStore((s) => s.selectedVibe);
  const setVibe = useDeskStore((s) => s.setVibe);
  const selectedPipeline = useDeskStore((s) => s.selectedPipeline);
  const removeBackground = useDeskStore((s) => s.removeBackground);
  const setPipeline = useDeskStore((s) => s.setPipeline);
  const setRemoveBackground = useDeskStore((s) => s.setRemoveBackground);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-white text-2xl font-semibold text-center mb-2">Vibeni Seç</h2>
      <p className="text-white/50 text-center mb-8">Masa görselin için estetiği belirle</p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {vibes.map((vibe) => (
          <motion.button
            key={vibe.id}
            className={`relative p-6 rounded-[20px] text-center transition-all bg-gradient-to-br ${vibe.gradient} ${
              selectedVibe === vibe.id
                ? 'ring-2 ring-[var(--wraith-purple)] ring-offset-2 ring-offset-[#0a0a0f]'
                : ''
            }`}
            onClick={() => setVibe(vibe.id)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="text-3xl block mb-2">{vibe.emoji}</span>
            <span className={`font-semibold block ${vibe.id === 'minimal' || vibe.id === 'pink' ? 'text-gray-800' : 'text-white'}`}>
              {vibe.name}
            </span>
            <span className={`text-xs block mt-1 ${vibe.id === 'minimal' || vibe.id === 'pink' ? 'text-gray-500' : 'text-white/50'}`}>
              {vibe.description}
            </span>
            {selectedVibe === vibe.id && (
              <motion.div
                className="absolute inset-0 rounded-[20px] border-2 border-[var(--wraith-purple)]"
                layoutId="vibe-check"
              />
            )}
          </motion.button>
        ))}
      </div>

      <PipelineSelector
        selectedPipeline={selectedPipeline}
        removeBackground={removeBackground}
        onPipelineChange={setPipeline}
        onRemoveBackgroundChange={setRemoveBackground}
        variant="dark"
      />
    </div>
  );
}
