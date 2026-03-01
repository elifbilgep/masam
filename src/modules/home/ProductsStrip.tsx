'use client';

import { motion } from 'framer-motion';

const products = [
  { name: 'Wraith Monitor', cat: '27" 4K Ekran', emoji: '\u{1F5A5}', colorClass: 'bg-blue-400/10' },
  { name: 'Phantom Keys', cat: 'Mekanik RGB', emoji: '\u2328\uFE0F', colorClass: 'bg-purple-500/10' },
  { name: 'Shadow Glide', cat: 'Kablosuz Fare', emoji: '\u{1F5B1}', colorClass: 'bg-yellow-400/10' },
  { name: 'Echo Pro', cat: '7.1 Kulaklık', emoji: '\u{1F3A7}', colorClass: 'bg-pink-400/10' },
  { name: 'Specter Pad', cat: 'XL Masa Matı', emoji: '\u{1F3AE}', colorClass: 'bg-emerald-400/10' },
];

export function ProductsStrip() {
  return (
    <motion.div
      className="bg-white/65 backdrop-blur-[20px] border border-white/50 rounded-3xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.08),0_1px_3px_rgba(0,0,0,0.05)]"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.0 }}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] font-medium tracking-[2px] uppercase text-[var(--light-mid)]">
          Wraith Ürünleri
        </span>
        <span className="text-[11px] text-[var(--light-mid)] bg-black/[0.04] px-2.5 py-0.5 rounded-xl border border-[var(--card-border)]">
          12 ürün &middot; 3D hazır
        </span>
      </div>
      <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide">
        {products.map((p) => (
          <div
            key={p.name}
            className="flex items-center gap-2.5 px-3.5 py-2.5 bg-white/60 border border-white/50 rounded-[14px] flex-shrink-0 cursor-pointer transition-all min-w-[160px] hover:bg-[var(--wraith-gold)]/15 hover:border-[var(--wraith-gold)]/40 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className={`w-10 h-10 rounded-lg ${p.colorClass} flex items-center justify-center text-xl flex-shrink-0`}>
              {p.emoji}
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[12.5px] font-medium text-[var(--dark)] whitespace-nowrap">{p.name}</span>
              <span className="text-[10.5px] text-[var(--light-mid)] whitespace-nowrap">{p.cat}</span>
            </div>
            <span className="ml-auto text-[9px] font-semibold px-1.5 py-0.5 rounded bg-black/[0.05] text-[var(--light-mid)] tracking-wide flex-shrink-0">
              3D
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
