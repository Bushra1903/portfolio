import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Decal,
  Float,
  OrbitControls,
  Preload,
  useTexture,
} from "@react-three/drei";
import CanvasLoader from "../ui/Loader";

/**
 * Enhanced Ball — deep-indigo sphere with:
 *  • multi-point studio lighting for depth
 *  • subtle violet rim light
 *  • higher-res icosahedron (subdivision 3)
 *  • slightly tighter float parameters for a premium feel
 */
const Ball = ({ imgUrl }) => {
  const [decal] = useTexture([imgUrl]);

  return (
    <Float
      speed={1.8}
      rotationIntensity={1.2}
      floatIntensity={2.0}
    >
      {/* ── Lighting rig ────────────────────────────────── */}

      {/* soft fill — keeps shadow side from going pure black */}
      <ambientLight intensity={0.28} />

      {/* key light — warm-white from upper-right */}
      <directionalLight
        position={[5, 5, 3]}
        intensity={1.1}
        color="#ffffff"
      />

      {/* cool fill from left — adds the characteristic indigo tint */}
      <directionalLight
        position={[-4, 2, -3]}
        intensity={0.5}
        color="#c7d2fe"
      />

      {/* rim / back light — violet glow that outlines the sphere */}
      <pointLight
        position={[-2, -2, -4]}
        intensity={0.9}
        color="#6366f1"
        distance={12}
        decay={2}
      />

      {/* bottom bounce — subtle, prevents the underside from flattening */}
      <pointLight
        position={[0, -4, 2]}
        intensity={0.25}
        color="#818cf8"
        distance={8}
        decay={2}
      />

      {/* ── Mesh ────────────────────────────────────────── */}
      <mesh castShadow receiveShadow scale={2.75}>
        {/* subdivision 3 → ~320 faces, smooth silhouette */}
        <icosahedronGeometry args={[1, 3]} />

        <meshStandardMaterial
          color="#1a1640"        /* slightly deeper indigo */
          metalness={0.18}
          roughness={0.18}       /* shinier = more visible lighting */
          envMapIntensity={1.1}
          polygonOffset
          polygonOffsetFactor={-5}
        />

        <Decal
          position={[0, 0, 1]}
          rotation={[2 * Math.PI, 0, 6.25]}
          scale={1.0}
          map={decal}
          depthTest={false}
          depthWrite={true}
        />
      </mesh>
    </Float>
  );
};

const BallCanvas = ({ icon }) => (
  <Canvas
    dpr={[1, 2]}
    gl={{ preserveDrawingBuffer: true, antialias: true, alpha: true }}
    camera={{ position: [0, 0, 5], fov: 42 }}
    style={{ background: "transparent" }}
  >
    <Suspense fallback={<CanvasLoader />}>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={false}
        maxPolarAngle={Math.PI}
        minPolarAngle={0}
      />
      <Ball imgUrl={icon} />
    </Suspense>
    <Preload all />
  </Canvas>
);

export default BallCanvas;