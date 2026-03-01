'use client';

import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

function GLBModel({ url, targetWidth }: { url: string; targetWidth: number }) {
  const { scene } = useGLTF(url);

  const cloned = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    if (maxDim > 0) {
      clone.scale.setScalar(targetWidth / maxDim);
    }
    const scaledBox = new THREE.Box3().setFromObject(clone);
    const center = scaledBox.getCenter(new THREE.Vector3());
    clone.position.set(-center.x, -center.y, -center.z);
    return clone;
  }, [scene, targetWidth]);

  return <primitive object={cloned} />;
}

function FloatingModel({
  url,
  floatDelay = 0,
  initialRotationY = 0,
}: {
  url: string;
  floatDelay?: number;
  initialRotationY?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime() + floatDelay;
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.15;
  });

  return (
    <group ref={groupRef} rotation={[0, initialRotationY, 0]}>
      <GLBModel url={url} targetWidth={1.8} />
    </group>
  );
}

interface FloatingProductProps {
  modelPath: string;
  className?: string;
  delay?: number;
  initialRotationY?: number;
  cameraPosition?: [number, number, number];
}

export function FloatingProduct({
  modelPath,
  className = '',
  delay = 0,
  initialRotationY = 0,
  cameraPosition = [0, 0, 3],
}: FloatingProductProps) {
  return (
    <div className={`pointer-events-auto ${className}`}>
      <Canvas
        gl={{ alpha: true, antialias: false }}
        dpr={[1, 1.5]}
        camera={{ position: cameraPosition, fov: 40 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={0.6} />
        <Suspense fallback={null}>
          <FloatingModel url={modelPath} floatDelay={delay} initialRotationY={initialRotationY} />
          <Environment preset="studio" environmentIntensity={0.3} />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={1}
        />
      </Canvas>
    </div>
  );
}
