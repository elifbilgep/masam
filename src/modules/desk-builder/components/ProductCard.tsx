'use client';

import { motion } from 'framer-motion';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  thumbnailUrl: string | undefined;
  isLoading: boolean;
  hasError: boolean;
  isPlaced: boolean;
  onAdd: (productId: string) => void;
  onRemoveOne: (productId: string) => void;
}

export function ProductCard({
  product,
  thumbnailUrl,
  isLoading,
  hasError,
  isPlaced,
  onAdd,
  onRemoveOne,
}: ProductCardProps) {
  return (
    <div className="relative flex-shrink-0 w-28 h-36 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center overflow-hidden select-none">
      {/* Thumbnail area */}
      <div className="w-full h-20 flex items-center justify-center bg-white/[0.02]">
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-white/20 border-t-[var(--wraith-purple)] rounded-full animate-spin" />
        ) : hasError || !thumbnailUrl ? (
          <span className="text-3xl">{product.thumbnail}</span>
        ) : (
          <img
            src={thumbnailUrl}
            alt={product.name}
            className="w-20 h-20 object-contain"
            draggable={false}
          />
        )}
      </div>

      {/* Name - clickable link if url exists */}
      <div className="flex items-center px-1.5">
        {product.url ? (
          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] text-white/70 leading-tight text-center line-clamp-2 hover:text-[var(--wraith-purple)] transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            {product.name}
          </a>
        ) : (
          <span className="text-[10px] text-white/70 leading-tight text-center line-clamp-2">
            {product.name}
          </span>
        )}
      </div>

      {/* Add / Remove button */}
      <div className="mt-auto pb-1.5 px-1.5 w-full">
        {isPlaced ? (
          <button
            className="w-full py-1 rounded-lg bg-red-500/20 hover:bg-red-500/40 text-red-400 text-[10px] font-medium transition-colors"
            onClick={() => onRemoveOne(product.id)}
          >
            Kaldır
          </button>
        ) : (
          <motion.button
            className="w-full py-1 rounded-lg bg-[var(--wraith-purple)]/20 hover:bg-[var(--wraith-purple)]/40 text-[var(--wraith-purple)] text-[10px] font-medium transition-colors"
            onClick={() => onAdd(product.id)}
            whileTap={{ scale: 0.95 }}
          >
            Ekle
          </motion.button>
        )}
      </div>
    </div>
  );
}
