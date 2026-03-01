'use client';

import { motion } from 'framer-motion';

interface VibeCardProps {
  name: string;
  emoji: string;
  colors: [string, string];
  selected?: boolean;
  onClick?: () => void;
}

export function VibeCard({ name, emoji, colors, selected, onClick }: VibeCardProps) {
  return (
    <motion.div
      className={`relative aspect-square rounded-[20px] cursor-pointer overflow-hidden flex flex-col items-center justify-center gap-3 border-2 transition-colors ${
        selected ? 'border-[var(--wraith-purple)]' : 'border-transparent'
      }`}
      style={{ background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})` }}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
    >
      <span className="text-4xl">{emoji}</span>
      <span className={`font-medium text-sm ${colors[0] === '#fafafa' || colors[0] === '#f2e0ec' ? 'text-[var(--dark)]' : 'text-white'}`}>
        {name}
      </span>
      {selected && (
        <motion.div
          className="absolute inset-0 rounded-[20px] border-2 border-[var(--wraith-purple)]"
          layoutId="vibe-select"
        />
      )}
    </motion.div>
  );
}
