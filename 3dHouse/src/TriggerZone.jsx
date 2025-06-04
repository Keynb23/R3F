import { playSound } from './utils/playSound';

export default function TriggerZone({ position = [0, 0, 0], sound = 'creak' }) {
  return (
    <mesh
      position={position}
      onPointerEnter={() => playSound(sound)}
      visible={false}
    >
      <boxGeometry args={[2, 2, 2]} />
      <meshBasicMaterial transparent opacity={0.1} />
    </mesh>
  );
}
