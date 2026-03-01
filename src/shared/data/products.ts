import { Product } from '../types/product';

export const products: Product[] = [
  // ── Klavyeler ──────────────────────────────────────────
  { id: 'kb-1',  name: 'EPOMAKER Split70',          category: 'keyboard',    modelPath: '/models/keyboard/epomaker-split70.glb',   thumbnail: '⌨️', dimensions: { width: 1.2, height: 0.08, depth: 0.45 }, color: '#1a1a2e', url: 'https://wraithesports.com/products/epomaker-split70-mekanik-klavye' },
  { id: 'kb-2',  name: 'EPOMAKER TH108 Pro',        category: 'keyboard',    modelPath: '/models/keyboard/epomaker-th108-pro.glb', thumbnail: '⌨️', dimensions: { width: 1.4, height: 0.08, depth: 0.45 }, color: '#16213e', url: 'https://wraithesports.com/products/epomaker-th108-pro-mekanik-klavye' },
  { id: 'kb-3',  name: 'Lofree Flow Lite84',        category: 'keyboard',    modelPath: '/models/keyboard/lofree-flow-lite84.glb', thumbnail: '⌨️', dimensions: { width: 0.75, height: -0.08, depth: 0.42 }, color: '#2d2d44', modelRotation: [-Math.PI / 2.3, 0, 0], url: 'https://wraithesports.com/products/lofree-flow-lite84-mekanik-klavye' },
  { id: 'kb-4',  name: 'Lofree Flow2 68',           category: 'keyboard',    modelPath: '/models/keyboard/lofree-flow2-68.glb',    thumbnail: '⌨️', dimensions: { width: 0.95, height: 0.08, depth: 0.40 }, color: '#3d3d5c', url: 'https://wraithesports.com/products/lofree-flow2-68-aluminyum-mekanik-klavye' },
  { id: 'kb-5',  name: 'Luminkey75 V2',             category: 'keyboard',    modelPath: '/models/keyboard/luminkey75-v2.glb',      thumbnail: '⌨️', dimensions: { width: 1.05, height: 0.08, depth: 0.42 }, color: '#silver', url: 'https://wraithesports.com/products/luminkey75-v2-aluminyum-klavye-manyetik-switch-he' },
  { id: 'kb-6',  name: 'Manga Wraith W60',          category: 'keyboard',    modelPath: '/models/keyboard/manga-wraith-w60.glb',   thumbnail: '⌨️', dimensions: { width: 0.9, height: 0.08, depth: 0.38 }, color: '#1a1a2e', url: 'https://wraithesports.com/products/wraith-w60' },
  { id: 'kb-7',  name: 'WOBKEY Crush 80',           category: 'keyboard',    modelPath: '/models/keyboard/wobkey-crush-80.glb',    thumbnail: '⌨️', dimensions: { width: 1.1, height: 0.08, depth: 0.42 }, color: '#2a1f14', url: 'https://wraithesports.com/products/wobkey-crush-80-aluminyum-mekanik-klavye' },
  { id: 'kb-8',  name: 'Wraith W60 Mavi',           category: 'keyboard',    modelPath: '/models/keyboard/wraith-w60-mavi.glb',    thumbnail: '⌨️', dimensions: { width: 0.9, height: 0.08, depth: 0.38 }, color: '#1e3a5f', url: 'https://wraithesports.com/products/wraith-w60' },
  { id: 'kb-9',  name: 'Wraith W60 Siyah',          category: 'keyboard',    modelPath: '/models/keyboard/wraith-w60-siyah.glb',   thumbnail: '⌨️', dimensions: { width: 0.9, height: 0.08, depth: 0.38 }, color: '#0a0a0f', url: 'https://wraithesports.com/products/wraith-w60' },
  { id: 'kb-10', name: 'ATK EDGE 75 HE Alüminyum Klavye',      category: 'keyboard',    modelPath: '/models/keyboard/pastel-teal.glb',        thumbnail: '⌨️', dimensions: { width: 1.0, height: 0.08, depth: 0.40 }, color: '#5f9ea0', url: 'https://wraithesports.com/products/atk-edge-75-he-klavye-manyetik-switch-he' },
  { id: 'kb-11', name: 'YUNZII QL75',              category: 'keyboard',    modelPath: '/models/keyboard/yunzii-ql75.glb',        thumbnail: '⌨️', dimensions: { width: 0.8, height: 0.08, depth: 0.42 }, color: '#2d2d44', modelRotation: [0, Math.PI, 0], url: 'https://wraithesports.com/products/yunzii-ql75-mekanik-klavye' },
  { id: 'kb-12', name: 'ATK RS7 V2 Alüminyum Klavye', category: 'keyboard', modelPath: '/models/keyboard/atk-rs7-v2.glb',        thumbnail: '⌨️', dimensions: { width: 1.0, height: 0.08, depth: 0.42 }, color: '#c0c0c0', url: 'https://wraithesports.com/products/atk-rs7-v2-aluminyum-klavye-manyetik-switch-he' },
  { id: 'kb-13', name: 'Wraith W60 Mavi Anime',    category: 'keyboard',    modelPath: '/models/keyboard/wraith-w60-anime-mavi.glb', thumbnail: '⌨️', dimensions: { width: 0.9, height: 0.08, depth: 0.38 }, color: '#1e3a5f', url: 'https://wraithesports.com/products/wraith-w60' },

  // ── Fareler ────────────────────────────────────────────
  { id: 'ms-1', name: 'Lamzu Maya X Purple',         category: 'mouse',       modelPath: '/models/mouse/lamzu-maya-x-purple.glb',   thumbnail: '🖱️', dimensions: { width: 0.44, height: 0.24, depth: 0.70 }, color: '#7c3aed', url: 'https://wraithesports.com/products/lamzu-maya-x-wireless-mouse' },
  { id: 'ms-2', name: 'Wraith W1 Wireless',          category: 'mouse',       modelPath: '/models/mouse/wraith-w1.glb',             thumbnail: '🖱️', dimensions: { width: 0.40, height: 0.24, depth: 0.70 }, color: '#0f3460', url: 'https://wraithesports.com/products/wraith-w1-wireless-mouse' },
  { id: 'ms-3', name: 'Pwnage Ultra Custom Pro',     category: 'mouse',       modelPath: '/models/mouse/pwnage-ultra-custom.glb',   thumbnail: '🖱️', dimensions: { width: 0.44, height: 0.26, depth: 0.76 }, color: '#1e1e3f', url: 'https://wraithesports.com/products/pwnage-ultra-custom-pro-symm-3-wireless-mouse' },
  { id: 'ms-4', name: 'Finalmouse ULX Frost',        category: 'mouse',       modelPath: '/models/mouse/finalmouse-ulx-frost.glb',  thumbnail: '🖱️', dimensions: { width: 0.40, height: 0.22, depth: 0.68 }, color: '#e0f0ff', url: 'https://wraithesports.com/products/finalmouse-ulx-frostlord-wireless-mouse' },
  { id: 'ms-5', name: 'ATK Blazing Sky',             category: 'mouse',       modelPath: '/models/mouse/blazing-sky.glb',           thumbnail: '🖱️', dimensions: { width: 0.40, height: 0.24, depth: 0.70 }, color: '#ff6b35', url: 'https://wraithesports.com/products/atk-blazing-sky-ghost-karbon-fiber-wireless-mouse' },
  { id: 'ms-6', name: 'Golden Lattice Gaming',       category: 'mouse',       modelPath: '/models/mouse/golden-lattice.glb',        thumbnail: '🖱️', dimensions: { width: 0.44, height: 0.24, depth: 0.72 }, color: '#d4a574', modelRotation: [-Math.PI / 2, 0, 0] },
  { id: 'ms-7', name: 'White Wireless Mouse',        category: 'mouse',       modelPath: '/models/mouse/white-wireless.glb',        thumbnail: '🖱️', dimensions: { width: 0.40, height: 0.24, depth: 0.70 }, color: '#f0f0f0' },

  // ── Monitörler ─────────────────────────────────────────
  { id: 'mn-1', name: 'Curved Ultrawide 34"',        category: 'monitor',     modelPath: '/models/monitor/curved-ultrawide-34.glb', thumbnail: '🖥️', dimensions: { width: 1.8, height: 1.0, depth: 0.3 }, color: '#1e293b' },
  { id: 'mn-2', name: 'Black Monitor',               category: 'monitor',     modelPath: '/models/monitor/black-monitor.glb',       thumbnail: '🖥️', dimensions: { width: 1.4, height: 0.9, depth: 0.25 }, color: '#0f0f0f' },
  { id: 'mn-3', name: 'Silver Monitor',              category: 'monitor',     modelPath: '/models/monitor/monitor-silver.glb',      thumbnail: '🖥️', dimensions: { width: 1.4, height: 0.9, depth: 0.25 }, color: '#c0c0c0' },
  { id: 'mn-4', name: 'Dark Monitor',                category: 'monitor',     modelPath: '/models/monitor/monitor-dark.glb',        thumbnail: '🖥️', dimensions: { width: 1.4, height: 0.9, depth: 0.25 }, color: '#2a2a2a' },

  // ── Mikrofonlar ────────────────────────────────────────
  { id: 'mc-1', name: 'Maono Studio Mic',            category: 'microphone',  modelPath: '/models/microphone/maono-studio.glb',     thumbnail: '🎙️', dimensions: { width: 0.15, height: 0.6, depth: 0.15 }, color: '#e94560', url: 'https://wraithesports.com/products/maono-dgm20-condenser-usb-mikrofon-2' },
  { id: 'mc-2', name: 'Rainbow Gradient Mic',        category: 'microphone',  modelPath: '/models/microphone/rainbow-gradient.glb', thumbnail: '🎙️', dimensions: { width: 0.15, height: 0.6, depth: 0.15 }, color: '#ff6ec7' },

  // ── Kulaklıklar ────────────────────────────────────────
  { id: 'hs-1', name: 'ATK White Gaming Headset',    category: 'headset',     modelPath: '/models/headset/atk-white-gaming.glb',    thumbnail: '🎧', dimensions: { width: 0.5, height: 0.25, depth: 0.45 }, color: '#f0f0f0' },
  { id: 'hs-2', name: 'ATK Neptune N9 Wireless',     category: 'headset',     modelPath: '/models/headset/atk-neptune-n9.glb',      thumbnail: '🎧', dimensions: { width: 0.5, height: 0.25, depth: 0.45 }, color: '#1a1a2e', url: 'https://wraithesports.com/products/atk-n9-wireless-kulaklik' },
  { id: 'hs-3', name: 'Fantech Harmony Pro',         category: 'headset',     modelPath: '/models/headset/fantech-harmony-pro.glb',  thumbnail: '🎧', dimensions: { width: 0.5, height: 0.25, depth: 0.45 }, color: '#2a2a3e' },
  { id: 'hs-4', name: 'Fantech Harmony Wireless',    category: 'headset',     modelPath: '/models/headset/fantech-harmony.glb',      thumbnail: '🎧', dimensions: { width: 0.5, height: 0.25, depth: 0.45 }, color: '#3a3a4e' },

  // ── Mousepadler ───────────────────────────────────────
  { id: 'mp-1', name: 'Wraith Ace Glimpse Mousepad', category: 'mousepad',    modelPath: '/models/mousepad/wraith-ace-glimpse.glb',     thumbnail: '🖱️', dimensions: { width: 1.0, height: 0.02, depth: 0.5 }, color: '#1a1a2e', modelRotation: [0, Math.PI / 2, Math.PI / 2], url: 'https://wraithesports.com/products/wraith-ace-series-storm-glimpse-edition-poron-mousepad' },
  { id: 'mp-2', name: 'Wraith Spirit of Aim Mousepad', category: 'mousepad',  modelPath: '/models/mousepad/wraith-spirit-of-aim.glb',   thumbnail: '🖱️', dimensions: { width: 1.0, height: 0.02, depth: 0.5 }, color: '#2a2a3e', modelRotation: [0, Math.PI / 2, Math.PI / 2], url: 'https://wraithesports.com/products/wraith-spirit-of-aim-mousepad' },

  // ── Kasa ───────────────────────────────────────────────
  { id: 'cs-1', name: 'TRYX Aurora Gaming PC',       category: 'case',        modelPath: '/models/case/tryx-aurora.glb',            thumbnail: '🖥️', dimensions: { width: 1.0, height: 1.0, depth: 0.5 }, color: '#1a1a2e', url: 'https://wraithesports.com/products/tryx-luca-l70-bilgisayar-kasasi' },
];

export const categoryLabels: Record<string, string> = {
  keyboard: 'Klavyeler',
  mouse: 'Fareler',
  mousepad: 'Mouse Padler',
  microphone: 'Mikrofonlar',
  headset: 'Kulaklıklar',
  webcam: 'Kameralar',
  monitor: 'Monitörler',
  case: 'Kasalar',
};
