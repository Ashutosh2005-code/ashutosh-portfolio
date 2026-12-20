import { Float, MeshDistortMaterial } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function ParticleField({ count = 900 }) {
  const pointsRef = useRef(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#a78bfa'), // violet
      new THREE.Color('#22d3ee'), // cyan
      new THREE.Color('#60a5fa'), // blue
      new THREE.Color('#e2e8f0'), // soft star white
    ];

    // Deterministic seeded generator so renders stay pure
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i += 1) {
      const radius = 3.1 + rand() * 4.2;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);

      const color = palette[Math.floor(rand() * palette.length)];
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.045;
    pointsRef.current.rotation.x += delta * 0.015;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function FloatingObjects() {
  const rigRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const wireframeRef = useRef(null);
  const { pointer } = useThree();

  const satellites = useMemo(
    () => [
      { id: 'sat-cyan', pos: [2.35, 1.05, 0.45], scale: 0.22, color: '#22d3ee', speed: 2.1 },
      { id: 'sat-violet', pos: [-2.25, -0.8, 0.7], scale: 0.18, color: '#a78bfa', speed: 1.7 },
      { id: 'sat-blue', pos: [1.55, -1.75, -0.5], scale: 0.15, color: '#60a5fa', speed: 2.4 },
      { id: 'sat-sky', pos: [-1.45, 1.65, -0.6], scale: 0.14, color: '#67e8f9', speed: 1.9 },
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (rigRef.current) {
      const targetX = pointer.y * 0.28;
      const targetY = pointer.x * 0.42;
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetX,
        dt * 3.5
      );
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetY + Math.sin(state.clock.elapsedTime * 0.25) * 0.18,
        dt * 3.5
      );
    }

    if (wireframeRef.current) {
      wireframeRef.current.rotation.y += dt * 0.18;
      wireframeRef.current.rotation.z += dt * 0.09;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.16;
      outerRingRef.current.rotation.x = 1.1 + Math.sin(state.clock.elapsedTime * 0.35) * 0.12;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= dt * 0.2;
      innerRingRef.current.rotation.x = 1.05 + Math.cos(state.clock.elapsedTime * 0.3) * 0.12;
      innerRingRef.current.rotation.y = -0.45 + Math.sin(state.clock.elapsedTime * 0.22) * 0.14;
    }
  });

  return (
    <group ref={rigRef}>
      {/* Central morphing digital core */}
      <Float speed={1.9} rotationIntensity={0.45} floatIntensity={0.75}>
        <mesh scale={1.12}>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color="#6d28d9"
            emissive="#2563eb"
            emissiveIntensity={0.48}
            roughness={0.18}
            metalness={0.72}
            distort={0.34}
            speed={2.1}
          />
        </mesh>

        {/* Outer crisp cyan wireframe shell */}
        <mesh ref={wireframeRef} scale={1.58}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial
            color="#22d3ee"
            wireframe
            transparent
            opacity={0.32}
          />
        </mesh>
      </Float>

      {/* Primary violet orbital ring */}
      <mesh ref={outerRingRef} rotation={[1.1, 0.3, 0]}>
        <torusGeometry args={[2.35, 0.022, 16, 128]} />
        <meshStandardMaterial
          color="#a78bfa"
          emissive="#8b5cf6"
          emissiveIntensity={1.1}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Secondary cyan orbital ring */}
      <mesh ref={innerRingRef} rotation={[1.05, -0.45, 0.25]}>
        <torusGeometry args={[1.92, 0.018, 16, 110]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.95}
          roughness={0.2}
          metalness={0.85}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Floating geometric satellite nodes */}
      {satellites.map((node) => (
        <Float
          key={node.id}
          speed={node.speed}
          rotationIntensity={1.4}
          floatIntensity={0.9}
        >
          <mesh position={node.pos} scale={node.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.85}
              roughness={0.25}
              metalness={0.75}
            />
          </mesh>
        </Float>
      ))}

      <ParticleField count={900} />
    </group>
  );
}
