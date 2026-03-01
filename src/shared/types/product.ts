export type ProductCategory = 'keyboard' | 'mouse' | 'mousepad' | 'microphone' | 'headset' | 'webcam' | 'monitor' | 'case';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  modelPath: string;
  thumbnail: string;
  /** Target size on the desk – the GLB will be auto-scaled to fit */
  dimensions: { width: number; height: number; depth: number };
  color: string;
  /** Optional rotation fix [x, y, z] in radians applied before auto-scale */
  modelRotation?: [number, number, number];
  /** Optional product page URL (e.g. wraithesports.com link) */
  url?: string;
}
