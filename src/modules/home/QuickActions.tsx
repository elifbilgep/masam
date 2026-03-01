'use client';

import { motion } from 'framer-motion';

const actions = [
  { icon: '\u{1F3AE}', label: 'Gaming Setup' },
  { icon: '\u{1F4BB}', label: 'Üretken Masa' },
  { icon: '\u{1F4F9}', label: 'Yayın İstasyonu' },
  { icon: '\u{1F3A8}', label: 'İçerik Üreticisi' },
  { icon: '\u{1F311}', label: 'Dark Minimal' },
  { icon: '\u{1FA77}', label: 'Pink' },
  { icon: '\u{1F332}', label: 'Forest Zen' },
];

export function QuickActions() {
  return (
    <motion.div
      className="relative z-[1] px-6 md:px-12 pb-10 max-w-[1320px] mx-auto"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.1 }}
    >
      <div className="flex items-center gap-3 px-5 py-3.5 bg-white/60 backdrop-blur-[16px] border border-white/50 rounded-[20px] shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
        <span className="text-[11px] text-[var(--light-mid)] tracking-[1.5px] uppercase font-medium whitespace-nowrap pr-3 border-r border-[var(--card-border)]">
          Hızlı Başla
        </span>
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {actions.map((a) => (
            <button
              key={a.label}
              className="flex items-center gap-1.5 px-3.5 py-[7px] bg-white/60 border border-white/50 rounded-xl text-xs text-[var(--mid)] cursor-pointer transition-all whitespace-nowrap font-[family-name:var(--font-dm-sans)] hover:bg-[var(--wraith-gold)] hover:border-[var(--wraith-gold)] hover:text-[var(--dark)] hover:shadow-sm"
            >
              <span className="text-sm">{a.icon}</span> {a.label}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
