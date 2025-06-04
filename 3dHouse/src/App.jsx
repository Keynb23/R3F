import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import "./App.css";
import { Environment } from "@react-three/drei";
import House from "./components/House";
import FirstPersonPlayer from "./managers/FirstPersonPlayer";
import Lighting from "./managers/Lighting";
import TriggerZone from "./TriggerZone";
import Flashlight from "./managers/Flashlight";
import AudioManager from "./managers/AudioManager";
import ClickToStart from "./clickToStart";
import LoadingScreen from "./loadingScreen/LoadingScreen";
import { Html } from "@react-three/drei";

function App() {
  return (
    <>
      <ClickToStart />
      <div id="canvas-container">
        <Canvas shadows camera={{ fov: 75 }}>
          <Suspense
            fallback={
              <Html center>
                <LoadingScreen />
              </Html>
            }
          >
            <Environment preset="night" />
            <mesh receiveShadow position={[0, -2, 0]}>
              <boxGeometry args={[100, 1, 100]} />
              <meshStandardMaterial color="#111" />
              sd
            </mesh>
            <House />
            <FirstPersonPlayer />
            <Flashlight />
            <Lighting />
            <TriggerZone position={[0, 1, -3]} sound="creak" />
          </Suspense>
          <AudioManager />
        </Canvas>
      </div>
    </>
  );
}
export default App;
