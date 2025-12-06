import React, { Suspense, useState } from 'react';
import { Scene } from './components/Scene';
import { UI } from './components/UI';
import { Loader } from '@react-three/drei';

const App: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="relative w-full h-full bg-[#010805]">
      {/* 3D Scene Layer */}
      <Suspense fallback={null}>
        <Scene autoRotate={isPlaying} />
      </Suspense>

      {/* UI Overlay Layer */}
      <UI isPlaying={isPlaying} togglePlay={() => setIsPlaying(!isPlaying)} />

      {/* Loading Screen */}
      <Loader 
        containerStyles={{ background: '#010805' }}
        innerStyles={{ background: '#111', border: '1px solid #D4AF37', width: '200px' }}
        barStyles={{ background: '#D4AF37', height: '2px' }}
        dataInterpolation={(p) => `Loading Luxury ${p.toFixed(0)}%`}
        dataStyles={{ color: '#D4AF37', fontFamily: 'serif', fontSize: '14px', letterSpacing: '0.2em' }}
      />
    </div>
  );
};

export default App;
