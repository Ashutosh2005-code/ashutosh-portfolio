import { Canvas } from '@react-three/fiber';
import { useState } from 'react';
import HeroFallback from '../components/HeroFallback';
import FloatingObjects from './FloatingObjects';

export default function HeroScene() {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return <HeroFallback />;
  }

  return (
    <div className="relative h-full w-full min-h-[380px] select-none">
      {/* Backing radial glow behind canvas for depth */}
      <div
        className="ambient-orb-violet pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90"
        aria-hidden="true"
      />
      <div
        className="ambient-orb-cyan pointer-events-none absolute top-1/3 right-4 h-[280px] w-[280px] rounded-full opacity-75"
        aria-hidden="true"
      />

      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 44 }}
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
          dom.addEventListener(
            'webglcontextlost',
            (event) => {
              event.preventDefault();
              setContextLost(true);
            },
            false
          );
        }}
        aria-hidden="true"
        className="!h-full !w-full"
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 6, 5]} intensity={1.8} color="#c4b5fd" />
        <pointLight position={[-5, -4, 4]} intensity={2.2} color="#22d3ee" />
        <pointLight position={[3, -3, -4]} intensity={1.5} color="#3b82f6" />
        <FloatingObjects />
      </Canvas>
    </div>
  );
}
