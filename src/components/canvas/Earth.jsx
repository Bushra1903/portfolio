import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, Sphere } from "@react-three/drei";
import CanvasLoader from "../ui/Loader";
import * as THREE from "three";

const HolographicEarth = () => {
  const earthRef = useRef();
  const auraRef = useRef();
  
  useFrame((state) => {
    if (earthRef.current) earthRef.current.rotation.y += 0.005;
    if (auraRef.current) {
      auraRef.current.rotation.y -= 0.002;
      // Pulse scale
      const s = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.02;
      auraRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group>
      {/* Inner solid core */}
      <Sphere args={[0.95, 32, 32]}>
        <meshBasicMaterial color="#1a103c" />
      </Sphere>
      
      {/* Wireframe globe */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhysicalMaterial 
          color="#c4b5fd" 
          emissive="#7c3aed"
          emissiveIntensity={0.8}
          wireframe
          roughness={0.2}
          transmission={0.5}
          thickness={0.5}
        />
      </mesh>
      
      {/* Holographic aura */}
      <mesh ref={auraRef}>
        <sphereGeometry args={[1.15, 32, 32]} />
        <meshBasicMaterial 
          color="#22d3ee" 
          transparent 
          opacity={0.1}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
};

const EarthCanvas = () => (
  <Canvas
    shadows
    frameloop="always"
    dpr={[1, 2]}
    gl={{ preserveDrawingBuffer: true, antialias: true }}
    camera={{ fov: 45, near: 0.1, far: 200, position: [-4, 3, 6] }}
  >
    <Suspense fallback={<CanvasLoader />}>
      <OrbitControls
        autoRotate
        autoRotateSpeed={0.5}
        enableZoom={false}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
      />
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} color="#c4b5fd" />
      <pointLight position={[-5, 3, 5]} intensity={2} color="#34d399" />
      <HolographicEarth />
    </Suspense>
    <Preload all />
  </Canvas>
);

export default EarthCanvas;
