'use client';

import { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDeskStore } from '../hooks/useDeskStore';
import { DeskScene, DeskSceneHandle } from './DeskScene';
import { BottomPanel } from './BottomPanel';
import { VibeSelector } from './VibeSelector';
import { ResultView } from './ResultView';
import { SnapshotButton } from './SnapshotButton';
import { LoadingSpinner } from '@/design-system/components/LoadingSpinner';
import { products } from '../data/products';

interface StepControllerProps {
  onComplete?: (result: { imageUrl: string; products: string[]; vibe: string }) => void;
  onBack?: () => void;
}

const stepLabels = ['Kur', 'Vibe', 'Oluştur', 'Sonuç'];

export default function StepController({ onComplete, onBack }: StepControllerProps) {
  const sceneRef = useRef<DeskSceneHandle>(null);
  const currentStep = useDeskStore((s) => s.currentStep);
  const placedProducts = useDeskStore((s) => s.placedProducts);
  const selectedVibe = useDeskStore((s) => s.selectedVibe);
  const isGenerating = useDeskStore((s) => s.isGenerating);
  const error = useDeskStore((s) => s.error);
  const setStep = useDeskStore((s) => s.setStep);
  const setSnapshot = useDeskStore((s) => s.setSnapshot);
  const setGeneratedImage = useDeskStore((s) => s.setGeneratedImage);
  const setIsGenerating = useDeskStore((s) => s.setIsGenerating);
  const setError = useDeskStore((s) => s.setError);
  const reset = useDeskStore((s) => s.reset);

  const stepIndex = stepLabels.indexOf(
    currentStep === 'build' ? 'Kur' :
    currentStep === 'vibe' ? 'Vibe' :
    currentStep === 'generating' ? 'Oluştur' : 'Sonuç'
  );

  const handleNextFromBuild = () => {
    if (placedProducts.length === 0) return;
    const snapshot = sceneRef.current?.takeSnapshot();
    if (snapshot) setSnapshot(snapshot);
    setStep('vibe');
  };

  const handleGenerate = async () => {
    if (!selectedVibe) return;
    setStep('generating');
    setIsGenerating(true);
    setError(null);

    try {
      const snapshot = sceneRef.current?.takeSnapshot() || useDeskStore.getState().snapshotBase64;
      const productIds = [...new Set(placedProducts.map((p) => p.productId))];

      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          snapshot,
          vibe: selectedVibe,
          products: productIds,
          pipeline: useDeskStore.getState().selectedPipeline,
          options: { removeBackground: useDeskStore.getState().removeBackground },
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');

      setGeneratedImage(data.imageUrl);
      setStep('result');

      if (onComplete) {
        onComplete({
          imageUrl: data.imageUrl,
          products: productIds.map((id) => products.find((p) => p.id === id)?.name || id),
          vibe: selectedVibe,
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation failed');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleStartOver = () => {
    reset();
  };

  return (
    <div className="flex flex-col h-full">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div className="flex items-center gap-4">
          {onBack && (
            <button
              onClick={onBack}
              className="text-white/50 hover:text-[var(--wraith-gold)] transition-colors text-sm"
            >
              &larr; Geri
            </button>
          )}
          <h1 className="text-white font-semibold">3D Masa Kurucusu</h1>
        </div>

        {/* Step indicators */}
        <div className="hidden sm:flex items-center gap-2">
          {stepLabels.map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium ${
                  i <= stepIndex
                    ? 'bg-[var(--wraith-purple)] text-white'
                    : 'bg-white/10 text-white/30'
                }`}
              >
                {i + 1}
              </div>
              <span className={`text-xs ${i <= stepIndex ? 'text-white/70' : 'text-white/20'}`}>
                {label}
              </span>
              {i < stepLabels.length - 1 && (
                <div className={`w-8 h-px ${i < stepIndex ? 'bg-[var(--wraith-purple)]' : 'bg-white/10'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="w-20" />
      </div>

      {/* Content */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {currentStep === 'build' && (
            <motion.div
              key="build"
              className="absolute inset-0 flex flex-col"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="flex-1 relative min-h-0">
                <DeskScene ref={sceneRef} />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
                  <SnapshotButton
                    onClick={handleNextFromBuild}
                    disabled={placedProducts.length === 0}
                  >
                    Vibe Seç &rarr;
                  </SnapshotButton>
                </div>
              </div>
              <BottomPanel />
            </motion.div>
          )}

          {currentStep === 'vibe' && (
            <motion.div
              key="vibe"
              className="absolute inset-0 flex flex-col items-center justify-center"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <VibeSelector />
              <div className="flex items-center gap-4 mt-6">
                <button
                  onClick={() => setStep('build')}
                  className="px-6 py-3 rounded-[50px] text-white/50 hover:text-[var(--wraith-gold)] transition-colors"
                >
                  &larr; Geri
                </button>
                <SnapshotButton onClick={handleGenerate} disabled={!selectedVibe}>
                  Oluştur &rarr;
                </SnapshotButton>
              </div>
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
                  <div className="w-14 h-14 rounded-full bg-red-500/20 flex items-center justify-center mb-4">
                    <span className="text-red-400 text-2xl">!</span>
                  </div>
                  <p className="text-white text-lg font-medium mb-2">Oluşturma Başarısız</p>
                  <p className="text-red-400 text-sm mb-6">{error}</p>
                  <div className="flex items-center gap-4">
                    <motion.button
                      className="px-5 py-2.5 rounded-[50px] text-white/50 hover:text-[var(--wraith-gold)] transition-colors"
                      onClick={() => { setError(null); setStep('vibe'); }}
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
                  <p className="text-white text-lg font-medium">Masa düzenin oluşturuluyor...</p>
                  <p className="text-white/40 text-sm mt-2">Bu biraz zaman alabilir</p>
                </>
              )}
            </motion.div>
          )}

          {currentStep === 'result' && (
            <motion.div
              key="result"
              className="absolute inset-0 overflow-y-auto flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <ResultView onStartOver={handleStartOver} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
