'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  dark?: boolean;
}

export function GlassCard({ children, className = '', hover = false, onClick, dark = false }: GlassCardProps) {
  return (
    <motion.div
      className={`
        ${dark ? 'glass-dark' : 'glass'}
        ${hover ? 'cursor-pointer' : ''}
        ${className}
      `}
      onClick={onClick}
      whileHover={hover ? { y: -6, boxShadow: '0 16px 48px rgba(0,0,0,0.1)' } : undefined}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
