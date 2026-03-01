'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CategoryTabBar, TabId } from './CategoryTabBar';
import { ProductCard } from './ProductCard';
import { useThumbnailStore } from '../hooks/useThumbnailStore';
import { useDeskStore } from '../hooks/useDeskStore';
import { products } from '../data/products';
import { ProductCategory } from '../types';

const deskColors: { id: string; label: string; color: string; legColor: string }[] = [
  { id: 'walnut',   label: 'Ceviz',        color: '#3d2b1f', legColor: '#2a1f14' },
  { id: 'oak',      label: 'Me\u015Fe',     color: '#b08952', legColor: '#8a6a3e' },
  { id: 'maple',    label: 'Ak\u00E7aa\u011Fa\u00E7', color: '#d4a96a', legColor: '#b08952' },
  { id: 'ebony',    label: 'Abanoz',       color: '#1a1a1a', legColor: '#111111' },
  { id: 'white',    label: 'Beyaz',        color: '#e8e4df', legColor: '#c5c0b8' },
  { id: 'gray',     label: 'Gri',          color: '#6b6b6b', legColor: '#4a4a4a' },
  { id: 'cherry',   label: 'Kiraz',        color: '#8b3a3a', legColor: '#6b2a2a' },
  { id: 'black',    label: 'Siyah',        color: '#0f0f0f', legColor: '#080808' },
];

export function BottomPanel() {
  const [activeTab, setActiveTab] = useState<TabId>('keyboard');

  const activeCategory = useThumbnailStore((s) => s.activeCategory);
  const thumbnails = useThumbnailStore((s) => s.thumbnails);
  const loading = useThumbnailStore((s) => s.loading);
  const errors = useThumbnailStore((s) => s.errors);
  const setActiveCategory = useThumbnailStore((s) => s.setActiveCategory);
  const generateForCategory = useThumbnailStore((s) => s.generateForCategory);
  const cleanup = useThumbnailStore((s) => s.cleanup);

  const addProduct = useDeskStore((s) => s.addProduct);
  const removeProduct = useDeskStore((s) => s.removeProduct);
  const placedProducts = useDeskStore((s) => s.placedProducts);
  const deskColor = useDeskStore((s) => s.deskColor);
  const setDeskColor = useDeskStore((s) => s.setDeskColor);

  useEffect(() => {
    generateForCategory(activeCategory);
    return () => cleanup();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleTabSelect = (tab: TabId) => {
    setActiveTab(tab);
    if (tab !== 'desk') {
      setActiveCategory(tab as ProductCategory);
    }
  };

  const categoryProducts = activeTab !== 'desk'
    ? products.filter((p) => p.category === activeTab)
    : [];

  const isPlaced = (productId: string) =>
    placedProducts.some((p) => p.productId === productId);

  const handleAdd = (productId: string) => {
    if (isPlaced(productId)) return;
    const randomX = (Math.random() - 0.5) * 2;
    const randomZ = (Math.random() - 0.5) * 1;
    addProduct(productId, [randomX, 0, randomZ]);
  };

  const handleRemoveOne = (productId: string) => {
    const instance = placedProducts.findLast((p) => p.productId === productId);
    if (instance) removeProduct(instance.instanceId);
  };

  return (
    <div className="border-t border-white/10 bg-black/60 backdrop-blur-xl">
      <CategoryTabBar activeTab={activeTab} onSelect={handleTabSelect} />

      <div className="relative h-40 overflow-hidden">
        <AnimatePresence mode="wait">
          {activeTab === 'desk' ? (
            <motion.div
              key="desk"
              className="flex gap-3 px-4 pb-3 overflow-x-auto scrollbar-hide h-full items-center"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.2 }}
            >
              {deskColors.map((dc) => (
                <button
                  key={dc.id}
                  onClick={() => setDeskColor(dc.color)}
                  className={`relative flex-shrink-0 w-28 h-36 rounded-xl border flex flex-col items-center justify-center gap-3 cursor-pointer transition-all ${
                    deskColor === dc.color
                      ? 'border-[var(--wraith-purple)] bg-white/10 ring-1 ring-[var(--wraith-purple)]'
                      : 'border-white/10 bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {/* Color preview — desk shape */}
                  <div className="relative">
                    <div
                      className="w-20 h-12 rounded-md"
                      style={{ backgroundColor: dc.color }}
                    />
                    {/* Mini legs */}
                    <div className="flex justify-between px-1 -mt-px">
                      <div className="w-1.5 h-4 rounded-b-sm" style={{ backgroundColor: dc.legColor }} />
                      <div className="w-1.5 h-4 rounded-b-sm" style={{ backgroundColor: dc.legColor }} />
                    </div>
                  </div>
                  <span className="text-[11px] text-white/70">{dc.label}</span>
                  {deskColor === dc.color && (
                    <motion.div
                      layoutId="deskCheck"
                      className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[var(--wraith-purple)] flex items-center justify-center text-white text-[10px]"
                    >
                      ✓
                    </motion.div>
                  )}
                </button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              className="flex gap-3 px-4 pb-3 overflow-x-auto scrollbar-hide h-full items-center"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.2 }}
            >
              {categoryProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  thumbnailUrl={thumbnails[product.id]}
                  isLoading={!!loading[product.id]}
                  hasError={!!errors[product.id]}
                  isPlaced={isPlaced(product.id)}
                  onAdd={handleAdd}
                  onRemoveOne={handleRemoveOne}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
