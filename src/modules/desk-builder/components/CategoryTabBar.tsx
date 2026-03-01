'use client';

import { motion } from 'framer-motion';
import { ProductCategory } from '../types';

export type TabId = ProductCategory | 'desk';

const categories: { id: TabId; emoji: string; label: string }[] = [
  { id: 'desk', emoji: '\uD83E\uDE91', label: 'Masa' },
  { id: 'keyboard', emoji: '\u2328\uFE0F', label: 'Klavyeler' },
  { id: 'mouse', emoji: '\uD83D\uDDB1\uFE0F', label: 'Fareler' },
  { id: 'mousepad', emoji: '\uD83D\uDDB1\uFE0F', label: 'Mousepadler' },
  { id: 'monitor', emoji: '\uD83D\uDDA5\uFE0F', label: 'Monit\u00F6rler' },
  { id: 'microphone', emoji: '\uD83C\uDF99\uFE0F', label: 'Mikrofonlar' },
  { id: 'headset', emoji: '\uD83C\uDFA7', label: 'Kulakl\u0131klar' },
  { id: 'case', emoji: '\uD83D\uDDA5\uFE0F', label: 'Kasalar' },
];

interface CategoryTabBarProps {
  activeTab: TabId;
  onSelect: (tab: TabId) => void;
}

export function CategoryTabBar({ activeTab, onSelect }: CategoryTabBarProps) {
  return (
    <div className="flex gap-1.5 px-4 py-2 overflow-x-auto scrollbar-hide">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
            activeTab === cat.id
              ? 'text-white'
              : 'text-white/50 hover:text-white/70 hover:bg-white/5'
          }`}
        >
          {activeTab === cat.id && (
            <motion.div
              layoutId="categoryPill"
              className="absolute inset-0 bg-[var(--wraith-purple)] rounded-full"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">{cat.emoji}</span>
          <span className="relative z-10">{cat.label}</span>
        </button>
      ))}
    </div>
  );
}
