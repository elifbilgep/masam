interface PixelTextProps {
  children: string;
  className?: string;
}

export function PixelText({ children, className = '' }: PixelTextProps) {
  return (
    <span className={`font-[family-name:var(--font-pixel)] pixel-gradient ${className}`}>
      {children}
    </span>
  );
}
