import { create } from 'zustand';
import { Purpose, DreamStep, ProductSlot } from '../types';

interface DreamStore {
  currentStep: DreamStep;
  selectedPurpose: Purpose | null;
  selectedVibe: string | null;
  productSlots: ProductSlot[];
  generatedImageUrl: string | null;
  isGenerating: boolean;
  error: string | null;

  setStep: (step: DreamStep) => void;
  setPurpose: (purpose: Purpose) => void;
  setVibe: (vibeId: string) => void;
  setProductSlots: (slots: ProductSlot[]) => void;
  updateSlot: (index: number, productId: string) => void;
  setGeneratedImageUrl: (url: string | null) => void;
  setIsGenerating: (val: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  currentStep: 'purpose' as DreamStep,
  selectedPurpose: null as Purpose | null,
  selectedVibe: null as string | null,
  productSlots: [] as ProductSlot[],
  generatedImageUrl: null as string | null,
  isGenerating: false,
  error: null as string | null,
};

export const useDreamStore = create<DreamStore>((set) => ({
  ...initialState,
  setStep: (step) => set({ currentStep: step }),
  setPurpose: (purpose) => set({ selectedPurpose: purpose }),
  setVibe: (vibeId) => set({ selectedVibe: vibeId }),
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
