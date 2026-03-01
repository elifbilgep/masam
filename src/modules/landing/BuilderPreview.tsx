'use client';

import { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, Environment, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { ScrollReveal } from '@/design-system/components/ScrollReveal';
import { PillButton } from '@/design-system/components/PillButton';
import { PixelText } from '@/design-system/components/PixelText';

/* ── Mini GLB (auto-scale & center) ── */
function MiniGLB({
  url,
  targetSize = 1,
  position = [0, 0, 0] as [number, number, number],
}: {
  url: string;
  targetSize?: number;
  position?: [number, number, number];
}) {
  const { scene } = useGLTF(url);
  const clone = useMemo(() => {
    const c = scene.clone(true);
    const box = new THREE.Box3().setFromObject(c);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    if (maxDim > 0) c.scale.setScalar(targetSize / maxDim);
    const sb = new THREE.Box3().setFromObject(c);
    const center = sb.getCenter(new THREE.Vector3());
    c.position.set(-center.x, -center.y, -center.z);
    return c;
  }, [scene, targetSize]);
  return (
    <group position={position}>
      <primitive object={clone} />
    </group>
  );
}

/* ── 3D Desk Scene ── */
function DeskPreviewScene() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 5, 4]} intensity={0.9} />
      {/* Desk surface */}
      <RoundedBox args={[3, 0.05, 1.5]} position={[0, 0, 0]} radius={0.02}>
        <meshStandardMaterial color="#d4c4a8" roughness={0.9} />
      </RoundedBox>
      {/* Products on desk */}
      <MiniGLB url="/models/monitor/monitor-silver.glb" targetSize={0.7} position={[0, 0.025, -0.35]} />
      <MiniGLB url="/models/keyboard/wraith-w60-mavi.glb" targetSize={0.55} position={[-0.2, 0.025, 0.25]} />
      <MiniGLB url="/models/mouse/finalmouse-ulx-frost.glb" targetSize={0.25} position={[0.8, 0.025, 0.3]} />
      <Environment preset="studio" environmentIntensity={0.25} />
    </>
  );
}

export function BuilderPreview() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <ScrollReveal direction="left">
          <div>
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[var(--wraith-purple)] mb-4">
              INTERAKTIF KURUCU
            </p>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.15] text-[var(--dark)] mb-6">
              Masanı bir oyun gibi{' '}
              <PixelText className="text-3xl md:text-4xl lg:text-5xl">kur</PixelText>
              <br />
            </h2>
            <p className="text-[var(--mid)] text-lg mb-8 leading-relaxed max-w-lg">
              Gerçek Wraith 3D ürünlerini sanal masana sürükle bırak. Monitörleri, klavyeleri,
              fareleri &mdash; ne istersen düzenle. Oluştur&apos;a bas, yapay zeka senin tasarımını
              fotogerçekçi bir görsele dönüştürsün.
            </p>
            <PillButton href="/builder" variant="primary" size="lg">
              Kurucuyu Dene &rarr;
            </PillButton>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <div className="bg-white/50 backdrop-blur-sm rounded-[24px] aspect-[4/3] flex flex-col items-center justify-center relative overflow-hidden border border-white/40 shadow-lg">
            <div className="w-full h-full">
              <Canvas
                dpr={[1, 1.5]}
                camera={{ position: [3, 2.5, 3], fov: 35 }}
                gl={{ alpha: true, antialias: true }}
                style={{ background: 'transparent' }}
              >
                <Suspense fallback={null}>
                  <DeskPreviewScene />
                </Suspense>
              </Canvas>
            </div>
            <div className="absolute bottom-6">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-[#2a2a2e] text-white/80">
                Sürükle & bırak
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
