'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface GlassNavProps {
  variant?: 'landing' | 'home';
}

const landingLinks = [
  { href: '#features', label: 'Özellikler' },
  { href: '#flow', label: 'Nasıl çalışır' },
  { href: '#vibes', label: 'Vibelar' },
];

const homeLinks = [
  { href: '/home', label: 'Ana Sayfa' },
  { href: '/home#desks', label: 'Masalarım' },
  { href: '/home#products', label: 'Ürünler' },
  { href: '/home#gallery', label: 'Galeri' },
];

export function GlassNav({ variant = 'landing' }: GlassNavProps) {
  const links = variant === 'home' ? homeLinks : landingLinks;

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        background: 'rgba(200,201,205,0.15)',
        backdropFilter: 'blur(50px) saturate(120%)',
        WebkitBackdropFilter: 'blur(50px) saturate(120%)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-2.5 no-underline">
          <div className="w-8 h-8 rounded-lg bg-[var(--dark)] flex items-center justify-center text-white font-bold text-sm">
            W
          </div>
          <span className="font-medium text-[var(--dark)] text-sm">
            Wraith Studio
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-[var(--mid)] hover:text-[var(--wraith-gold)] transition-colors no-underline"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
