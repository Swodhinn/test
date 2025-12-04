'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useState, useEffect, Suspense } from 'react';
import { Group, Vector3 } from 'three';
import { Environment, Float, MeshDistortMaterial, Stars } from '@react-three/drei';

function AbstractShape({ position, color, speed, distort, opacity = 1 }: { position: [number, number, number]; color: string, speed: number, distort: number, opacity?: number }) {
  const meshRef = useRef<any>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(time * 0.1 * speed) * 0.2;
    meshRef.current.rotation.y = Math.cos(time * 0.2 * speed) * 0.2;
  });

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={new Vector3(...position)}>
        <icosahedronGeometry args={[1, 15]} />
        <MeshDistortMaterial
          color={color}
          envMapIntensity={1}
          clearcoat={1}
          clearcoatRoughness={0}
          metalness={0.8}
          roughness={0.1}
          distort={distort}
          speed={2}
          transparent={opacity < 1}
          opacity={opacity}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
    const groupRef = useRef<Group>(null);
    
    useFrame(({ mouse, viewport }) => {
        if (groupRef.current) {
            const x = (mouse.x * viewport.width) / 4;
            const y = (mouse.y * viewport.height) / 4;
            // Reduce movement range to prevent covering text too much
            groupRef.current.rotation.set(-y * 0.02, x * 0.02, 0);
            groupRef.current.position.set(x * 0.05, y * 0.05, 0);
        }
    });

    return (
        <group ref={groupRef}>
             {/* Right Side - Platinum */}
             <AbstractShape position={[4.5, 1, 0]} color="#e5e5e5" speed={1.5} distort={0.4} /> 
             
             {/* Left Side - Dark Chrome */}
             <AbstractShape position={[-4.5, -1, 0]} color="#2a2a2a" speed={2} distort={0.3} /> 
             
             {/* Far Top - Subtle Glass/White */}
             <AbstractShape position={[0, 3.5, -2]} color="#ffffff" speed={1} distort={0.5} opacity={0.8} />
        </group>
    )
}

export const Background3D = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="absolute inset-0 bg-[#fafafa]" style={{ zIndex: 0 }} />;
  }

  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      <Suspense fallback={<div className="absolute inset-0 bg-[#fafafa]" />}>
        <Canvas 
          camera={{ position: [0, 0, 6], fov: 45 }} 
          style={{ pointerEvents: 'none' }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <Environment preset="studio" />
          <ambientLight intensity={0.8} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          
          {/* Subtle Stars for depth, very faint */}
          <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />

          <Scene />
        </Canvas>
      </Suspense>
    </div>
  );
};
