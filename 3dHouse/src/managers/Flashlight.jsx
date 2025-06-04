import * as THREE from 'three';
import { useThree, useFrame } from '@react-three/fiber';
import { useRef } from 'react';



function Flashlight () {
    
    const lightRef = useRef();
    const targetRef = useRef();
    const { camera } = useThree();

    useFrame(() => {
        if (lightRef.current && targetRef.current) {
        lightRef.current.position.copy(camera.position);
        targetRef.current.position.copy(
            new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).add(camera.position)
        );
        lightRef.current.target.updateMatrixWorld();
        }
    });

    return (
        <>
        <spotLight
            ref={lightRef}
            intensity={4}
            distance={15}
            angle={0.3}
            penumbra={0.5}
            castShadow
            target={targetRef.current}
        />
        <object3D ref={targetRef} />
        </>
    );
}


export default Flashlight;