import { vibes } from '@/shared/data/vibes';
import { catalog } from '@/shared/data/catalog';
import { purposes } from '../data/purposes';
import { Purpose, ProductSlot } from '../types';

const screenContent: Record<string, string> = {
  gaming: 'a video game on screen',
  productivity: 'a code editor on screen',
  streaming: 'OBS streaming software on screen',
};

/** Türkçe renk isimlerini İngilizce'ye çevirir — FLUX modeli İngilizce çalışıyor */
const colorMap: Record<string, string> = {
  siyah: 'black', beyaz: 'white', gri: 'gray', kırmızı: 'red',
  mavi: 'blue', yeşil: 'green', pembe: 'pink', turuncu: 'orange',
  mor: 'purple', sarı: 'yellow', kahve: 'brown', bej: 'beige',
  gümüş: 'silver', altın: 'gold', 'süt beyazı': 'milk white',
  'buz mavisi': 'ice blue', 'soğuk beyaz': 'cool white',
  'sis siyahı': 'mist black', 'uzay grisi': 'space gray',
  'inci mavisi': 'pearl blue', 'su yeşili': 'aqua green',
  'hayalet gri': 'ghost gray', 'bulut beyazı': 'cloud white',
  'ufuk beyazı': 'horizon white', 'nova beyaz': 'nova white',
  'gökkuşağı': 'rainbow', 'gül kırmızısı': 'rose red', ahşap: 'wood',
  yosun: 'moss green', retro: 'retro',
};

function translateColor(color: string | undefined): string {
  if (!color) return '';
  let result = color;
  // Parantez içini temizle (ör: "Siyah (Phantom Switch)" → "Siyah")
  const base = result.replace(/\s*\(.*?\)\s*/g, '').replace(/\s*\[.*?\]\s*/g, '').trim();
  const lower = base.toLowerCase();
  // Direkt eşleşme
  if (colorMap[lower]) return colorMap[lower];
  // Parçalı eşleşme (ör: "Siyah - Gri" → "black - gray")
  const parts = lower.split(/\s*[-\/]\s*/);
  const translated = parts.map((p) => colorMap[p.trim()] ?? p.trim());
  return translated.join('-');
}

function getMousepadShape(product: { name: string; size?: string }): string {
  const size = product.size ?? '';
  const match = size.match(/(\d+)\s*x\s*(\d+)/i);
  if (match) {
    const w = parseInt(match[1]);
    const h = parseInt(match[2]);
    const ratio = Math.max(w, h) / Math.min(w, h);
    return ratio < 1.15 ? 'square' : 'wide rectangular';
  }
  const lower = product.name.toLowerCase();
  if (lower.includes('xxl') || lower.includes('extended') || lower.includes('deskmat')) {
    return 'extra-wide rectangular';
  }
  if (lower.includes('xl')) return 'wide rectangular';
  if (lower.includes('cam ') || lower.includes('cam mouse') || lower.includes('glass')) {
    return 'square';
  }
  return 'square';
}

function getKeyboardLayout(name: string): string {
  const numbers = [...name.matchAll(/(\d{2,3})/g)].map((m) => parseInt(m[1]));
  const keyCount = numbers.find((n) => n >= 40 && n <= 108);

  if (!keyCount) return 'compact';
  if (keyCount <= 61) return 'compact 60-key';
  if (keyCount <= 68) return 'compact 65-key';
  if (keyCount <= 84) return '75% layout';
  if (keyCount <= 87) return 'TKL';
  if (keyCount <= 100) return '96% layout';
  return 'full-size with numpad';
}

/**
 * Her ürünü referans görsel numarasıyla eşleştirir.
 * image 1 = masa fotoğrafı, image 2 = ilk ürün, image 3 = ikinci ürün...
 */
function getProductLine(slot: ProductSlot, index: number): string | null {
  const p = catalog.find((c) => c.id === slot.productId);
  if (!p) return null;
  const imgNum = index + 2; // image 1 = desk, image 2+ = products
  const color = translateColor(p.color);

  if (p.category === 'mousepad') {
    const shape = getMousepadShape(p);
    return `image ${imgNum} is a ${shape} mousepad — copy its exact printed artwork and shape`;
  }
  if (p.category === 'keyboard') {
    const layout = getKeyboardLayout(p.name);
    return `image ${imgNum} is a ${color} ${layout} keyboard — copy its exact keycap layout, colors and housing`;
  }
  if (p.category === 'mouse') {
    return `image ${imgNum} is a ${color} mouse — copy its exact shell shape, buttons and color`;
  }
  if (p.category === 'headset') {
    const nameL = p.name.toLowerCase();
    if (nameL.includes('iem')) {
      return `image ${imgNum} is a small in-ear monitor (IEM earbuds) — copy its exact shape and color, keep it small`;
    }
    if (nameL.includes('open-back') || nameL.includes('over-ear')) {
      return `image ${imgNum} is ${color} over-ear headphones — copy its exact shape and color`;
    }
    return `image ${imgNum} is ${color} compact wireless headphones — copy its exact shape and color`;
  }
  return `image ${imgNum} is a ${color} ${p.category} — copy it exactly`;
}

export function buildUploadPrompt(
  vibeId: string,
  purposeId: Purpose,
  slots: ProductSlot[],
): string {
  const vibe = vibes.find((v) => v.id === vibeId);
  const lighting = vibe?.lightingPrompt ?? 'professional lighting';
  const decoration = vibe?.decorationPrompt ?? '';
  const environment = vibe?.environmentPrompt ?? '';
  const screen = screenContent[purposeId] ?? 'software on screen';

  const productLines = slots
    .map((s, i) => getProductLine(s, i))
    .filter(Boolean);

  // LOCK / CHANGE / ADD pattern
  const parts: string[] = [
    // LOCK — ürün koruması birinci öncelik
    `image 1 is the desk photo.`,
    ...productLines.map((line) => `${line}.`),
    `Place each product on the desk exactly as it appears in its reference image — do NOT alter any product's design, color, shape or proportions. Only one of each product.`,
    // CHANGE — ışık ve ortam
    `Transform the lighting to ${lighting}. ${environment}.`,
    // ADD — dekorasyon
    ...(decoration ? [`Add to the empty wall and desk areas around the products: ${decoration}.`] : []),
    // QUALITY
    `Monitor showing ${screen}. Photorealistic desk setup photography, 4K.`,
  ];

  return parts.join(' ');
}
