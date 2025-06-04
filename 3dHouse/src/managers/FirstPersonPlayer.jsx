import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { PointerLockControls } from "@react-three/drei";
import * as THREE from "three";

export default function FirstPersonPlayer() {
  const { camera } = useThree();
  const vel = useRef(new THREE.Vector3());
  const dir = useRef(new THREE.Vector3());
  const keys = useRef({});

  // Setup keyboard listeners
  useEffect(() => {
    const handleKeyDown = (e) => (keys.current[e.code] = true);
    const handleKeyUp = (e) => (keys.current[e.code] = false);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  useFrame(() => {
    dir.current.set(0, 0, 0);
    if (keys.current["KeyW"]) dir.current.z -= 1;
    if (keys.current["KeyS"]) dir.current.z += 1;
    if (keys.current["KeyA"]) dir.current.x -= 1;
    if (keys.current["KeyD"]) dir.current.x += 1;

    dir.current.normalize();
    dir.current.applyEuler(camera.rotation); // move relative to camera direction
    vel.current.copy(dir.current).multiplyScalar(0.012); // Speed
    camera.position.add(vel.current);

    // Lock camera to "floor height"
    camera.position.y = .75;
  });

  return <PointerLockControls />;
}
