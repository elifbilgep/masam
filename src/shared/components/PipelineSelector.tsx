'use client';

import { motion } from 'framer-motion';
import { PipelineId, pipelines } from '@/shared/types/pipeline';

interface PipelineSelectorProps {
  selectedPipeline: PipelineId;
  removeBackground: boolean;
  onPipelineChange: (pipeline: PipelineId) => void;
  onRemoveBackgroundChange: (val: boolean) => void;
  variant?: 'dark' | 'light';
}

export function PipelineSelector({
  selectedPipeline,
  removeBackground,
  onPipelineChange,
  onRemoveBackgroundChange,
  variant = 'dark',
}: PipelineSelectorProps) {
  const isDark = variant === 'dark';

  return (
    <div className="w-full max-w-md mx-auto mt-6">
      <p className={`text-xs text-center mb-3 ${isDark ? 'text-white/40' : 'text-gray-400'}`}>
        Stil Motoru
      </p>

      {/* Pipeline pills */}
      <div
        className={`flex rounded-full p-1 ${
          isDark ? 'bg-white/5' : 'bg-gray-100'
        }`}
      >
        {pipelines.map((p) => (
          <motion.button
            key={p.id}
            className={`relative flex-1 py-2 px-4 rounded-full text-sm font-medium transition-colors ${
              selectedPipeline === p.id
                ? isDark
                  ? 'text-white'
                  : 'text-gray-900'
                : isDark
                  ? 'text-white/40 hover:text-white/60'
                  : 'text-gray-400 hover:text-gray-600'
            }`}
            onClick={() => onPipelineChange(p.id)}
            whileTap={{ scale: 0.97 }}
          >
            {selectedPipeline === p.id && (
              <motion.div
                className={`absolute inset-0 rounded-full ${
                  isDark ? 'bg-[var(--wraith-purple)]' : 'bg-white shadow-sm'
                }`}
                layoutId="pipeline-pill"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{p.name}</span>
          </motion.button>
        ))}
      </div>

      {/* Description */}
      <p className={`text-xs text-center mt-2 ${isDark ? 'text-white/30' : 'text-gray-400'}`}>
        {pipelines.find((p) => p.id === selectedPipeline)?.description}
      </p>

      {/* Remove background checkbox */}
      <label
        className={`flex items-center justify-center gap-2 mt-4 cursor-pointer select-none ${
          isDark ? 'text-white/50' : 'text-gray-500'
        }`}
      >
        <input
          type="checkbox"
          checked={removeBackground}
          onChange={(e) => onRemoveBackgroundChange(e.target.checked)}
          className="w-4 h-4 rounded border-gray-300 accent-[var(--wraith-purple)]"
        />
        <span className="text-xs">
          Arka planı kaldır
          <span className={`ml-1 ${isDark ? 'text-white/20' : 'text-gray-300'}`}>
            (deneysel)
          </span>
        </span>
      </label>
    </div>
  );
}
