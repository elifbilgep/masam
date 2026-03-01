'use client';

import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useUploadStore } from '../hooks/useUploadStore';

function resizeImage(file: File, maxSize: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let { width, height } = img;
      if (width > maxSize || height > maxSize) {
        const ratio = Math.min(maxSize / width, maxSize / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return reject(new Error('Canvas not supported'));
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = url;
  });
}

export function PhotoUploader() {
  const uploadedImage = useUploadStore((s) => s.uploadedImage);
  const setUploadedImage = useUploadStore((s) => s.setUploadedImage);
  const setStep = useUploadStore((s) => s.setStep);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    async (file: File) => {
      if (!file.type.startsWith('image/')) return;
      const base64 = await resizeImage(file, 1024);
      setUploadedImage(base64);
    },
    [setUploadedImage],
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback(() => setIsDragging(false), []);

  const onFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  return (
    <div className="max-w-xl mx-auto p-6 w-full">
      <h2 className="text-gray-900 text-2xl font-semibold text-center mb-2">
        Masa Fotoğrafını Yükle
      </h2>
      <p className="text-gray-500 text-center mb-8">
        Sürükle bırak veya tıkla, mevcut masanın fotoğrafını seç
      </p>

      {!uploadedImage ? (
        <motion.div
          className={`relative border-2 border-dashed rounded-[20px] p-12 text-center cursor-pointer transition-colors ${
            isDragging
              ? 'border-[var(--wraith-purple)] bg-[var(--wraith-purple)]/5'
              : 'border-gray-300 hover:border-[var(--wraith-gold)] bg-white/65 backdrop-blur-[20px]'
          }`}
          onClick={() => inputRef.current?.click()}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <span className="text-5xl block mb-4">📸</span>
          <p className="text-gray-600 font-medium mb-1">Fotoğrafını buraya bırak</p>
          <p className="text-gray-400 text-sm">veya dosya seçmek için tıkla</p>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={onFileChange}
          />
        </motion.div>
      ) : (
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="rounded-[20px] overflow-hidden bg-white/65 backdrop-blur-[20px] border border-black/6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={uploadedImage} alt="Yüklenen masa" className="w-full" />
          </div>
          <div className="flex items-center justify-center gap-3">
            <motion.button
              className="px-5 py-2.5 rounded-[50px] text-gray-500 hover:text-[var(--wraith-gold)] transition-colors text-sm"
              onClick={() => setUploadedImage('')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Fotoğrafı Değiştir
            </motion.button>
            <motion.button
              className="px-7 py-3 rounded-[50px] bg-[var(--wraith-purple)] text-white font-medium hover:bg-[var(--wraith-gold)] hover:text-[var(--dark)] transition-colors"
              onClick={() => setStep('purpose')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Devam Et
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
