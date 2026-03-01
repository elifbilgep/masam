'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const tabs = ['Ana Sayfa', 'Masalarım', 'Ürünler', 'Galeri'];

export function HomeNav() {
  const [activeTab, setActiveTab] = useState('Ana Sayfa');

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 md:px-12"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        background: 'rgba(200,201,205,0.7)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
      }}
    >
      {/* Gradient line at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[3px] opacity-60"
        style={{ background: 'linear-gradient(90deg, var(--wraith-purple), #a855f7, var(--wraith-gold), #a855f7, var(--wraith-purple))' }}
      />

      {/* Left - Logo */}
      <Link href="/" className="flex items-center gap-2.5 no-underline">
        <div
          className="w-[30px] h-[30px] rounded-lg flex items-center justify-center text-white text-xs font-semibold"
          style={{ background: 'linear-gradient(135deg, var(--wraith-purple), #9333ea)' }}
        >
          W
        </div>
        <span className="font-medium text-[15px] text-[var(--dark)]">Wraith Studio</span>
      </Link>

      {/* Center - Tabs */}
      <div className="hidden md:flex items-center gap-1 bg-white/45 border border-black/[0.06] rounded-[10px] p-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-[7px] rounded-[7px] text-[12.5px] cursor-pointer transition-all border-none font-[family-name:var(--font-dm-sans)] ${
              activeTab === tab
                ? 'bg-white/65 text-[var(--dark)] font-medium shadow-[0_1px_3px_rgba(0,0,0,0.06)]'
                : 'bg-transparent text-[var(--mid)] hover:text-[var(--wraith-gold)]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Right - Avatar */}
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-semibold cursor-pointer border-2 border-black/10 text-white"
        style={{ background: 'linear-gradient(135deg, var(--wraith-purple), #ec4899)' }}
      >
        E
      </div>
    </motion.nav>
  );
}
