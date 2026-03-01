'use client';

import { motion } from 'framer-motion';

const showcaseItems = [
  { label: 'Dark Gaming', gradient: 'linear-gradient(135deg, #d4d4f0, #c0cae8)' },
  { label: 'Forest Minimal', gradient: 'linear-gradient(135deg, #d0e8d0, #b8d4b8)' },
  { label: 'Pink İçerik', gradient: 'linear-gradient(135deg, #ecd4ec, #dfc0df)' },
  { label: 'Cozy Streaming', gradient: 'linear-gradient(135deg, #e8e4d0, #dbd5c0)' },
];

export function ShowcaseStrip() {
  return (
    <motion.div
      className="bg-white/65 backdrop-blur-[20px] border border-white/50 rounded-3xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.08),0_1px_3px_rgba(0,0,0,0.05)]"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.9 }}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] font-medium tracking-[2px] uppercase text-[var(--light-mid)]">
          Topluluk Tasarımları
        </span>
        <span className="text-xs text-[var(--mid)] flex items-center gap-1 cursor-pointer hover:text-[var(--wraith-gold)] transition-colors">
          Tümünü gör <span>{'\u2192'}</span>
        </span>
      </div>
      <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide">
        {showcaseItems.map((item) => (
          <div
            key={item.label}
            className="min-w-[140px] h-24 rounded-[14px] overflow-hidden relative flex-shrink-0 cursor-pointer border border-white/40 shadow-sm transition-transform hover:scale-[1.04] hover:shadow-md"
          >
            <div className="w-full h-full flex items-center justify-center" style={{ background: item.gradient }}>
              <div className="absolute w-[60%] h-[20%] bg-black/10 rounded-sm bottom-[30%]" />
              <div className="absolute w-[22%] h-[25%] bg-black/[0.08] rounded-t-sm top-[22%] left-1/2 -translate-x-1/2" />
            </div>
            <span className="absolute bottom-1.5 left-2 text-[9px] text-black/50 tracking-wide font-medium">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
