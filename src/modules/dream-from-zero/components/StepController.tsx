'use client';

import { useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDreamStore } from '../hooks/useDreamStore';
import { vibes } from '@/shared/data/vibes';
import { catalog, getCatalogProductImages } from '@/shared/data/catalog';
import { categoryLabels } from '@/shared/data/products';
import { assignVibeSlots, getRandomDifferentProduct } from '../utils/slotAssigner';
import { buildDreamPrompt } from '../utils/promptBuilder';
import { staggerContainer, fadeInUp } from '@/design-system/animations';
import { LoadingSpinner } from '@/design-system/components/LoadingSpinner';
import { Purpose, PurposeConfig } from '../types';

const purposes: PurposeConfig[] = [
  {
    id: 'gaming',
    name: 'Gaming',
    emoji: '\u{1F3AE}',
    description: 'RGB ışıklı rekabetçi setup',
    categories: ['monitor', 'keyboard', 'mouse', 'mousepad', 'headset', 'case'],
  },
  {
    id: 'productivity',
    name: 'Üretkenlik',
    emoji: '\u{1F4BC}',
    description: 'Temiz ve verimli çalışma alanı',
    categories: ['monitor', 'keyboard', 'mouse', 'mousepad', 'headset'],
  },
  {
    id: 'streaming',
    name: 'Streaming',
    emoji: '\u{1F3AC}',
    description: 'Yayın için kamera hazır setup',
    categories: ['monitor', 'webcam', 'microphone', 'keyboard', 'mousepad', 'mouse'],
  },
];

const stepLabels = ['Amaç', 'Vibe', 'Ürünler', 'Oluştur', 'Sonuç'];

interface StepControllerProps {
  onBack?: () => void;
}

export default function StepController({ onBack }: StepControllerProps) {
  const currentStep = useDreamStore((s) => s.currentStep);
  const selectedPurpose = useDreamStore((s) => s.selectedPurpose);
  const selectedVibe = useDreamStore((s) => s.selectedVibe);
  const productSlots = useDreamStore((s) => s.productSlots);
  const generatedImageUrl = useDreamStore((s) => s.generatedImageUrl);
  const error = useDreamStore((s) => s.error);
  const setStep = useDreamStore((s) => s.setStep);
  const setPurpose = useDreamStore((s) => s.setPurpose);
  const setVibe = useDreamStore((s) => s.setVibe);
  const setProductSlots = useDreamStore((s) => s.setProductSlots);
  const updateSlot = useDreamStore((s) => s.updateSlot);
  const setGeneratedImageUrl = useDreamStore((s) => s.setGeneratedImageUrl);
  const setIsGenerating = useDreamStore((s) => s.setIsGenerating);
  const setError = useDreamStore((s) => s.setError);
  const reset = useDreamStore((s) => s.reset);

  const stepIndex = stepLabels.indexOf(
    currentStep === 'purpose' ? 'Amaç' :
    currentStep === 'vibe' ? 'Vibe' :
    currentStep === 'products' ? 'Ürünler' :
    currentStep === 'generating' ? 'Oluştur' : 'Sonuç'
  );

  const handleGenerate = useCallback(async () => {
    if (!selectedPurpose || !selectedVibe) return;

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
    const prompt = buildDreamPrompt(selectedVibe, selectedPurpose, slots);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'dream',
          vibe: selectedVibe,
          purpose: selectedPurpose,
          products: productIds,
          productImages,
          snapshot: productImages[0],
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
  }, [selectedPurpose, selectedVibe, productSlots, setStep, setProductSlots, setIsGenerating, setError, setGeneratedImageUrl]);

  const handleChooseMyself = useCallback(() => {
    const purpose = purposes.find((p) => p.id === selectedPurpose);
    if (!purpose || !selectedVibe) return;
    const slots = assignVibeSlots(purpose.categories, selectedVibe, selectedPurpose ?? undefined);
    setProductSlots(slots);
  }, [selectedPurpose, selectedVibe, setProductSlots]);

  const handleAutoAssign = useCallback(() => {
    const purpose = purposes.find((p) => p.id === selectedPurpose);
    if (!purpose || !selectedVibe) return;
    const slots = assignVibeSlots(purpose.categories, selectedVibe, selectedPurpose ?? undefined);
    setProductSlots(slots);
    // trigger generate after slots are set
    setTimeout(() => {
      useDreamStore.getState().productSlots = slots;
      handleGenerate();
    }, 0);
  }, [selectedPurpose, selectedVibe, setProductSlots, handleGenerate]);

  const handleSwap = useCallback(
    (index: number) => {
      const slot = productSlots[index];
      const newId = getRandomDifferentProduct(slot.category, slot.productId, selectedVibe ?? undefined, selectedPurpose ?? undefined);
      updateSlot(index, newId);
    },
    [productSlots, selectedVibe, selectedPurpose, updateSlot],
  );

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
          <h1 className="text-gray-900 font-semibold">Wraith ile Masanı Dekore Et</h1>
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
          {/* STEP: Purpose */}
          {currentStep === 'purpose' && (
            <motion.div
              key="purpose"
              className="absolute inset-0 flex items-center justify-center overflow-y-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <div className="max-w-2xl mx-auto p-6 w-full">
                <h2 className="text-gray-900 text-2xl font-semibold text-center mb-2">
                  Masanız Ne İçin?
                </h2>
                <p className="text-gray-500 text-center mb-8">
                  Hayalindeki masanın ana amacını seç
                </p>

                <motion.div
                  className="grid grid-cols-1 md:grid-cols-3 gap-4"
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                >
                  {purposes.map((purpose) => (
                    <motion.button
                      key={purpose.id}
                      className={`relative p-6 rounded-[20px] text-center transition-all bg-white/65 backdrop-blur-[20px] border ${
                        selectedPurpose === purpose.id
                          ? 'border-[var(--wraith-purple)] ring-2 ring-[var(--wraith-purple)]/20'
                          : 'border-black/6 hover:border-[var(--wraith-gold)]'
                      }`}
                      onClick={() => setPurpose(purpose.id)}
                      variants={fadeInUp}
                      whileHover={{ scale: 1.03, y: -4 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <span className="text-4xl block mb-3">{purpose.emoji}</span>
                      <span className="text-gray-900 font-semibold block">{purpose.name}</span>
                      <span className="text-gray-500 text-xs block mt-1">{purpose.description}</span>
                    </motion.button>
                  ))}
                </motion.div>

                <div className="flex items-center justify-center gap-4 mt-8">
                  <motion.button
                    className={`px-7 py-3 rounded-[50px] font-medium transition-colors ${
                      selectedPurpose
                        ? 'bg-[var(--wraith-purple)] text-white hover:bg-[var(--wraith-gold)] hover:text-[var(--dark)]'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                    onClick={() => selectedPurpose && setStep('vibe')}
                    disabled={!selectedPurpose}
                    whileHover={selectedPurpose ? { scale: 1.03 } : undefined}
                    whileTap={selectedPurpose ? { scale: 0.97 } : undefined}
                  >
                    Vibe Seç &rarr;
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP: Vibe */}
          {currentStep === 'vibe' && (
            <motion.div
              key="vibe"
              className="absolute inset-0 flex items-center justify-center overflow-y-auto"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <div className="max-w-3xl mx-auto p-6 w-full">
                <h2 className="text-gray-900 text-2xl font-semibold text-center mb-2">
                  Vibeni Seç
                </h2>
                <p className="text-gray-500 text-center mb-8">
                  Hayalindeki masanın estetiğini belirle
                </p>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {vibes.map((vibe) => (
                    <motion.button
                      key={vibe.id}
                      className={`relative p-6 rounded-[20px] text-center transition-all bg-gradient-to-br ${vibe.gradient} ${
                        selectedVibe === vibe.id
                          ? 'ring-2 ring-[var(--wraith-purple)] ring-offset-2 ring-offset-white'
                          : ''
                      }`}
                      onClick={() => setVibe(vibe.id)}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <span className="text-3xl block mb-2">{vibe.emoji}</span>
                      <span
                        className={`font-semibold block ${
                          vibe.id === 'minimal' || vibe.id === 'pink' ? 'text-gray-800' : 'text-white'
                        }`}
                      >
                        {vibe.name}
                      </span>
                      <span
                        className={`text-xs block mt-1 ${
                          vibe.id === 'minimal' || vibe.id === 'pink' ? 'text-gray-500' : 'text-white/50'
                        }`}
                      >
                        {vibe.description}
                      </span>
                      {selectedVibe === vibe.id && (
                        <motion.div
                          className="absolute inset-0 rounded-[20px] border-2 border-[var(--wraith-purple)]"
                          layoutId="dream-vibe-check"
                        />
                      )}
                    </motion.button>
                  ))}
                </div>

                <div className="flex items-center justify-center gap-4 mt-8">
                  <motion.button
                    className="px-6 py-3 rounded-[50px] text-gray-500 hover:text-[var(--wraith-gold)] transition-colors"
                    onClick={() => setStep('purpose')}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    &larr; Geri
                  </motion.button>
                  <motion.button
                    className={`px-7 py-3 rounded-[50px] font-medium transition-colors ${
                      selectedVibe
                        ? 'bg-[var(--wraith-purple)] text-white hover:bg-[var(--wraith-gold)] hover:text-[var(--dark)]'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                    onClick={() => selectedVibe && setStep('products')}
                    disabled={!selectedVibe}
                    whileHover={selectedVibe ? { scale: 1.03 } : undefined}
                    whileTap={selectedVibe ? { scale: 0.97 } : undefined}
                  >
                    Ürün Seç &rarr;
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP: Products */}
          {currentStep === 'products' && (
            <motion.div
              key="products"
              className="absolute inset-0 flex items-center justify-center overflow-y-auto"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              {productSlots.length === 0 ? (
                <div className="max-w-xl mx-auto p-6 w-full">
                  <h2 className="text-gray-900 text-2xl font-semibold text-center mb-2">
                    Ürün Seçimi
                  </h2>
                  <p className="text-gray-500 text-center mb-8">
                    Masanı Wraith ürünleriyle donat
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
              ) : (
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
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-14 h-14 object-contain rounded-lg bg-gray-50 shrink-0"
                          />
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
                      onClick={handleGenerate}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      Oluştur &rarr;
                    </motion.button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* STEP: Generating */}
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
                  <p className="text-gray-900 text-lg font-medium">Hayalindeki masa oluşturuluyor...</p>
                  <p className="text-gray-400 text-sm mt-2">Wraith ürünleriyle dekore ediliyor</p>
                </>
              )}
            </motion.div>
          )}

          {/* STEP: Result */}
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
                  Hayalindeki Wraith Masası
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
                        download="wraith-dream-desk.png"
                        target="_blank"
                        className="text-xs text-[var(--wraith-purple)] hover:text-[var(--wraith-gold)] no-underline"
                      >
                        İndir
                      </a>
                    )}
                  </div>
                  {generatedImageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={generatedImageUrl} alt="Wraith masa düzeni" className="w-full" />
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
