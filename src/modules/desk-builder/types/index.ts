export type { ProductCategory, Product } from '@/shared/types/product';
export type { Vibe } from '@/shared/types/vibe';

export interface PlacedProduct {
  instanceId: string;
  productId: string;
  position: [number, number, number];
  rotation: number;
}

export type Step = 'build' | 'vibe' | 'generating' | 'result';

export interface DeskBuilderResult {
  imageUrl: string;
  products: string[];
  vibe: string;
}
