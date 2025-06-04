import { useGLTF } from '@react-three/drei';
useGLTF.preload('/assets/house/suburban_house/scene.gltf');
import { useEffect } from 'react';


export default function House() {
  const { scene } = useGLTF("/assets/house/scene.gltf");

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  return <primitive object={scene} scale={[0.6, 0.6, 0.6]} />;
}
