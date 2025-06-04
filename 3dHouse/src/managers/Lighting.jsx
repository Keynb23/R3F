export default function Lighting () {
    return (
        <>
        <ambientLight intensity={0.25} />
        <pointLight position={[0, 5, 0]} intensity={1} distance={10} />
        <spotLight position={[5, 10, 5]} angle={0.2} penumbra={1} intensity={2} castShadow />
        
        </>
    );
}