'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ReactNode } from 'react';

interface PillButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

const variants = {
  primary: 'bg-[var(--wraith-purple)] text-white hover:bg-[var(--wraith-gold)] hover:text-[var(--dark)]',
  secondary: 'bg-white/80 text-[var(--dark)] border border-[var(--card-border)] hover:bg-[var(--wraith-gold)] hover:text-[var(--dark)]',
  ghost: 'bg-transparent text-[var(--dark)] border border-[var(--dark)]/20 hover:bg-[var(--wraith-gold)] hover:text-[var(--dark)]',
};

const sizes = {
  sm: 'px-5 py-2 text-sm',
  md: 'px-7 py-3 text-base',
  lg: 'px-9 py-4 text-lg',
};

export function PillButton({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  disabled,
  className = '',
}: PillButtonProps) {
  const classes = `
    inline-flex items-center justify-center gap-2
    rounded-[50px] font-medium transition-colors
    ${variants[variant]}
    ${sizes[size]}
    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
    ${className}
  `;

  const motionProps = {
    whileHover: disabled ? undefined : { scale: 1.03 },
    whileTap: disabled ? undefined : { scale: 0.97 },
  };

  if (href && !disabled) {
    return (
      <motion.div {...motionProps}>
        <Link href={href} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      className={classes}
      onClick={onClick}
      disabled={disabled}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
