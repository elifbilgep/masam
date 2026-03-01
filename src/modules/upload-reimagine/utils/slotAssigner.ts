import { ProductCategory } from '@/shared/types/product';
import { CatalogProduct } from '@/shared/types/catalog';
import { catalog } from '@/shared/data/catalog';
import { colorVibeScore } from '@/shared/data/vibeColors';
import { brandScore } from '@/shared/data/brandAffinity';
import { Purpose, ProductSlot } from '../types';

/**
 * Toplam uyum skoru: renk + marka uyumu birlikte.
 */
function totalScore(
  product: CatalogProduct,
  vibeId: string,
  purposeId?: Purpose,
): number {
  const color = colorVibeScore(product.color, vibeId);
  const brand = brandScore(product.brand, vibeId, purposeId);
  return color + brand;
}

/**
 * Seçilen vibe ve purpose'a göre her kategori için en uyumlu ürünü seçer.
 * Algoritma:
 * 1. Renk + marka uyum skoru hesapla
 * 2. Wraith markasına ekstra bonus (kendi markamız)
 * 3. Skoru > 0 olanları sırala, top 3 arasından rastgele seç
 * 4. Hiç uyumlu yoksa rastgele seç
 */
export function assignVibeSlots(
  categories: ProductCategory[],
  vibeId: string,
  purposeId?: Purpose,
): ProductSlot[] {
  const usedBrands = new Set<string>();

  return categories.map((category) => {
    const available = catalog.filter((p) => p.category === category);
    if (available.length === 0) {
      return { category, productId: '' };
    }

    const scored = available.map((p) => ({
      product: p,
      score: totalScore(p, vibeId, purposeId),
    }));

    // Uyumlu ürünler (skor > 0)
    const matched = scored
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score);

    let picked: CatalogProduct;
    if (matched.length > 0) {
      // Önce daha önce seçilmemiş markadan dene (çeşitlilik)
      const fresh = matched.filter((s) => !usedBrands.has(s.product.brand));
      const pool = fresh.length > 0 ? fresh : matched;
      const topN = pool.slice(0, Math.min(3, pool.length));
      picked = topN[Math.floor(Math.random() * topN.length)].product;
    } else {
      picked = available[Math.floor(Math.random() * available.length)];
    }

    usedBrands.add(picked.brand);
    return { category, productId: picked.id };
  });
}

/**
 * Eski API uyumluluğu — rastgele seçim (vibe bilgisi olmadan)
 */
export function assignRandomSlots(categories: ProductCategory[]): ProductSlot[] {
  return categories.map((category) => {
    const available = catalog.filter((p) => p.category === category);
    if (available.length === 0) {
      return { category, productId: '' };
    }
    const picked = available[Math.floor(Math.random() * available.length)];
    return { category, productId: picked.id };
  });
}

/**
 * Aynı kategoriden farklı bir ürün seç (kullanıcı değiştirmek istediğinde)
 */
export function getRandomDifferentProduct(
  category: ProductCategory,
  currentProductId: string,
  vibeId?: string,
  purposeId?: Purpose,
): string {
  const available = catalog.filter(
    (p) => p.category === category && p.id !== currentProductId,
  );
  if (available.length === 0) return currentProductId;

  if (vibeId) {
    const matched = available
      .map((p) => ({ product: p, score: totalScore(p, vibeId, purposeId) }))
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score);

    if (matched.length > 0) {
      const topN = matched.slice(0, Math.min(3, matched.length));
      return topN[Math.floor(Math.random() * topN.length)].product.id;
    }
  }

  return available[Math.floor(Math.random() * available.length)].id;
}
