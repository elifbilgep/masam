import { create } from 'zustand';
import { Purpose, UploadStep, ProductSlot } from '../types';

interface UploadStore {
  currentStep: UploadStep;
  uploadedImage: string | null;
  selectedPurpose: Purpose | null;
  selectedVibe: string | null;
  removeBackground: boolean;
  productSlots: ProductSlot[];
  generatedImageUrl: string | null;
  isGenerating: boolean;
  error: string | null;

  setStep: (step: UploadStep) => void;
  setUploadedImage: (base64: string) => void;
  setPurpose: (purpose: Purpose) => void;
  setVibe: (vibeId: string) => void;
  setRemoveBackground: (val: boolean) => void;
  setProductSlots: (slots: ProductSlot[]) => void;
  updateSlot: (index: number, productId: string) => void;
  setGeneratedImageUrl: (url: string | null) => void;
  setIsGenerating: (val: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  currentStep: 'upload' as UploadStep,
  uploadedImage: null as string | null,
  selectedPurpose: null as Purpose | null,
  selectedVibe: null as string | null,
  removeBackground: false,
  productSlots: [] as ProductSlot[],
  generatedImageUrl: null as string | null,
  isGenerating: false,
  error: null as string | null,
};

export const useUploadStore = create<UploadStore>((set) => ({
  ...initialState,
  setStep: (step) => set({ currentStep: step }),
  setUploadedImage: (base64) => set({ uploadedImage: base64 }),
  setPurpose: (purpose) => set({ selectedPurpose: purpose }),
  setVibe: (vibeId) => set({ selectedVibe: vibeId }),
  setRemoveBackground: (val) => set({ removeBackground: val }),
  setProductSlots: (slots) => set({ productSlots: slots }),
  updateSlot: (index, productId) =>
    set((state) => ({
      productSlots: state.productSlots.map((slot, i) =>
        i === index ? { ...slot, productId } : slot
      ),
    })),
  setGeneratedImageUrl: (url) => set({ generatedImageUrl: url }),
  setIsGenerating: (val) => set({ isGenerating: val }),
  setError: (error) => set({ error }),
  reset: () => set(initialState),
}));
