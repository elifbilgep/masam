'use client';

import { Suspense, useMemo, useRef, createContext, useContext } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Environment } from '@react-three/drei';
import * as THREE from 'three';

/* ── Shared drag state (pauses scroll while dragging) ── */
const scrollPaused = { current: false };

/* ── Tüm 3D ürünler ── */
const marqueeProducts = [
  { url: '/models/keyboard/luminkey75-v2.glb',       rot: [-0.5, 0.3, 0] as const },
  { url: '/models/mouse/wraith-w1.glb',              rot: [-0.3, 0.3, 0] as const },
  { url: '/models/keyboard/wraith-w60-mavi.glb',     rot: [-0.5, -0.3, 0] as const },
  { url: '/models/headset/atk-white-gaming.glb',     rot: [0, 0.3, 0] as const },
  { url: '/models/mouse/lamzu-maya-x-purple.glb',    rot: [-0.3, -0.3, 0] as const },
  { url: '/models/keyboard/epomaker-split70.glb',    rot: [-0.5, 0.4, 0] as const },
  { url: '/models/microphone/maono-studio.glb',      rot: [0, 0.2, 0] as const },
  { url: '/models/mouse/white-wireless.glb',          rot: [-0.3, 0.4, 0] as const },
  { url: '/models/keyboard/wobkey-crush-80.glb',     rot: [-0.5, -0.2, 0] as const },
  { url: '/models/mouse/blazing-sky.glb',             rot: [-0.3, 0.2, 0] as const },
  { url: '/models/keyboard/yunzii-ql75.glb',          rot: [-0.5, 0.3, 0] as const },
  { url: '/models/headset/fantech-harmony-pro.glb',  rot: [0, -0.3, 0] as const },
  { url: '/models/mousepad/wraith-ace-glimpse.glb',  rot: [-0.8, 0, 0.1] as const },
  { url: '/models/keyboard/wraith-w60-siyah.glb',    rot: [-0.5, -0.4, 0] as const },
  { url: '/models/mouse/finalmouse-ulx-frost.glb',   rot: [-0.3, -0.2, 0] as const },
  { url: '/models/keyboard/manga-wraith-w60.glb',    rot: [-0.5, 0.2, 0] as const },
  { url: '/models/headset/atk-neptune-n9.glb',       rot: [0, -0.2, 0] as const },
];

const SPACING = 5.6;
const SET_WIDTH = marqueeProducts.length * SPACING;

/* ── GLB model (auto-scale & center) ── */
function MiniGLB({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const clone = useMemo(() => {
    const c = scene.clone(true);
    const box = new THREE.Box3().setFromObject(c);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    if (maxDim > 0) c.scale.setScalar(3.6 / maxDim);
    const sb = new THREE.Box3().setFromObject(c);
    const center = sb.getCenter(new THREE.Vector3());
    c.position.set(-center.x, -center.y, -center.z);
    return c;
  }, [scene]);
  return <primitive object={clone} />;
}

/* ── Single product with float + slow rotate + drag to spin ── */
function ProductModel({
  url,
  rotation,
  floatDelay,
}: {
  url: string;
  rotation: readonly [number, number, number];
  floatDelay: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const { gl } = useThree();
  const dragging = useRef(false);
  const dragX = useRef(0);
  const userRotY = useRef(0);
  const autoRotBase = useRef(0);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() + floatDelay;
    ref.current.position.y = Math.sin(t * 0.7) * 0.08;
    if (!dragging.current) {
      ref.current.rotation.y = rotation[1] + t * 0.15 + userRotY.current;
      autoRotBase.current = t * 0.15;
    }
  });

  return (
    <group
      ref={ref}
      rotation={[rotation[0], rotation[1], rotation[2]]}
      onPointerDown={(e) => {
        e.stopPropagation();
        dragging.current = true;
        scrollPaused.current = true;
        dragX.current = e.nativeEvent.clientX;
        gl.domElement.setPointerCapture(e.nativeEvent.pointerId);
      }}
      onPointerMove={(e) => {
        if (!dragging.current || !ref.current) return;
        e.stopPropagation();
        const delta = (e.nativeEvent.clientX - dragX.current) * 0.015;
        ref.current.rotation.y += delta;
        dragX.current = e.nativeEvent.clientX;
      }}
      onPointerUp={(e) => {
        if (!dragging.current || !ref.current) return;
        dragging.current = false;
        scrollPaused.current = false;
        userRotY.current = ref.current.rotation.y - rotation[1] - autoRotBase.current;
        gl.domElement.releasePointerCapture(e.nativeEvent.pointerId);
      }}
    >
      <MiniGLB url={url} />
    </group>
  );
}

/* ── Infinite scrolling group ── */
const START_OFFSET = -14;

function ScrollingProducts() {
  const groupRef = useRef<THREE.Group>(null);
  const allItems = [...marqueeProducts, ...marqueeProducts];

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (!scrollPaused.current) {
      groupRef.current.position.x -= delta * 1.5;
    }
    if (groupRef.current.position.x <= START_OFFSET - SET_WIDTH) {
      groupRef.current.position.x += SET_WIDTH;
    }
  });

  return (
    <group ref={groupRef} position={[START_OFFSET, 0, 0]}>
      {allItems.map((p, i) => (
        <group key={i} position={[i * SPACING, 0, 0]}>
          <ProductModel url={p.url} rotation={p.rot} floatDelay={i * 0.5} />
        </group>
      ))}
    </group>
  );
}

/* ── Exported strip ── */
export function ProductsStrip() {
  return (
    <div className="w-full overflow-hidden -mt-4" style={{ height: 320 }}>
      <Canvas
        orthographic
        camera={{ zoom: 55, position: [0, 0, 10] }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <Suspense fallback={null}>
          <ScrollingProducts />
          <Environment preset="studio" environmentIntensity={0.2} />
        </Suspense>
      </Canvas>
    </div>
  );
}
