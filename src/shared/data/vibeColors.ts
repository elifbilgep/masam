/**
 * Her vibe için uyumlu renk anahtar kelimeleri.
 * Ürün renk alanı bu kelimelerden birini içeriyorsa eşleşir.
 * Sıralama öncelik belirler — ilk eşleşen daha yüksek skor alır.
 */
export const vibeColorMap: Record<string, string[]> = {
  cozy: [
    'Bej', 'Kahve', 'Mocha', 'Ahşap', 'Latte', 'Sandgold', 'Deep Cocoa',
    'Turuncu', 'Champagne', 'Retro', 'Kahverengi', 'Krem', 'Altın',
    'Camel', 'Amber', 'Wood',
  ],
  minimal: [
    'Beyaz', 'Gümüş', 'Gri', 'White', 'Silver', 'Clear',
    'Milky White', 'Off White', 'Soğuk Beyaz', 'Bulut Beyazı',
    'Kar Beyazı', 'Monk White', 'Panda White', 'Süt Beyazı',
    'Ufuk Beyazı', 'Kutup Beyazı', 'Cold White', 'Anodized Silver',
    'Sodyum Beyaz', 'Nova Beyaz', 'Lunar White', 'Phantom White',
  ],
  rgb: [
    'Gökkuşağı', 'Gradyan', 'Aurora', 'Rainbow', 'Mor', 'Mavi',
    'Cyber', 'Neon', 'Violet', 'Purple', 'Mavi-Pembe', 'Mavi/Mor',
    'Game Boy Purple', 'Miami Vice', 'Sapphire', 'Aqua',
  ],
  pink: [
    'Pembe', 'Pink', 'Sakura', 'Rose', 'Flamingo', 'Lavanta',
    'Soft Lilac', 'Lilac', 'Gül', 'Mercan', 'Kristal Pembe',
    'Açık Pembe', 'Gül Pembesi', 'Sakura Pembesi', 'Peachy',
    'Mavi & Pembe', 'Beyaz - Pembe', 'Lotus', 'Iris',
    'Red Velvet', 'Lemonade',
  ],
  forest: [
    'Yeşil', 'Nane', 'Green', 'Matcha', 'Yosun', 'Koyu Yeşil',
    'Nane Yeşili', 'Göl Yeşili', 'Su Yeşili', 'Velocity Green',
    'Aurora Yeşili', 'NekoLuck Yeşil', 'Zümrüt', 'Teal',
    'Olive', 'Mint',
  ],
  dark: [
    'Siyah', 'Black', 'Jet Black', 'Obsidian', 'Shadow', 'Stealth',
    'Smokey', 'Karbon', 'Abyss', 'Nebula Siyah', 'Orion Siyah',
    'Sis Siyahı', 'Obsidyen', 'Phantom', 'Midnight', 'Hades',
    'Anodize Siyah', 'Anodized Black', 'Ano-Black', 'Smoke',
  ],
};

/**
 * Bir ürün renginin belirli bir vibe ile uyum skorunu hesaplar.
 * Daha erken eşleşen renk → daha yüksek skor.
 * Eşleşme yoksa 0 döner.
 */
export function colorVibeScore(productColor: string, vibeId: string): number {
  if (!productColor) return 0;
  const keywords = vibeColorMap[vibeId];
  if (!keywords) return 0;

  const colorLower = productColor.toLowerCase();
  for (let i = 0; i < keywords.length; i++) {
    if (colorLower.includes(keywords[i].toLowerCase())) {
      return keywords.length - i; // İlk eşleşme en yüksek skor
    }
  }
  return 0;
}
