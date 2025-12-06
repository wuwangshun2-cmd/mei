import React from 'react';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';

export const Effects: React.FC = () => {
  return (
    <EffectComposer disableNormalPass>
      {/* Cinematic Vignette */}
      <Vignette eskil={false} offset={0.1} darkness={1.1} />
      
      {/* Opulent Glow */}
      <Bloom 
        luminanceThreshold={0.8} 
        mipmapBlur 
        intensity={1.5} 
        radius={0.6}
      />
      
      {/* Subtle Grain for Film Look */}
      <Noise opacity={0.02} blendFunction={BlendFunction.OVERLAY} />
    </EffectComposer>
  );
};
