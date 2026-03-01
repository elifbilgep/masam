'use client';

import { useCallback } from 'react';
import { motion } from 'framer-motion';
import { useUploadStore } from '../hooks/useUploadStore';
import { purposes } from '../data/purposes';
import { catalog } from '@/shared/data/catalog';
import { categoryLabels } from '@/shared/data/products';
import { assignVibeSlots, getRandomDifferentProduct } from '../utils/slotAssigner';
import { staggerContainer, fadeInUp } from '@/design-system/animations';

interface ProductSelectorProps {
  onGenerate: () => void;
}

export function ProductSelector({ onGenerate }: ProductSelectorProps) {
  const selectedPurpose = useUploadStore((s) => s.selectedPurpose);
  const selectedVibe = useUploadStore((s) => s.selectedVibe);
  const productSlots = useUploadStore((s) => s.productSlots);
  const setProductSlots = useUploadStore((s) => s.setProductSlots);
  const updateSlot = useUploadStore((s) => s.updateSlot);
  const setStep = useUploadStore((s) => s.setStep);

  const purpose = purposes.find((p) => p.id === selectedPurpose);
  const categories = purpose?.categories ?? [];

  const handleChooseMyself = useCallback(() => {
    const slots = assignVibeSlots(categories, selectedVibe ?? '', selectedPurpose ?? undefined);
    setProductSlots(slots);
  }, [categories, selectedVibe, selectedPurpose, setProductSlots]);

  const handleAutoAssign = useCallback(() => {
    const slots = assignVibeSlots(categories, selectedVibe ?? '', selectedPurpose ?? undefined);
    setProductSlots(slots);
    onGenerate();
  }, [categories, selectedVibe, selectedPurpose, setProductSlots, onGenerate]);

  const handleSwap = useCallback(
    (index: number) => {
      const slot = productSlots[index];
      const newId = getRandomDifferentProduct(slot.category, slot.productId, selectedVibe ?? undefined, selectedPurpose ?? undefined);
      updateSlot(index, newId);
    },
    [productSlots, selectedVibe, selectedPurpose, updateSlot],
  );

  if (productSlots.length === 0) {
    return (
      <div className="max-w-xl mx-auto p-6 w-full">
        <h2 className="text-gray-900 text-2xl font-semibold text-center mb-2">
          Ürün Seçimi
        </h2>
        <p className="text-gray-500 text-center mb-8">
          Çevre birimlerini seç veya biz senin için seçelim
        </p>

        <div className="flex flex-col items-center gap-4">
          <motion.button
            className="w-full max-w-sm px-7 py-4 rounded-[20px] bg-white/65 backdrop-blur-[20px] border border-black/6 text-gray-900 font-medium hover:border-[var(--wraith-gold)] transition-colors text-left"
            onClick={handleChooseMyself}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-lg block">Kendim seçmek istiyorum</span>
            <span className="text-gray-500 text-sm block mt-1">
              Ürünlerimi kendim belirleyeceğim
            </span>
          </motion.button>

          <motion.button
            className="w-full max-w-sm px-7 py-4 rounded-[20px] bg-[var(--wraith-purple)] text-white font-medium hover:bg-[var(--wraith-gold)] hover:text-[var(--dark)] transition-colors text-left"
            onClick={handleAutoAssign}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-lg block">Sen seç</span>
            <span className="text-white/70 text-sm block mt-1">
              Vibe&apos;ına uygun ürünleri seç ve hemen oluştur
            </span>
          </motion.button>
        </div>

        <div className="flex items-center justify-center mt-8">
          <motion.button
            className="px-6 py-3 rounded-[50px] text-gray-500 hover:text-[var(--wraith-gold)] transition-colors"
            onClick={() => setStep('vibe')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            &larr; Geri
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 w-full">
      <h2 className="text-gray-900 text-2xl font-semibold text-center mb-2">
        Ürünlerin
      </h2>
      <p className="text-gray-500 text-center mb-8">
        Herhangi bir ürünü değiştirmek için &quot;Değiştir&quot;e bas
      </p>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {productSlots.map((slot, index) => {
          const product = catalog.find((p) => p.id === slot.productId);
          if (!product) return null;
          return (
            <motion.div
              key={`${slot.category}-${index}`}
              className="p-4 rounded-[20px] bg-white/65 backdrop-blur-[20px] border border-black/6 flex items-center gap-4"
              variants={fadeInUp}
            >
              {product.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-14 h-14 object-contain rounded-lg bg-gray-50 shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-lg bg-gray-100 shrink-0 flex items-center justify-center text-gray-300 text-xs">
                  ?
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-gray-400 text-xs uppercase tracking-wider">
                  {categoryLabels[slot.category] ?? slot.category}
                </p>
                <p className="text-gray-900 font-medium truncate text-sm">{product.name}</p>
                {product.color && (
                  <p className="text-gray-400 text-xs truncate">{product.brand} &middot; {product.color}</p>
                )}
              </div>
              <motion.button
                className="px-3 py-1.5 rounded-[50px] bg-gray-100 text-gray-600 text-xs font-medium hover:bg-[var(--wraith-gold)] hover:text-[var(--dark)] transition-colors shrink-0"
                onClick={() => handleSwap(index)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Değiştir
              </motion.button>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="flex items-center justify-center gap-4 mt-8">
        <motion.button
          className="px-6 py-3 rounded-[50px] text-gray-500 hover:text-[var(--wraith-gold)] transition-colors"
          onClick={() => {
            setProductSlots([]);
            setStep('vibe');
          }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          &larr; Geri
        </motion.button>
        <motion.button
          className="px-7 py-3 rounded-[50px] bg-[var(--wraith-purple)] text-white font-medium hover:bg-[var(--wraith-gold)] hover:text-[var(--dark)] transition-colors"
          onClick={onGenerate}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Oluştur &rarr;
        </motion.button>
      </div>
    </div>
  );
}
