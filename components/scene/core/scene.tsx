"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { InteractiveModel } from "./model";
import { ThreeSceneProps } from "./type";

export function ThreeScene({ modelUrl, accentColor, autoRotate, scale, onStatusChange }: ThreeSceneProps) {
  return (
    <Canvas>
      <ambientLight intensity={1.1} />
      <directionalLight position={[5, 8, 4]} intensity={2.2} castShadow shadow-mapSize={[2048, 2048]} />
      <InteractiveModel
        modelUrl={modelUrl}
        accentColor={accentColor}
        autoRotate={autoRotate}
        scale={scale}
        onStatusChange={onStatusChange}
      />
      <OrbitControls enableDamping dampingFactor={0.08} minDistance={2.5} maxDistance={12} />
    </Canvas>
  );
}
