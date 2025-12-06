import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles, Float, Icosahedron } from '@react-three/drei';
import * as THREE from 'three';
import { COLORS } from '../constants';
import { DecorationProps } from '../types';

export const GoldBauble: React.FC<DecorationProps> = ({ position, scale = 1, color = COLORS.GOLD_METALLIC }) => {
  return (
    <mesh position={position} scale={scale} castShadow receiveShadow>
      <sphereGeometry args={[0.2, 32, 32]} />
      <meshPhysicalMaterial 
        color={color}
        metalness={1}
        roughness={0.15}
        clearcoat={1}
        clearcoatRoughness={0.1}
        emissive={color}
        emissiveIntensity={0.2}
      />
    </mesh>
  );
};

export const StarTopper: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.5;
      meshRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
    }
  });

  return (
    <group position={position}>
        <pointLight intensity={5} color={COLORS.GOLD_BRIGHT} distance={10} decay={2} />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <mesh ref={meshRef}>
            <octahedronGeometry args={[0.6, 0]} />
            <meshStandardMaterial 
              color={COLORS.GOLD_BRIGHT} 
              emissive={COLORS.GOLD_BRIGHT}
              emissiveIntensity={2}
              toneMapped={false}
            />
          </mesh>
          {/* Outer Halo */}
          <mesh scale={1.8}>
            <octahedronGeometry args={[0.4, 0]} />
            <meshBasicMaterial 
              color={COLORS.GOLD_BRIGHT} 
              transparent 
              opacity={0.2} 
              wireframe
            />
          </mesh>
        </Float>
    </group>
  );
};

export const MagicDust: React.FC = () => {
  return (
    <Sparkles 
      count={200} 
      scale={[10, 12, 10]} 
      size={4} 
      speed={0.4} 
      opacity={0.8}
      color={COLORS.GOLD_BRIGHT}
    />
  );
};
