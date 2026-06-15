import { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

const Stars = (props) => {
  const ref = useRef();
  
  // Create 3 layers of stars for depth and color variety
  const [sphere1] = useState(() => random.inSphere(new Float32Array(2000), { radius: 1.2 }));
  const [sphere2] = useState(() => random.inSphere(new Float32Array(2000), { radius: 1.5 }));
  const [sphere3] = useState(() => random.inSphere(new Float32Array(1500), { radius: 2.0 }));

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]} ref={ref}>
      <Points positions={sphere1} stride={3} frustumCulled {...props}>
        <PointMaterial transparent color="#a78bfa" size={0.003} sizeAttenuation={true} depthWrite={false} />
      </Points>
      <Points positions={sphere2} stride={3} frustumCulled {...props}>
        <PointMaterial transparent color="#34d399" size={0.002} sizeAttenuation={true} depthWrite={false} />
      </Points>
      <Points positions={sphere3} stride={3} frustumCulled {...props}>
        <PointMaterial transparent color="#22d3ee" size={0.0025} sizeAttenuation={true} depthWrite={false} />
      </Points>
    </group>
  );
};

const StarsCanvas = () => (
  <div className="w-full h-auto absolute inset-0 z-[-1] pointer-events-none">
    <Canvas camera={{ position: [0, 0, 1] }}>
      <Suspense fallback={null}>
        <Stars />
      </Suspense>
      <Preload all />
    </Canvas>
  </div>
);

export default StarsCanvas;
