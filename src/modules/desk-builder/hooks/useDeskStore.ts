import { create } from 'zustand';
import { PlacedProduct, Step } from '../types';
import { PipelineId } from '@/shared/types/pipeline';

interface DeskStore {
  currentStep: Step;
  placedProducts: PlacedProduct[];
  selectedVibe: string | null;
  selectedPipeline: PipelineId;
  removeBackground: boolean;
  snapshotBase64: string | null;
  generatedImageUrl: string | null;
  isGenerating: boolean;
  isDragging: boolean;
  error: string | null;
  deskColor: string;
  addProduct: (productId: string, position: [number, number, number]) => void;
  removeProduct: (instanceId: string) => void;
  updateProductPosition: (instanceId: string, position: [number, number, number]) => void;
  updateProductRotation: (instanceId: string, rotation: number) => void;
  setIsDragging: (val: boolean) => void;
  setStep: (step: Step) => void;
  setVibe: (vibeId: string) => void;
  setPipeline: (pipeline: PipelineId) => void;
  setRemoveBackground: (val: boolean) => void;
  setSnapshot: (base64: string) => void;
  setGeneratedImage: (url: string) => void;
  setIsGenerating: (val: boolean) => void;
  setError: (error: string | null) => void;
  setDeskColor: (color: string) => void;
  reset: () => void;
}

let instanceCounter = 0;

const initialState = {
  currentStep: 'build' as Step,
  placedProducts: [] as PlacedProduct[],
  selectedVibe: null as string | null,
  selectedPipeline: 'flux-edit' as PipelineId,
  removeBackground: false,
  snapshotBase64: null as string | null,
  generatedImageUrl: null as string | null,
  isGenerating: false,
  isDragging: false,
  error: null as string | null,
  deskColor: '#3d2b1f',
};

export const useDeskStore = create<DeskStore>((set) => ({
  ...initialState,
  addProduct: (productId, position) =>
    set((state) => ({
      placedProducts: [
        ...state.placedProducts,
        { instanceId: `inst-${++instanceCounter}`, productId, position, rotation: 0 },
      ],
    })),
  removeProduct: (instanceId) =>
    set((state) => ({
      placedProducts: state.placedProducts.filter((p) => p.instanceId !== instanceId),
    })),
  updateProductPosition: (instanceId, position) =>
    set((state) => ({
      placedProducts: state.placedProducts.map((p) =>
        p.instanceId === instanceId ? { ...p, position } : p
      ),
    })),
  updateProductRotation: (instanceId, rotation) =>
    set((state) => ({
      placedProducts: state.placedProducts.map((p) =>
        p.instanceId === instanceId ? { ...p, rotation } : p
      ),
    })),
  setIsDragging: (val) => set({ isDragging: val }),
  setStep: (step) => set({ currentStep: step }),
  setVibe: (vibeId) => set({ selectedVibe: vibeId }),
  setPipeline: (pipeline) => set({ selectedPipeline: pipeline }),
  setRemoveBackground: (val) => set({ removeBackground: val }),
  setSnapshot: (base64) => set({ snapshotBase64: base64 }),
  setGeneratedImage: (url) => set({ generatedImageUrl: url }),
  setIsGenerating: (val) => set({ isGenerating: val }),
  setError: (error) => set({ error }),
  setDeskColor: (color) => set({ deskColor: color }),
  reset: () => {
    instanceCounter = 0;
    set(initialState);
  },
}));
