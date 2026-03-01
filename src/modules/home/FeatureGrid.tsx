'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, RoundedBox } from '@react-three/drei';
import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';

/* ── Card Data ── */
const paths = [
  {
    step: '01',
    label: 'DÖNÜŞTÜR',
    title: 'Yükle & Yeniden Tasarla',
    desc: 'Mevcut masanın fotoğrafını yükle. Amaç ve vibe seç — AI gerçek Wraith ürünleriyle yeniden tasarlasın.',
    tags: ['Foto Girişi', 'AI Sihir'],
    href: '/upload',
    badgeClass: 'bg-purple-500/10 border-purple-500/15 text-purple-400',
    glowColor: 'rgba(168,85,247,0.2)',
  },
  {
    step: '02',
    label: 'DEKORE ET',
    title: 'Wraith ile Dekore Et',
    desc: 'Amaç seç, estetik belirle ve AI Wraith ürünleriyle hazır bir masa düzeni oluştursun. Ürünleri kendin seç veya bize bırak.',
    tags: ['Wraith Ürünleri', 'Hazır Setup'],
    href: '/dream',
    badgeClass: 'bg-yellow-500/10 border-yellow-500/15 text-yellow-600',
    glowColor: 'rgba(245,197,24,0.15)',
  },
  {
    step: '03',
    label: 'KUR',
    title: '3D Masa Kurucusu',
    desc: 'Wraith 3D ürünlerini sanal masaya sürükle bırak. Düzenini kur, vibe seç ve AI fotogerçekçi görsele dönüştürsün.',
    tags: ['İnteraktif 3D', 'Oyunlaştırılmış'],
    href: '/builder',
    badgeClass: 'bg-blue-500/10 border-blue-500/15 text-blue-400',
    glowColor: 'rgba(96,165,250,0.2)',
  },
];

/* ── Mini GLB Model (auto-scale & center) ── */
function MiniGLB({
  url,
  targetSize = 1,
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
}: {
  url: string;
  targetSize?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  const { scene } = useGLTF(url);
  const clone = useMemo(() => {
    const c = scene.clone(true);
    const box = new THREE.Box3().setFromObject(c);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    if (maxDim > 0) c.scale.setScalar(targetSize / maxDim);
    const scaledBox = new THREE.Box3().setFromObject(c);
    const center = scaledBox.getCenter(new THREE.Vector3());
    c.position.set(-center.x, -center.y, -center.z);
    return c;
  }, [scene, targetSize]);

  return (
    <group position={position} rotation={rotation}>
      <primitive object={clone} />
    </group>
  );
}

/* ── Floating model with gentle bob ── */
function FloatingModel({
  url,
  targetSize = 1,
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
  floatDelay = 0,
}: {
  url: string;
  targetSize?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  floatDelay?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const baseY = position[1];

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime() + floatDelay;
    groupRef.current.position.y = baseY + Math.sin(t * 0.8) * 0.08;
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      <MiniGLB url={url} targetSize={targetSize} />
    </group>
  );
}

/* ── Shared lighting ── */
function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={0.9} />
      <Environment preset="studio" environmentIntensity={0.25} />
    </>
  );
}

/* ── Scene 1: Transform (Upload & Redesign) ── */
function TransformScene() {
  return (
    <div className="relative w-full h-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.5, 5], fov: 30 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'linear-gradient(180deg, rgba(123,45,142,0.05) 0%, transparent 100%)' }}
      >
        <SceneLights />
        <Suspense fallback={null}>
          <FloatingModel
            url="/models/keyboard/luminkey75-v2.glb"
            targetSize={1.8}
            position={[1.2, 0.3, 0]}
            rotation={[0.15, -0.4, 0.05]}
            floatDelay={0}
          />
          <FloatingModel
            url="/models/mouse/white-wireless.glb"
            targetSize={0.9}
            position={[-1.4, -0.4, 0.5]}
            rotation={[-0.1, 0.4, 0]}
            floatDelay={1.8}
          />
        </Suspense>
      </Canvas>
      {/* Upload zone overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-28 border-2 border-dashed border-purple-400/30 rounded-[14px] flex flex-col items-center justify-center gap-2 bg-white/40 backdrop-blur-sm">
        <div className="text-2xl transition-transform group-hover:scale-110">
          {'\u{1F4F8}'}
        </div>
        <span className="text-[11px] text-[var(--light-mid)] tracking-wide">Masa fotoğrafını bırak</span>
      </div>
    </div>
  );
}

/* ── Scene 2: Generate (Decorate with Wraith) ── */
const gridModels = [
  { url: '/models/keyboard/epomaker-split70.glb',    pos: [-1.6,  1.3, 0] as [number, number, number], rot: [-0.9, 0.3, 0] as [number, number, number] },
  { url: '/models/monitor/black-monitor.glb',         pos: [ 0,    1.3, 0] as [number, number, number], rot: [0, 0, 0] as [number, number, number] },
  { url: '/models/headset/atk-white-gaming.glb',      pos: [ 1.6,  1.3, 0] as [number, number, number], rot: [0, 0, 0] as [number, number, number] },
  { url: '/models/keyboard/luminkey75-v2.glb',         pos: [-1.6,  0,   0] as [number, number, number], rot: [-0.9, -0.3, 0] as [number, number, number] },
  { url: '/models/mouse/lamzu-maya-x-purple.glb',     pos: [ 0,    0,   0] as [number, number, number], rot: [-0.4, 0.3, 0] as [number, number, number] },
  { url: '/models/mouse/finalmouse-ulx-frost.glb',    pos: [ 1.6,  0,   0] as [number, number, number], rot: [-0.4, -0.3, 0] as [number, number, number] },
  { url: '/models/microphone/maono-studio.glb',       pos: [-1.6, -1.3, 0] as [number, number, number], rot: [0, 0, 0] as [number, number, number] },
  { url: '/models/mousepad/wraith-ace-glimpse.glb',   pos: [ 0,   -1.3, 0] as [number, number, number], rot: [-1.2, 0, 0.1] as [number, number, number] },
  { url: '/models/keyboard/wobkey-crush-80.glb',      pos: [ 1.6, -1.3, 0] as [number, number, number], rot: [-0.9, 0.2, 0] as [number, number, number] },
];

function GenerateScene() {
  return (
    <div className="relative w-full h-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7], fov: 35 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'linear-gradient(180deg, rgba(245,197,24,0.06) 0%, transparent 100%)' }}
      >
        <SceneLights />
        <Suspense fallback={null}>
          {gridModels.map((m, i) => (
            <FloatingModel
              key={i}
              url={m.url}
              targetSize={0.85}
              position={m.pos}
              rotation={m.rot}
              floatDelay={i * 0.4}
            />
          ))}
        </Suspense>
      </Canvas>
      {/* Vibe labels */}
      <div className="absolute top-6 left-5 px-2.5 py-1.5 rounded-lg bg-gray-100/90 border border-black/[0.08] text-[10px] font-medium tracking-wider uppercase text-black/50 animate-[vibeFloat1_5s_ease-in-out_infinite]">
        {'\u2600\uFE0F'} Aydınlık
      </div>
      <div className="absolute bottom-5 right-4 px-2.5 py-1.5 rounded-lg bg-pink-100/90 border border-pink-400/20 text-[10px] font-medium tracking-wider uppercase text-pink-600 animate-[vibeFloat2_6s_ease-in-out_infinite]">
        {'\u{1FA77}'} Pink
      </div>
    </div>
  );
}

/* ── Scene 3: Builder (3D Desk) ── */
function BuilderScene() {
  return (
    <div className="relative w-full h-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [3, 2.5, 3], fov: 35 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'linear-gradient(180deg, rgba(96,165,250,0.06) 0%, transparent 100%)' }}
      >
        <SceneLights />
        <Suspense fallback={null}>
          {/* Desk surface */}
          <RoundedBox args={[3, 0.05, 1.5]} position={[0, 0, 0]} radius={0.02}>
            <meshStandardMaterial color="#d4c4a8" roughness={0.9} />
          </RoundedBox>
          {/* Products on desk */}
          <MiniGLB
            url="/models/monitor/monitor-silver.glb"
            targetSize={0.7}
            position={[0, 0.025, -0.35]}
          />
          <MiniGLB
            url="/models/keyboard/wraith-w60-mavi.glb"
            targetSize={0.55}
            position={[-0.2, 0.025, 0.25]}
          />
          <MiniGLB
            url="/models/mouse/finalmouse-ulx-frost.glb"
            targetSize={0.25}
            position={[0.8, 0.025, 0.3]}
          />
        </Suspense>
      </Canvas>
      {/* Drag label */}
      <div className="absolute bottom-4 left-4 flex items-center gap-1.5">
        <div className="w-6 h-6 rounded-md bg-black/[0.04] border border-black/[0.08] flex items-center justify-center text-[11px]">
          {'\u{1F9CA}'}
        </div>
        <span className="text-[10px] text-[var(--light-mid)]">Sürükle & bırak</span>
      </div>
    </div>
  );
}

const scenes = [TransformScene, GenerateScene, BuilderScene];

export function FeatureGrid() {
  return (
    <section className="relative z-[1] px-6 md:px-12 pb-10 max-w-[1320px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {paths.map((card, i) => {
          const Scene = scenes[i];
          return (
            <motion.div
              key={card.step}
              className="h-full"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.15 }}
            >
              <Link href={card.href} className="no-underline block group h-full">
                <div className="bg-white/65 backdrop-blur-[20px] border border-white/50 rounded-3xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.08),0_1px_3px_rgba(0,0,0,0.05)] transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12),0_8px_24px_rgba(0,0,0,0.08)] hover:border-white/60 relative h-full flex flex-col">
                  {/* Glow on hover */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[200px] opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none z-0"
                    style={{ background: `radial-gradient(ellipse at 50% 0%, ${card.glowColor}, transparent 70%)` }}
                  />

                  {/* Visual scene */}
                  <div className="relative h-[220px] overflow-hidden">
                    <Scene />
                  </div>

                  {/* Content */}
                  <div className="p-7 relative z-[1] flex flex-col flex-1">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10.5px] font-medium tracking-wider mb-3.5 border ${card.badgeClass} self-start`}>
                      <span>{card.step}</span> {card.label}
                    </div>
                    <h3 className="font-[family-name:var(--font-instrument-serif)] text-2xl font-normal leading-tight mb-2 tracking-tight text-[var(--dark)]">
                      {card.title}
                    </h3>
                    <p className="text-[13.5px] leading-relaxed text-[var(--mid)] font-light mb-5 flex-1">
                      {card.desc}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex gap-1.5">
                        {card.tags.map((tag) => (
                          <span key={tag} className="px-2.5 py-1 bg-white/60 border border-white/50 rounded-full text-[11px] text-[var(--light-mid)]">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-lg text-[var(--mid)] opacity-50 transition-all group-hover:translate-x-1 group-hover:opacity-100">
                        {'\u2192'}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
