import { ReactNode } from 'react';

interface SectionHeadingProps {
  title: ReactNode;
  subtitle?: string;
  light?: boolean;
  className?: string;
}

export function SectionHeading({ title, subtitle, light = false, className = '' }: SectionHeadingProps) {
  return (
    <div className={`text-center mb-12 ${className}`}>
      <h2 className={`font-[family-name:var(--font-instrument-serif)] text-4xl md:text-5xl mb-4 ${light ? 'text-white' : 'text-[var(--dark)]'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg max-w-2xl mx-auto ${light ? 'text-white/60' : 'text-[var(--mid)]'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
