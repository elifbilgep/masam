'use client';

import { motion } from 'framer-motion';
import { useDeskStore } from '../hooks/useDeskStore';
import { products } from '../data/products';

interface ResultViewProps {
  onStartOver: () => void;
}

export function ResultView({ onStartOver }: ResultViewProps) {
  const generatedImageUrl = useDeskStore((s) => s.generatedImageUrl);
  const placedProducts = useDeskStore((s) => s.placedProducts);
  const selectedVibe = useDeskStore((s) => s.selectedVibe);

  const usedProducts = [...new Set(placedProducts.map((p) => p.productId))]
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => !!p);

  return (
    <div className="max-w-4xl mx-auto p-6 text-center">
      <motion.h2
        className="text-white text-3xl font-semibold mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Masa Düzenin
      </motion.h2>

      {generatedImageUrl && (
        <motion.div
          className="rounded-[20px] overflow-hidden mb-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={generatedImageUrl}
            alt="Oluşturulan masa düzeni"
            className="w-full"
          />
        </motion.div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
        {usedProducts.map((product) =>
          product.url ? (
            <a
              key={product.id}
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 rounded-full text-xs bg-white/10 text-white/70 hover:bg-[var(--wraith-purple)]/20 hover:text-[var(--wraith-purple)] transition-colors no-underline"
            >
              {product.name}
            </a>
          ) : (
            <span
              key={product.id}
              className="px-3 py-1 rounded-full text-xs bg-white/10 text-white/70"
            >
              {product.name}
            </span>
          )
        )}
        {selectedVibe && (
          <span className="px-3 py-1 rounded-full text-xs bg-[var(--wraith-purple)]/20 text-[var(--wraith-purple)]">
            {selectedVibe}
          </span>
        )}
      </div>

      <div className="flex items-center justify-center gap-4">
        {generatedImageUrl && (
          <motion.a
            href={generatedImageUrl}
            download="wraith-desk-setup.png"
            target="_blank"
            className="px-6 py-3 rounded-[50px] bg-white/10 text-white font-medium hover:bg-[var(--wraith-gold)] hover:text-[var(--dark)] transition-colors no-underline"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            İndir
          </motion.a>
        )}
        <motion.button
          className="px-6 py-3 rounded-[50px] bg-[var(--wraith-purple)] text-white font-medium hover:bg-[var(--wraith-gold)] hover:text-[var(--dark)] transition-colors"
          onClick={onStartOver}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Baştan Başla
        </motion.button>
      </div>
    </div>
  );
}
