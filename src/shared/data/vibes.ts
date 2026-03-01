import { Vibe } from '../types/vibe';

export const vibes: Vibe[] = [
  {
    id: 'cozy',
    name: 'Cozy',
    emoji: '🕯️',
    description: 'Sıcak & samimi',
    promptSuffix: 'warm amber golden hour lighting, orange LED backlight behind monitor, wooden desk, warm beige wall',
    lightingPrompt: 'warm amber golden hour lighting, orange LED backlight behind monitor, soft warm shadows',
    decorationPrompt: 'wooden floating wall shelf with books and a small potted succulent, warm-toned desk lamp with soft glow, ceramic coffee mug on a cork coaster',
    environmentPrompt: 'warm beige textured wall, wooden desk surface',
    gradient: 'from-amber-800 to-orange-900',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    emoji: '🤍',
    description: 'Sade & temiz',
    promptSuffix: 'bright natural daylight, clean white desk, white wall',
    lightingPrompt: 'bright clean natural daylight from the side, soft even illumination, white LED backlight behind monitor',
    decorationPrompt: 'one minimal black-framed art print on the wall, single small white ceramic pot with a green succulent on the desk corner',
    environmentPrompt: 'clean white wall, white desk surface',
    gradient: 'from-gray-100 to-white',
  },
  {
    id: 'rgb',
    name: 'RGB',
    emoji: '🌈',
    description: 'Neon & parlak',
    promptSuffix: 'dark room with purple and cyan RGB LED glow behind monitor, dark wall',
    lightingPrompt: 'dark room, purple and cyan RGB LED strips behind monitor, neon underglow on desk edges',
    decorationPrompt: 'hexagon LED wall panels glowing in purple and blue, small figurine on desk corner, LED strip along wall shelf',
    environmentPrompt: 'dark matte wall, dark desk surface with subtle LED reflections',
    gradient: 'from-purple-600 via-cyan-500 to-pink-500',
  },
  {
    id: 'pink',
    name: 'Pink',
    emoji: '🩷',
    description: 'Yumuşak & rüyamsı',
    promptSuffix: 'soft pink LED ambient glow, pastel pink tones, pastel wall',
    lightingPrompt: 'soft pink LED ambient glow, pastel warm tones, pink LED backlight behind monitor',
    decorationPrompt: 'pink fairy lights draped along the wall, cute framed kawaii art print on wall, small pink plush toy on desk corner, pastel pink desk organizer',
    environmentPrompt: 'pastel pink wall, white desk surface with soft pink tones',
    gradient: 'from-pink-300 to-rose-400',
  },
  {
    id: 'forest',
    name: 'Forest',
    emoji: '🌿',
    description: 'Doğal & toprak',
    promptSuffix: 'warm natural window light, dark walnut wooden desk, earthy tones, green wall',
    lightingPrompt: 'warm natural window light from the left, dappled sunlight effect, soft green-tinted ambient',
    decorationPrompt: 'hanging pothos plant from a wall-mounted planter, small terracotta pot with fern on desk corner, wooden desk organizer, cork bulletin board on the wall',
    environmentPrompt: 'sage green wall, dark walnut wooden desk surface, earthy tones',
    gradient: 'from-green-900 to-emerald-800',
  },
  {
    id: 'dark',
    name: 'Dark',
    emoji: '🖤',
    description: 'Şık & karanlık',
    promptSuffix: 'dark moody low-key lighting, matte black desk, subtle blue LED accent, dark charcoal wall',
    lightingPrompt: 'dark moody low-key lighting, subtle cool blue LED accent behind monitor, dramatic shadows',
    decorationPrompt: 'minimalist floating shelf with dark-spined books, matte black desk lamp, small dark stone sculpture on desk corner',
    environmentPrompt: 'dark charcoal wall, matte black desk surface',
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
