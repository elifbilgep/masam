'use client';

import { useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUploadStore } from '../hooks/useUploadStore';
import { PhotoUploader } from './PhotoUploader';
import { PurposeSelector } from './PurposeSelector';
import { VibeSelector } from './VibeSelector';
import { ProductSelector } from './ProductSelector';
import { LoadingSpinner } from '@/design-system/components/LoadingSpinner';
import { catalog, getCatalogProductImages } from '@/shared/data/catalog';
import { vibes } from '@/shared/data/vibes';
import { assignVibeSlots } from '../utils/slotAssigner';
import { purposes } from '../data/purposes';

interface StepControllerProps {
  onBack?: () => void;
}

const stepLabels = ['Yükle', 'Amaç', 'Vibe', 'Ürünler', 'Oluştur', 'Sonuç'];

export default function StepController({ onBack }: StepControllerProps) {
  const currentStep = useUploadStore((s) => s.currentStep);
  const uploadedImage = useUploadStore((s) => s.uploadedImage);
  const selectedPurpose = useUploadStore((s) => s.selectedPurpose);
  const selectedVibe = useUploadStore((s) => s.selectedVibe);
  const productSlots = useUploadStore((s) => s.productSlots);
  const generatedImageUrl = useUploadStore((s) => s.generatedImageUrl);
  const error = useUploadStore((s) => s.error);
  const setStep = useUploadStore((s) => s.setStep);
  const setProductSlots = useUploadStore((s) => s.setProductSlots);
  const setGeneratedImageUrl = useUploadStore((s) => s.setGeneratedImageUrl);
  const setIsGenerating = useUploadStore((s) => s.setIsGenerating);
  const setError = useUploadStore((s) => s.setError);
  const reset = useUploadStore((s) => s.reset);

  const stepIndex = stepLabels.indexOf(
    currentStep === 'upload' ? 'Yükle' :
    currentStep === 'purpose' ? 'Amaç' :
    currentStep === 'vibe' ? 'Vibe' :
    currentStep === 'products' ? 'Ürünler' :
    currentStep === 'generating' ? 'Oluştur' : 'Sonuç'
  );

  const handleGenerate = useCallback(async () => {
    if (!selectedPurpose || !selectedVibe || !uploadedImage) return;

    const purpose = purposes.find((p) => p.id === selectedPurpose);
    let slots = productSlots;
    if (slots.length === 0 && purpose) {
      slots = assignVibeSlots(purpose.categories, selectedVibe, selectedPurpose);
      setProductSlots(slots);
    }

    setStep('generating');
    setIsGenerating(true);
    setError(null);
    setGeneratedImageUrl(null);

    const productIds = slots.map((s) => s.productId);
    const productImages = getCatalogProductImages(productIds);
    const removeBackground = useUploadStore.getState().removeBackground;

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'reimagine',
          snapshot: uploadedImage,
          vibe: selectedVibe,
          purpose: selectedPurpose,
          products: productIds,
          productImages,
          options: { removeBackground },
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');

      setGeneratedImageUrl(data.imageUrl);
      setStep('result');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation failed');
    } finally {
      setIsGenerating(false);
    }
  }, [selectedPurpose, selectedVibe, uploadedImage, productSlots, setStep, setProductSlots, setIsGenerating, setError, setGeneratedImageUrl]);

  return (
    <div className="flex flex-col h-full">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-black/6">
        <div className="flex items-center gap-4">
          {onBack && (
            <button
              onClick={onBack}
              className="text-gray-400 hover:text-[var(--wraith-gold)] transition-colors text-sm"
            >
              &larr; Geri
            </button>
          )}
          <h1 className="text-gray-900 font-semibold">Yükle & Yeniden Tasarla</h1>
        </div>

        {/* Step indicators */}
        <div className="hidden sm:flex items-center gap-2">
          {stepLabels.map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium ${
                  i <= stepIndex
                    ? 'bg-[var(--wraith-purple)] text-white'
                    : 'bg-gray-200 text-gray-400'
                }`}
              >
                {i + 1}
              </div>
              <span className={`text-xs ${i <= stepIndex ? 'text-gray-600' : 'text-gray-300'}`}>
                {label}
              </span>
              {i < stepLabels.length - 1 && (
                <div className={`w-6 h-px ${i < stepIndex ? 'bg-[var(--wraith-purple)]' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="w-20" />
      </div>

      {/* Content */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {currentStep === 'upload' && (
            <motion.div
              key="upload"
              className="absolute inset-0 flex items-center justify-center overflow-y-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <PhotoUploader />
            </motion.div>
          )}

          {currentStep === 'purpose' && (
            <motion.div
              key="purpose"
              className="absolute inset-0 flex items-center justify-center overflow-y-auto"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <PurposeSelector />
            </motion.div>
          )}

          {currentStep === 'vibe' && (
            <motion.div
              key="vibe"
              className="absolute inset-0 flex items-center justify-center overflow-y-auto"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <VibeSelector />
            </motion.div>
          )}

          {currentStep === 'products' && (
            <motion.div
              key="products"
              className="absolute inset-0 flex items-center justify-center overflow-y-auto"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <ProductSelector onGenerate={handleGenerate} />
            </motion.div>
          )}

          {currentStep === 'generating' && (
            <motion.div
              key="generating"
              className="absolute inset-0 flex flex-col items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {error ? (
                <>
                  <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mb-4">
                    <span className="text-red-500 text-2xl">!</span>
                  </div>
                  <p className="text-gray-900 text-lg font-medium mb-2">Oluşturma Başarısız</p>
                  <p className="text-red-500 text-sm mb-6">{error}</p>
                  <div className="flex items-center gap-4">
                    <motion.button
                      className="px-5 py-2.5 rounded-[50px] text-gray-500 hover:text-[var(--wraith-gold)] transition-colors"
                      onClick={() => { setError(null); setStep('products'); }}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      &larr; Geri
                    </motion.button>
                    <motion.button
                      className="px-6 py-2.5 rounded-[50px] bg-[var(--wraith-purple)] text-white font-medium hover:bg-[var(--wraith-gold)] hover:text-[var(--dark)] transition-colors"
                      onClick={() => { setError(null); handleGenerate(); }}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      Tekrar Dene
                    </motion.button>
                  </div>
                </>
              ) : (
                <>
                  <LoadingSpinner size={60} className="mb-6" />
                  <p className="text-gray-900 text-lg font-medium">Masanız oluşturuluyor...</p>
                  <p className="text-gray-400 text-sm mt-2">FLUX Edit ile yeniden tasarlanıyor</p>
                </>
              )}
            </motion.div>
          )}

          {currentStep === 'result' && (
            <motion.div
              key="result"
              className="absolute inset-0 overflow-y-auto"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="max-w-4xl mx-auto p-6">
                <motion.h2
                  className="text-gray-900 text-3xl font-semibold mb-2 text-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  Yeniden Tasarlanan Masanız
                </motion.h2>

                {/* Vibe & Amaç bilgisi */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                  {selectedVibe && (() => {
                    const vibe = vibes.find((v) => v.id === selectedVibe);
                    return vibe ? (
                      <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${vibe.gradient} ${
                        vibe.id === 'minimal' || vibe.id === 'pink' ? 'text-gray-800' : 'text-white'
                      }`}>
                        {vibe.emoji} {vibe.name}
                      </span>
                    ) : null;
                  })()}
                  {selectedPurpose && (() => {
                    const purpose = purposes.find((p) => p.id === selectedPurpose);
                    return purpose ? (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--wraith-purple)]/10 text-[var(--wraith-purple)]">
                        {purpose.emoji} {purpose.name}
                      </span>
                    ) : null;
                  })()}
                </div>

                {/* Sonuç görseli */}
                <motion.div
                  className="rounded-[20px] overflow-hidden bg-white/65 backdrop-blur-[20px] border border-black/6 mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="px-4 py-2 border-b border-black/6 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Sonuç</span>
                    {generatedImageUrl && (
                      <a
                        href={generatedImageUrl}
                        download="wraith-desk-reimagined.png"
                        target="_blank"
                        className="text-xs text-[var(--wraith-purple)] hover:text-[var(--wraith-gold)] no-underline"
                      >
                        İndir
                      </a>
                    )}
                  </div>
                  {generatedImageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={generatedImageUrl} alt="Yeniden tasarlanan masa" className="w-full" />
                  ) : (
                    <div className="aspect-video flex items-center justify-center text-gray-400 text-sm">
                      Oluşturulamadı
                    </div>
                  )}
                </motion.div>

                {/* Ürün kartları */}
                {productSlots.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    {productSlots.map((slot, i) => {
                      const product = catalog.find((p) => p.id === slot.productId);
                      if (!product) return null;
                      return (
                        <motion.a
                          key={`${slot.category}-${i}`}
                          href={product.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 rounded-[16px] bg-white/65 backdrop-blur-[20px] border border-black/6 flex flex-col items-center gap-2 no-underline hover:border-[var(--wraith-purple)] transition-colors"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 + i * 0.1 }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-16 h-16 object-contain"
                          />
                          <p className="text-gray-900 text-xs font-medium text-center leading-tight truncate w-full">{product.name}</p>
                          <p className="text-gray-400 text-[10px]">{product.brand}</p>
                        </motion.a>
                      );
                    })}
                  </div>
                )}

                <div className="flex items-center justify-center gap-4">
                  <motion.button
                    className="px-6 py-3 rounded-[50px] bg-[var(--wraith-purple)] text-white font-medium hover:bg-[var(--wraith-gold)] hover:text-[var(--dark)] transition-colors"
                    onClick={reset}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Baştan Başla
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
