import { CatalogProduct } from '../types/catalog';
import rawCatalog from './catalog.json';

export const catalog: CatalogProduct[] = rawCatalog as CatalogProduct[];

/** Verilen product ID'lerin görsel URL'lerini döndürür */
export function getCatalogProductImages(productIds: string[]): string[] {
  return productIds
    .map((id) => catalog.find((p) => p.id === id)?.image)
    .filter((url): url is string => !!url);
}
