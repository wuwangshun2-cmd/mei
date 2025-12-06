import React, { useMemo } from 'react';
import * as THREE from 'three';
import { COLORS, TREE_CONFIG } from '../constants';
import { GoldBauble } from './Decorations';

interface TreeLayerProps {
  position: [number, number, number];
  radius: number;
  height: number;
  scale: number;
}

const TreeLayer: React.FC<TreeLayerProps> = ({ position, radius, height, scale }) => {
  // Create geometry for the foliage
  const geometry = useMemo(() => new THREE.ConeGeometry(radius, height, 8, 1, true), [radius, height]);
  
  return (
    <mesh position={position} scale={scale} castShadow receiveShadow geometry={geometry}>
      <meshStandardMaterial 
        color={COLORS.EMERALD} 
        roughness={0.8}
        metalness={0.1}
        side={THREE.DoubleSide}
        flatShading={false}
      />
    </mesh>
  );
};

export const LuxuryTree: React.FC = () => {
  const layers = useMemo(() => {
    const items = [];
    const layerCount = TREE_CONFIG.layers;
    const totalHeight = TREE_CONFIG.height;
    const maxRadius = TREE_CONFIG.baseRadius;

    for (let i = 0; i < layerCount; i++) {
      const t = i / layerCount;
      const radius = maxRadius * (1 - t * 0.8);
      const y = (i * (totalHeight / layerCount)) * 0.8;
      items.push({
        position: [0, y, 0] as [number, number, number],
        radius: radius,
        height: totalHeight / layerCount * 1.5,
        scale: 1 - t * 0.1,
        id: i
      });
    }
    return items;
  }, []);

  // Generate ornament positions procedurally based on tree layers
  const ornaments = useMemo(() => {
    const coords: { position: [number, number, number], color: string, scale: number, key: string }[] = [];
    
    layers.forEach((layer, layerIndex) => {
        const count = Math.max(4, Math.floor(layer.radius * 5)); // Fewer at top
        for(let i=0; i<count; i++) {
            const angle = (i / count) * Math.PI * 2 + (layerIndex * 0.5); // Offset rotation per layer
            const r = layer.radius * 0.9; // Slightly embedded
            const y = layer.position[0] - (layer.height * 0.3) + layer.position[1]; 
            
            const x = Math.cos(angle) * r;
            const z = Math.sin(angle) * r;
            
            coords.push({
                position: [x, y, z],
                color: Math.random() > 0.7 ? COLORS.GOLD_ROSE : COLORS.GOLD_METALLIC,
                scale: 0.8 + Math.random() * 0.4,
                key: `ornament-${layerIndex}-${i}`
            });
        }
    });
    return coords;
  }, [layers]);

  return (
    <group position={[0, -2.5, 0]}>
      {/* Tree Body */}
      {layers.map((layer) => (
        <TreeLayer key={layer.id} {...layer} />
      ))}
      
      {/* Ornaments */}
      {ornaments.map((orn) => (
        <GoldBauble key={orn.key} {...orn} />
      ))}

      {/* Trunk (barely visible but needed for base) */}
      <mesh position={[0, 1, 0]} castShadow>
        <cylinderGeometry args={[0.8, 1, 4]} />
        <meshStandardMaterial color="#1a1a1a" roughness={1} />
      </mesh>
    </group>
  );
};
