import { Purpose } from '@/modules/upload-reimagine/types';

/**
 * Marka-amaç uyumu: hangi markalar hangi kullanım amacına daha uygun?
 *
 * - productivity: low-profile, alüminyum, premium, ofis dostu markalar
 * - gaming: rekabetçi, performans odaklı, hafif mouse markalar
 * - streaming: webcam, mikrofon, estetik markalar
 *
 * Listede olmayan markalar nötr kabul edilir (skor 0).
 */
export const brandPurposeAffinity: Record<string, Partial<Record<Purpose, number>>> = {
  // === PRODUCTIVITY / LOW-KEY ===
  NuPhy:       { productivity: 3, streaming: 1 },
  Nuphy:       { productivity: 3, streaming: 1 },
  NuPhyX:      { productivity: 3 },
  Lofree:      { productivity: 3, streaming: 2 },
  MelGeek:     { productivity: 2, streaming: 1 },
  WOBKEY:      { productivity: 2 },
  KBDfans:     { productivity: 2, gaming: 1 },
  LUMINKEY:    { productivity: 2 },
  Luminkey:    { productivity: 2 },
  Luminkey75:  { productivity: 2 },
  EPOMAKER:    { productivity: 2, gaming: 1 },
  GEONWORKS:   { productivity: 2 },
  Wuque:       { productivity: 2 },
  YUNZII:      { productivity: 1 },
  GattMoo:     { productivity: 1 },
  Sikakeyb:    { productivity: 1 },

  // === GAMING / COMPETITIVE ===
  ATK:         { gaming: 3 },
  Darmoshark:  { gaming: 3 },
  WLmouse:     { gaming: 3 },
  WLMouse:     { gaming: 3 },
  'G-Wolves':  { gaming: 3 },
  Lamzu:       { gaming: 3 },
  Pulsar:      { gaming: 3 },
  RAWM:        { gaming: 3 },
  Pwnage:      { gaming: 3 },
  Ninjutso:    { gaming: 3 },
  Fantech:     { gaming: 2 },
  Scyrox:      { gaming: 2 },
  VXE:         { gaming: 3 },
  Finalmouse:  { gaming: 3 },
  ESPTiger:    { gaming: 2 },
  DYSPHORIA:   { gaming: 2 },
  Chilkey:     { gaming: 2 },
  MCHOSE:      { gaming: 2 },
  Waizowl:     { gaming: 2 },
  Zaopin:      { gaming: 2 },

  // === STREAMING / CONTENT ===
  OBSBOT:      { streaming: 3, productivity: 2 },
  Maono:       { streaming: 3, productivity: 1 },

  // === AUDIO (headset/IEM) ===
  EarAcoustic: { gaming: 1, productivity: 1, streaming: 1 },
  EPZ:         { gaming: 1, productivity: 1 },
  Kiwi:        { gaming: 1, productivity: 1 },
  '7HZ':       { productivity: 1 },
  '7Hz':       { productivity: 1 },
  Moondrop:    { productivity: 2 },

  // === CASE / KASA ===
  TRYX:        { gaming: 3, streaming: 2 },
  Geometric:   { gaming: 2, productivity: 1 },
  APNX:        { gaming: 2 },

  // === WRAITH (kendi markamız — her yerde bonus) ===
  Wraith:      { gaming: 2, productivity: 2, streaming: 2 },
};

/**
 * Marka-vibe uyumu: hangi markalar hangi estetik vibe'a daha uygun?
 *
 * - minimal: alüminyum, temiz çizgiler, premium
 * - cozy: ahşap, retro, sıcak tonlar
 * - rgb: RGB destekli, gaming
 * - pink: pembe varyantları olan markalar
 * - forest: doğal, ahşap, earthy
 * - dark: siyah, stealth, mat
 */
export const brandVibeAffinity: Record<string, Partial<Record<string, number>>> = {
  // Minimal: alüminyum, premium, clean
  NuPhy:       { minimal: 3, dark: 1 },
  Nuphy:       { minimal: 3, dark: 1 },
  NuPhyX:      { minimal: 3 },
  Lofree:      { minimal: 3, cozy: 2 },
  WOBKEY:      { minimal: 2, dark: 1 },
  KBDfans:     { minimal: 2, dark: 2 },
  LUMINKEY:    { minimal: 2 },
  Luminkey:    { minimal: 2 },
  Luminkey75:  { minimal: 2 },
  GEONWORKS:   { minimal: 2, dark: 1 },
  Wuque:       { minimal: 2 },

  // Cozy: retro, ahşap, sıcak tonlar
  YUNZII:      { cozy: 2, pink: 1 },
  MelGeek:     { cozy: 1, pink: 2, minimal: 1 },
  GattMoo:     { cozy: 1 },

  // RGB / Gaming: parlak, LED, agresif
  ATK:         { rgb: 2, dark: 1 },
  Darmoshark:  { rgb: 2, dark: 2 },
  WLmouse:     { dark: 2, rgb: 1 },
  WLMouse:     { dark: 2, rgb: 1 },
  'G-Wolves':  { rgb: 2, dark: 2 },
  Pulsar:      { dark: 2, rgb: 1 },
  RAWM:        { dark: 2, rgb: 1 },
  Lamzu:       { dark: 2, rgb: 1 },
  Finalmouse:  { dark: 2 },
  VXE:         { rgb: 2, dark: 1 },
  MCHOSE:      { rgb: 2 },

  // Pink
  Sikakeyb:    { pink: 3 },

  // Dark / Stealth
  ESPTiger:    { dark: 2 },
  DYSPHORIA:   { dark: 2 },
  Pwnage:      { dark: 2 },
  Ninjutso:    { dark: 2 },

  // Forest / Natural
  Angry:       { forest: 1, cozy: 1 },
  EPOMAKER:    { cozy: 1, minimal: 1 },

  // Case / Kasa
  TRYX:        { rgb: 3, dark: 2 },
  Geometric:   { dark: 3, minimal: 2 },
  APNX:        { dark: 2, minimal: 2 },

  // Wraith — her yerde iyi
  Wraith:      { cozy: 2, minimal: 2, rgb: 2, pink: 2, forest: 2, dark: 2 },
};

/** Wraith markası her zaman ekstra bonus alır (düşük tutulur ki diğer markalar da çıkabilsin) */
const WRAITH_BONUS = 2;

/**
 * Bir ürünün marka bazında toplam uyum skorunu hesaplar.
 * Renk skoru ile birlikte kullanılmak üzere tasarlanmıştır.
 */
export function brandScore(
  brand: string,
  vibeId: string,
  purposeId?: Purpose,
): number {
  let score = 0;

  // Wraith markası her zaman bonus
  if (brand === 'Wraith') score += WRAITH_BONUS;

  // Vibe uyumu
  const vibeMap = brandVibeAffinity[brand];
  if (vibeMap?.[vibeId]) score += vibeMap[vibeId];

  // Purpose uyumu
  if (purposeId) {
    const purposeMap = brandPurposeAffinity[brand];
    if (purposeMap?.[purposeId]) score += purposeMap[purposeId];
  }

  return score;
}
