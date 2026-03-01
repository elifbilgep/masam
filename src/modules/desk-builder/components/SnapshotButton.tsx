'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SnapshotButtonProps {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
}

export function SnapshotButton({ children, onClick, disabled }: SnapshotButtonProps) {
  return (
    <motion.button
      className={`px-8 py-3 rounded-[50px] font-medium text-white transition-all ${
        disabled
          ? 'bg-gray-600 cursor-not-allowed opacity-50'
          : 'bg-gradient-to-r from-[var(--wraith-purple)] to-[#a855f7] hover:from-[var(--wraith-gold)] hover:to-[var(--wraith-gold-light)] hover:text-[var(--dark)] hover:shadow-lg hover:shadow-yellow-500/25'
      }`}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.03 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}
