import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, MeshReflectorMaterial, SoftShadows, Float } from '@react-three/drei';
import { Effects } from './Effects';
import { LuxuryTree } from './Tree';
import { StarTopper, MagicDust } from './Decorations';
import { COLORS } from '../constants';

const RotatingGroup: React.FC<{ children: React.ReactNode, active: boolean }> = ({ children, active }) => {
    const groupRef = useRef<any>(null);
    useFrame((state, delta) => {
        if (groupRef.current && active) {
            groupRef.current.rotation.y += delta * 0.1;
        }
    });
    return <group ref={groupRef}>{children}</group>;
};

export const Scene: React.FC<{ autoRotate: boolean }> = ({ autoRotate }) => {
  return (
    <Canvas shadows dpr={[1, 2]} className="w-full h-full">
      <PerspectiveCamera makeDefault position={[0, 2, 12]} fov={45} />
      
      {/* Lighting */}
      <ambientLight intensity={0.2} color={COLORS.EMERALD_DEEP} />
      <spotLight 
        position={[10, 20, 10]} 
        angle={0.3} 
        penumbra={1} 
        intensity={1000} 
        castShadow 
        shadow-bias={-0.0001}
        color={COLORS.WHITE_WARM}
      />
      <pointLight position={[-10, 5, -10]} intensity={200} color={COLORS.GOLD_ROSE} />

      {/* Environment for reflections */}
      <Environment preset="city" />

      {/* The Tree & Decorations */}
      <RotatingGroup active={autoRotate}>
        <Float speed={1} rotationIntensity={0} floatIntensity={0.2}>
            <LuxuryTree />
            <StarTopper position={[0, 4.5, 0]} />
        </Float>
      </RotatingGroup>

      <MagicDust />

      {/* Reflective Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={40}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#050505"
          metalness={0.5}
          mirror={0} // Fixed: mirror is not a valid prop on MeshReflectorMaterial in types, but args 0 or 1. Actually mirror is 0 or 1.
        />
      </mesh>

      <Effects />
      <OrbitControls 
        enablePan={false} 
        minPolarAngle={Math.PI / 4} 
        maxPolarAngle={Math.PI / 2}
        minDistance={8}
        maxDistance={20}
      />
      <SoftShadows size={10} samples={10} focus={0} />
    </Canvas>
  );
};
