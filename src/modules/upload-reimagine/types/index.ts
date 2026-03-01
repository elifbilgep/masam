import { ProductCategory } from '@/shared/types/product';

export type Purpose = 'gaming' | 'productivity' | 'streaming';

export type UploadStep = 'upload' | 'purpose' | 'vibe' | 'products' | 'generating' | 'result';

export interface PurposeConfig {
  id: Purpose;
  name: string;
  emoji: string;
  description: string;
  categories: ProductCategory[];
}

export interface ProductSlot {
  category: ProductCategory;
  productId: string;
}
