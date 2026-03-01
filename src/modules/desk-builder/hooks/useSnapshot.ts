import { useThree } from '@react-three/fiber';
import { useCallback } from 'react';

export function useSnapshot() {
  const { gl, scene, camera } = useThree();

  const takeSnapshot = useCallback(() => {
    gl.render(scene, camera);
    return gl.domElement.toDataURL('image/png');
  }, [gl, scene, camera]);

  return { takeSnapshot };
}
