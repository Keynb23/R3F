import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';

export function useFirstPersonMovement(playerRef) {
  const keys = useRef({});
  const velocity = 0.1;
  const { camera } = useThree();

  useEffect(() => {
    const handleKeyDown = (e) => (keys.current[e.key.toLowerCase()] = true);
    const handleKeyUp = (e) => (keys.current[e.key.toLowerCase()] = false);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useFrame(() => {
    if (!playerRef.current) return;

    const direction = [0, 0, 0];
    if (keys.current['w']) direction[2] -= velocity;
    if (keys.current['s']) direction[2] += velocity;
    if (keys.current['a']) direction[0] -= velocity;
    if (keys.current['d']) direction[0] += velocity;

    // Move player
    playerRef.current.position.x += direction[0];
    playerRef.current.position.z += direction[2];

    // Move camera with player
    camera.position.x = playerRef.current.position.x;
    camera.position.y = playerRef.current.position.y + 0.2;
    camera.position.z = playerRef.current.position.z;
  });
}
