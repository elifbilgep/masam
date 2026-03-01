'use client';

import { Canvas } from '@react-three/fiber';
import {
  OrbitControls,
  Environment,
  ContactShadows,
  RoundedBox,
  Grid,
  useGLTF,
} from '@react-three/drei';
import { useDeskStore } from '../hooks/useDeskStore';
import { products } from '../data/products';
import {
  useRef,
  forwardRef,
  useImperativeHandle,
  useState,
  useEffect,
  useMemo,
  Suspense,
} from 'react';
import * as THREE from 'three';

const DESK_WIDTH = 4;
const DESK_DEPTH = 2;
const DESK_HEIGHT = 0.08;
const DESK_Y = 0;
const LEG_HEIGHT = 1.5;
const LEG_RADIUS = 0.06;

function Desk() {
  const deskColor = useDeskStore((s) => s.deskColor);

  // Derive darker leg color from desk color
  const legColor = useMemo(() => {
    const c = new THREE.Color(deskColor);
    c.multiplyScalar(0.7);
    return '#' + c.getHexString();
  }, [deskColor]);

  return (
    <group>
      <RoundedBox args={[DESK_WIDTH, DESK_HEIGHT, DESK_DEPTH]} position={[0, DESK_Y, 0]} radius={0.02}>
        <meshStandardMaterial color={deskColor} roughness={0.95} metalness={0} />
      </RoundedBox>
      {[
        [-(DESK_WIDTH / 2 - 0.15), -LEG_HEIGHT / 2, -(DESK_DEPTH / 2 - 0.15)],
        [(DESK_WIDTH / 2 - 0.15), -LEG_HEIGHT / 2, -(DESK_DEPTH / 2 - 0.15)],
        [-(DESK_WIDTH / 2 - 0.15), -LEG_HEIGHT / 2, (DESK_DEPTH / 2 - 0.15)],
        [(DESK_WIDTH / 2 - 0.15), -LEG_HEIGHT / 2, (DESK_DEPTH / 2 - 0.15)],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <cylinderGeometry args={[LEG_RADIUS, LEG_RADIUS, LEG_HEIGHT, 8]} />
          <meshStandardMaterial color={legColor} />
        </mesh>
      ))}
    </group>
  );
}

/* ── GLB Model Loader ─────────────────────────────────── */

function GLBModel({
  url,
  targetWidth,
  modelRotation,
}: {
  url: string;
  targetWidth: number;
  modelRotation?: [number, number, number];
}) {
  const { scene } = useGLTF(url);

  const processedScene = useMemo(() => {
    const clone = scene.clone(true);

    // Apply model rotation fix before anything else
    if (modelRotation) {
      clone.rotation.set(modelRotation[0], modelRotation[1], modelRotation[2]);
      clone.updateMatrixWorld(true);
    }

    // Compute bounding box of the original model
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());

    // Scale so the widest axis matches targetWidth
    const maxDim = Math.max(size.x, size.y, size.z);
    if (maxDim > 0) {
      const s = targetWidth / maxDim;
      clone.scale.setScalar(s);
    }

    // Re-compute after scaling
    const scaledBox = new THREE.Box3().setFromObject(clone);
    const center = scaledBox.getCenter(new THREE.Vector3());
    const scaledSize = scaledBox.getSize(new THREE.Vector3());

    // Center horizontally, sit on y=0
    clone.position.set(
      -center.x,
      -scaledBox.min.y,
      -center.z,
    );

    return { object: clone, height: scaledSize.y };
  }, [scene, targetWidth, modelRotation]);

  return <primitive object={processedScene.object} />;
}

/** Fallback box shown while GLB is loading */
function FallbackBox({ width, height, depth, color }: { width: number; height: number; depth: number; color: string }) {
  return (
    <mesh>
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial color={color} transparent opacity={0.3} wireframe />
    </mesh>
  );
}

/* ── Drag plane (invisible, used for raycasting) ──────── */

const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -(DESK_Y + DESK_HEIGHT / 2));
const intersectPoint = new THREE.Vector3();

/* ── Draggable Product ────────────────────────────────── */

interface DraggableProductProps {
  instanceId: string;
  productId: string;
  position: [number, number, number];
  rotation: number;
}

function DraggableProduct({ instanceId, productId, position, rotation }: DraggableProductProps) {
  const product = products.find((p) => p.id === productId);
  const updatePosition = useDeskStore((s) => s.updateProductPosition);
  const updateRotation = useDeskStore((s) => s.updateProductRotation);
  const removeProduct = useDeskStore((s) => s.removeProduct);
  const setIsDragging = useDeskStore((s) => s.setIsDragging);
  const groupRef = useRef<THREE.Group>(null);
  const dragging = useRef(false);
  const planeY = DESK_Y + DESK_HEIGHT / 2;

  if (!product) return null;

  const { width, depth } = product.dimensions;
  const hasModel = !!product.modelPath;
  const targetWidth = width;

  return (
    <group
      ref={groupRef}
      position={[position[0], planeY, position[2]]}
      rotation={[0, rotation, 0]}
      onPointerDown={(e) => {
        e.stopPropagation();
        dragging.current = true;
        setIsDragging(true);
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!dragging.current) return;
        e.stopPropagation();

        // Raycast against invisible flat plane instead of complex GLB geometry
        e.ray.intersectPlane(dragPlane, intersectPoint);

        const clampedX = Math.max(-(DESK_WIDTH / 2 - width / 2), Math.min(DESK_WIDTH / 2 - width / 2, intersectPoint.x));
        const clampedZ = Math.max(-(DESK_DEPTH / 2 - depth / 2), Math.min(DESK_DEPTH / 2 - depth / 2, intersectPoint.z));

        // Move group directly (no React re-render)
        if (groupRef.current) {
          groupRef.current.position.x = clampedX;
          groupRef.current.position.z = clampedZ;
        }
      }}
      onPointerUp={(e) => {
        if (!dragging.current) return;
        dragging.current = false;
        setIsDragging(false);

        // Commit final position to store once
        if (groupRef.current) {
          const { x, z } = groupRef.current.position;
          updatePosition(instanceId, [x, planeY, z]);
        }
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
        removeProduct(instanceId);
      }}
      onWheel={(e) => {
        e.stopPropagation();
        const step = e.deltaY > 0 ? Math.PI / 12 : -Math.PI / 12; // 15° per tick
        const newRotation = (groupRef.current?.rotation.y ?? rotation) + step;
        if (groupRef.current) {
          groupRef.current.rotation.y = newRotation;
        }
        updateRotation(instanceId, newRotation);
      }}
    >
      {hasModel ? (
        <Suspense
          fallback={
            <FallbackBox
              width={product.dimensions.width}
              height={product.dimensions.height}
              depth={product.dimensions.depth}
              color={product.color}
            />
          }
        >
          <GLBModel url={product.modelPath} targetWidth={targetWidth} modelRotation={product.modelRotation} />
        </Suspense>
      ) : (
        <mesh position={[0, product.dimensions.height / 2, 0]}>
          <boxGeometry args={[width, product.dimensions.height, depth]} />
          <meshStandardMaterial color={product.color} roughness={0.4} metalness={0.3} />
        </mesh>
      )}
    </group>
  );
}

/* ── Scene Content ────────────────────────────────────── */

export interface DeskSceneHandle {
  takeSnapshot: () => string;
}

function SceneContent() {
  const placedProducts = useDeskStore((s) => s.placedProducts);
  const isDragging = useDeskStore((s) => s.isDragging);

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 8, 5]} intensity={0.4} castShadow />
      <directionalLight position={[-3, 4, -2]} intensity={0.15} />
      <pointLight position={[-3, 4, -3]} intensity={0.1} color="#7B2D8E" />

      <Desk />

      {placedProducts.map((placed) => (
        <DraggableProduct
          key={placed.instanceId}
          instanceId={placed.instanceId}
          productId={placed.productId}
          position={placed.position}
          rotation={placed.rotation}
        />
      ))}

      <ContactShadows position={[0, -LEG_HEIGHT, 0]} opacity={0.3} blur={2} far={4} />
      <Grid
        position={[0, -LEG_HEIGHT - 0.01, 0]}
        args={[20, 20]}
        cellSize={0.5}
        cellColor="#333"
        sectionSize={2}
        sectionColor="#555"
        fadeDistance={15}
        infiniteGrid
      />
      <Environment preset="studio" environmentIntensity={0.15} />
      <OrbitControls
        makeDefault
        enabled={!isDragging}
        maxPolarAngle={Math.PI / 2.2}
        minDistance={3}
        maxDistance={10}
        target={[0, 0, 0]}
      />
    </>
  );
}

/* ── Canvas Wrapper ───────────────────────────────────── */

export const DeskScene = forwardRef<DeskSceneHandle>(function DeskScene(_props, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasKey, setCanvasKey] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useImperativeHandle(ref, () => ({
    takeSnapshot: () => {
      if (canvasRef.current) {
        return canvasRef.current.toDataURL('image/png');
      }
      return '';
    },
  }));

  // Listen for context loss and auto-recover after a short delay
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const onLost = (e: Event) => {
      e.preventDefault(); // allow context restore
      setError('WebGL bağlamı kayboldu, yeniden yükleniyor...');
      // Auto-recover after a short delay
      setTimeout(() => {
        setError(null);
        setCanvasKey((k) => k + 1);
      }, 1500);
    };

    canvas.addEventListener('webglcontextlost', onLost);
    return () => canvas.removeEventListener('webglcontextlost', onLost);
  }, [canvasKey]);

  if (error) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#0a0a0f] text-white/60">
        <div className="w-6 h-6 border-2 border-white/30 border-t-[var(--wraith-purple)] rounded-full animate-spin mb-4" />
        <p className="text-sm">{error}</p>
      </div>
    );
  }

  return (
    <Canvas
      key={canvasKey}
      ref={canvasRef}
      camera={{ position: [0, 3, 5], fov: 50 }}
      gl={{
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
        antialias: false,
        failIfMajorPerformanceCaveat: false,
      }}
      dpr={[1, 1.5]}
      className="w-full h-full"
    >
      <SceneContent />
    </Canvas>
  );
});
