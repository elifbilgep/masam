import { vibes } from '@/shared/data/vibes';
import { catalog } from '@/shared/data/catalog';
import { Purpose, ProductSlot } from '../types';

const screenContent: Record<string, string> = {
  gaming: 'a competitive video game on screen',
  productivity: 'a code editor with dark theme on screen',
  streaming: 'OBS streaming software with live chat on screen',
};

function getKeyboardLayout(name: string): string {
  const numbers = [...name.matchAll(/(\d{2,3})/g)].map((m) => parseInt(m[1]));
  const keyCount = numbers.find((n) => n >= 40 && n <= 108);
  if (!keyCount) return 'compact';
  if (keyCount <= 61) return 'compact 60-key';
  if (keyCount <= 68) return 'compact 65-key';
  if (keyCount <= 84) return '75% layout';
  if (keyCount <= 87) return 'tenkeyless (TKL)';
  return 'full-size';
}

function getProductDescriptions(slots: ProductSlot[]): string {
  const descs = slots
    .map((s) => {
      const p = catalog.find((c) => c.id === s.productId);
      if (!p) return null;
      if (p.category === 'keyboard') {
        const layout = getKeyboardLayout(p.name);
        return `${p.color} ${layout} keyboard (${p.name}) — copy exact keycap colors and housing from reference`;
      }
      if (p.category === 'monitor') {
        return `a ${p.color} ${p.name} as the main display`;
      }
      if (p.category === 'case') {
        return `a ${p.color} PC case (${p.name}) placed beside or under the desk`;
      }
      return `${p.color} ${p.category} (${p.name})`;
    })
    .filter(Boolean);
  return descs.length > 0 ? descs.join(', ') : 'gaming peripherals';
}

export function buildDreamPrompt(
  vibeId: string,
  purposeId: Purpose,
  slots: ProductSlot[],
): string {
  const vibe = vibes.find((v) => v.id === vibeId);
  const vibePrompt = vibe?.promptSuffix ?? 'professional lighting';
  const screen = screenContent[purposeId] ?? 'software on screen';
  const detailedProducts = getProductDescriptions(slots);

  return `Create a complete desk setup scene from scratch. A modern desk with these products placed naturally: ${detailedProducts}. The monitor must show ${screen}. Each product must match its description precisely — same colors, same style. Do NOT duplicate any product — only one of each. Clean cable management, no visible wires. ${vibePrompt}. Photorealistic, 4K, sharp, professional photography, slightly elevated camera angle.`;
}
