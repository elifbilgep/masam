import { create } from 'zustand';
import { products } from '../data/products';
import { ProductCategory } from '../types';
import { renderThumbnail, disposeRenderer } from '../utils/thumbnailRenderer';

interface ThumbnailStore {
  activeCategory: ProductCategory;
  thumbnails: Record<string, string>;   // productId → dataURL
  loading: Record<string, boolean>;
  errors: Record<string, boolean>;
  generatedCategories: Set<string>;
  setActiveCategory: (cat: ProductCategory) => void;
  generateForCategory: (cat: ProductCategory) => Promise<void>;
  cleanup: () => void;
}

export const useThumbnailStore = create<ThumbnailStore>((set, get) => ({
  activeCategory: 'keyboard',
  thumbnails: {},
  loading: {},
  errors: {},
  generatedCategories: new Set(),

  setActiveCategory: (cat) => {
    set({ activeCategory: cat });
    const { generatedCategories, generateForCategory } = get();
    if (!generatedCategories.has(cat)) {
      generateForCategory(cat);
    }
  },

  generateForCategory: async (cat) => {
    const state = get();
    if (state.generatedCategories.has(cat)) return;

    // Mark category as started
    set((s) => ({
      generatedCategories: new Set(s.generatedCategories).add(cat),
    }));

    const categoryProducts = products.filter((p) => p.category === cat);

    // Mark all as loading
    const loadingUpdate: Record<string, boolean> = {};
    for (const p of categoryProducts) {
      loadingUpdate[p.id] = true;
    }
    set((s) => ({ loading: { ...s.loading, ...loadingUpdate } }));

    // Render sequentially to avoid GPU memory issues
    for (const product of categoryProducts) {
      try {
        const dataUrl = await renderThumbnail(product.modelPath, product.modelRotation);
        set((s) => ({
          thumbnails: { ...s.thumbnails, [product.id]: dataUrl },
          loading: { ...s.loading, [product.id]: false },
        }));
      } catch {
        set((s) => ({
          errors: { ...s.errors, [product.id]: true },
          loading: { ...s.loading, [product.id]: false },
        }));
      }
    }
  },

  cleanup: () => {
    disposeRenderer();
    set({
      thumbnails: {},
      loading: {},
      errors: {},
      generatedCategories: new Set(),
    });
  },
}));
