import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, Float, Icosahedron, MeshTransmissionMaterial, Octahedron } from "@react-three/drei";
import CanvasLoader from "../ui/Loader";

const AbstractCore = () => {
  const coreRef = useRef();
  
  useFrame((state) => {
    if (coreRef.current) {
      coreRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      coreRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.5;
    }
  });

  return (
    <group>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        {/* Inner glowing core */}
        <Octahedron args={[1, 0]} ref={coreRef}>
          <meshStandardMaterial color="#c4b5fd" emissive="#7c3aed" emissiveIntensity={2} wireframe />
        </Octahedron>

        {/* Outer glass shell */}
        <Icosahedron args={[1.8, 1]}>
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.5}
            chromaticAberration={0.5}
            anisotropy={0.3}
            distortion={0.3}
            distortionScale={0.5}
            temporalDistortion={0.2}
            color="#a78bfa"
            transmission={0.9}
            roughness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </Icosahedron>

        {/* Orbiting rings */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.8, 0.02, 16, 100]} />
          <meshBasicMaterial color="#34d399" transparent opacity={0.4} />
        </mesh>
        <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
          <torusGeometry args={[2.5, 0.02, 16, 100]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.4} />
        </mesh>
      </Float>
    </group>
  );
};

const ComputersCanvas = () => {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0, 8], fov: 45 }}
      gl={{ preserveDrawingBuffer: true, antialias: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={false}
          maxPolarAngle={Math.PI / 2 + 0.2}
          minPolarAngle={Math.PI / 2 - 0.2}
          autoRotate
          autoRotateSpeed={1}
        />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={2} color="#c4b5fd" />
        <spotLight position={[-10, -10, -10]} intensity={1.5} color="#22d3ee" />
        <AbstractCore />
      </Suspense>
      <Preload all />
    </Canvas>
  );
};

export default ComputersCanvas;
