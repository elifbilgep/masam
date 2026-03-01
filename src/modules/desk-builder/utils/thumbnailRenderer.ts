import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const SIZE = 256;

let renderer: THREE.WebGLRenderer | null = null;
let scene: THREE.Scene | null = null;
let camera: THREE.PerspectiveCamera | null = null;
const loader = new GLTFLoader();

function ensureRenderer() {
  if (renderer) return;

  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;

  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(SIZE, SIZE);
  renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  scene = new THREE.Scene();

  // Lighting
  const ambient = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambient);

  const dirLight = new THREE.DirectionalLight(0xffffff, 1.0);
  dirLight.position.set(3, 5, 4);
  scene.add(dirLight);

  const fillLight = new THREE.DirectionalLight(0xb0b0ff, 0.3);
  fillLight.position.set(-3, 2, -2);
  scene.add(fillLight);

  camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
}

export async function renderThumbnail(modelPath: string, modelRotation?: [number, number, number]): Promise<string> {
  ensureRenderer();
  if (!renderer || !scene || !camera) throw new Error('Renderer not initialized');

  const gltf = await loader.loadAsync(modelPath);
  const model = gltf.scene;

  // Apply rotation fix before computing bounds
  if (modelRotation) {
    model.rotation.set(modelRotation[0], modelRotation[1], modelRotation[2]);
    model.updateMatrixWorld(true);
  }

  // Auto-center and scale
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());

  const maxDim = Math.max(size.x, size.y, size.z);
  if (maxDim > 0) {
    const scale = 1.8 / maxDim;
    model.scale.setScalar(scale);
  }

  // Recompute after scale
  const scaledBox = new THREE.Box3().setFromObject(model);
  const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
  const scaledSize = scaledBox.getSize(new THREE.Vector3());

  model.position.sub(scaledCenter);

  // Position camera
  const dist = Math.max(scaledSize.x, scaledSize.y, scaledSize.z) * 1.8;
  camera.position.set(dist * 0.7, dist * 0.5, dist * 0.9);
  camera.lookAt(0, 0, 0);

  // Add model, render, capture
  scene.add(model);
  renderer.render(scene, camera);
  const dataUrl = renderer.domElement.toDataURL('image/png');

  // Dispose model
  scene.remove(model);
  model.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.geometry?.dispose();
      if (Array.isArray(child.material)) {
        child.material.forEach((m) => m.dispose());
      } else {
        child.material?.dispose();
      }
    }
  });

  return dataUrl;
}

export function disposeRenderer() {
  if (renderer) {
    renderer.dispose();
    renderer.forceContextLoss();
    renderer = null;
  }
  scene = null;
  camera = null;
}
