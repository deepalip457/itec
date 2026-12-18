import React, { Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  OrbitControls,
  Sphere,
  TorusKnot,
  Environment,
} from "@react-three/drei";
import * as THREE from "three";
function Orb() {
  const ref = React.useRef();
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.12;
      ref.current.rotation.y += delta * 0.2;
    }
  });
  return (
    <group ref={ref}>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.65}>
        <TorusKnot args={[1.05, 0.32, 180, 24, 2, 3]} scale={1.02}>
          <MeshDistortMaterial
            color="#2458e8"
            roughness={0.18}
            metalness={0.68}
            distort={0.22}
            speed={2.2}
          />
        </TorusKnot>
      </Float>
      <Sphere args={[1.65, 48, 48]} scale={1.01}>
        <meshBasicMaterial
          color="#7da3ff"
          wireframe
          transparent
          opacity={0.12}
        />
      </Sphere>
    </group>
  );
}
export default function Scene() {
  return (
    <div className="scene-wrap">
      <Canvas camera={{ position: [0, 0, 5.2], fov: 42 }} dpr={[1, 1.7]}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[3, 4, 5]} intensity={3} />
        <pointLight position={[-3, -2, 2]} color="#7aa2ff" intensity={20} />
        <Suspense fallback={null}>
          <Orb />
          <Environment preset="city" />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.55}
        />
      </Canvas>
    </div>
  );
}
