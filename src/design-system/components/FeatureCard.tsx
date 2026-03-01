'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
  gradient?: string;
  badge?: string;
  disabled?: boolean;
}

export function FeatureCard({ title, description, icon, href, gradient, badge, disabled }: FeatureCardProps) {
  const content = (
    <motion.div
      className={`glass p-8 flex flex-col gap-4 h-full ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
      whileHover={disabled ? undefined : { y: -8, boxShadow: '0 16px 48px rgba(0,0,0,0.1)' }}
      transition={{ duration: 0.3 }}
    >
      <div
        className="w-14 h-14 rounded-[14px] flex items-center justify-center text-2xl"
        style={{ background: gradient || 'linear-gradient(135deg, #7B2D8E, #a855f7)' }}
      >
        {icon}
      </div>
      <div className="flex items-center gap-2">
        <h3 className="text-xl font-semibold text-[var(--dark)]">{title}</h3>
        {badge && (
          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-[var(--wraith-gold)]/20 text-[var(--wraith-purple)]">
            {badge}
          </span>
        )}
      </div>
      <p className="text-[var(--mid)] text-sm leading-relaxed flex-1">{description}</p>
      {!disabled && (
        <span className="text-sm font-medium text-[var(--wraith-purple)] mt-auto">
          Try it &rarr;
        </span>
      )}
    </motion.div>
  );

  if (disabled) return content;

  return (
    <Link href={href} className="no-underline block h-full">
      {content}
    </Link>
  );
}
