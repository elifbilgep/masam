import { PurposeConfig } from '../types';

export const purposes: PurposeConfig[] = [
  {
    id: 'gaming',
    name: 'Gaming',
    emoji: '🎮',
    description: 'RGB ışıklı rekabetçi setup',
    categories: ['monitor', 'keyboard', 'mouse', 'mousepad', 'headset', 'case'],
  },
  {
    id: 'productivity',
    name: 'Üretkenlik',
    emoji: '💼',
    description: 'Temiz ve verimli çalışma alanı',
    categories: ['monitor', 'keyboard', 'mouse', 'mousepad', 'headset'],
  },
  {
    id: 'streaming',
    name: 'Streaming',
    emoji: '🎬',
    description: 'Yayın için kamera hazır setup',
    categories: ['monitor', 'webcam', 'microphone', 'keyboard', 'mousepad', 'mouse'],
  },
];
