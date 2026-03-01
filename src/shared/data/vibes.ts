import { Vibe } from '../types/vibe';

export const vibes: Vibe[] = [
  {
    id: 'cozy',
    name: 'Cozy',
    emoji: '🕯️',
    description: 'Sıcak & samimi',
    promptSuffix: 'warm amber golden hour lighting, wooden desk, warm beige wall with floating shelves',
    gradient: 'from-amber-800 to-orange-900',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    emoji: '🤍',
    description: 'Sade & temiz',
    promptSuffix: 'bright natural daylight, clean white desk, white wall with one minimal framed print',
    gradient: 'from-gray-100 to-white',
  },
  {
    id: 'rgb',
    name: 'RGB',
    emoji: '🌈',
    description: 'Neon & parlak',
    promptSuffix: 'dark room with purple and cyan RGB LED glow behind monitor, dark wall with hexagon LED panels',
    gradient: 'from-purple-600 via-cyan-500 to-pink-500',
  },
  {
    id: 'pink',
    name: 'Pink',
    emoji: '🩷',
    description: 'Yumuşak & rüyamsı',
    promptSuffix: 'soft pink LED ambient glow, pastel pink tones, pink fairy lights, pastel wall with cute framed prints',
    gradient: 'from-pink-300 to-rose-400',
  },
  {
    id: 'forest',
    name: 'Forest',
    emoji: '🌿',
    description: 'Doğal & toprak',
    promptSuffix: 'warm natural window light, dark walnut wooden desk, earthy tones, green wall with hanging plants',
    gradient: 'from-green-900 to-emerald-800',
  },
  {
    id: 'dark',
    name: 'Dark',
    emoji: '🖤',
    description: 'Şık & karanlık',
    promptSuffix: 'dark moody low-key lighting, matte black desk, subtle blue LED accent, dark charcoal wall',
    gradient: 'from-gray-900 to-black',
  },
];

export const landingVibes = vibes.slice(0, 4).map((v) => ({
  id: v.id,
  name: v.name,
  emoji: v.emoji,
  colors: (
    v.id === 'cozy' ? ['#92400e', '#7c2d12'] :
    v.id === 'minimal' ? ['#fafafa', '#f0f0f0'] :
    v.id === 'rgb' ? ['#7c3aed', '#ec4899'] :
    ['#f9a8d4', '#fb7185']
  ) as [string, string],
}));
