'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useState } from 'react';
import * as THREE from 'three';

function MorphingShape() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshPhongMaterial>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Track mouse movement
  if (typeof window !== 'undefined') {
    window.addEventListener('mousemove', (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    });
  }

  useFrame(({ clock }) => {
    if (!meshRef.current) return;

    const time = clock.getElapsedTime();

    // Morphing animation
    meshRef.current.scale.x = 1 + Math.sin(time * 0.5) * 0.3;
    meshRef.current.scale.y = 1 + Math.cos(time * 0.4) * 0.3;
    meshRef.current.scale.z = 1 + Math.sin(time * 0.6) * 0.3;

    // Rotation
    meshRef.current.rotation.x += 0.0005;
    meshRef.current.rotation.y += 0.0008;

    // Mouse-based positioning
    meshRef.current.position.x = mousePos.x * 0.5;
    meshRef.current.position.y = mousePos.y * 0.5;

    // Color shifting
    if (materialRef.current) {
      const hue = (time * 0.1) % 1;
      materialRef.current.color.setHSL(hue, 0.8, 0.5);
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <icosahedronGeometry args={[1.5, 4]} />
      <meshPhongMaterial
        ref={materialRef}
        emissive={0xec4899}
        emissiveIntensity={0.5}
        wireframe={false}
      />
    </mesh>
  );
}

function MorphingShape2() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshPhongMaterial>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;

    const time = clock.getElapsedTime();

    // Different morphing pattern
    meshRef.current.scale.x = 1 + Math.cos(time * 0.4) * 0.25;
    meshRef.current.scale.y = 1 + Math.sin(time * 0.5) * 0.25;
    meshRef.current.scale.z = 1 + Math.cos(time * 0.35) * 0.25;

    // Rotation
    meshRef.current.rotation.x -= 0.0008;
    meshRef.current.rotation.y -= 0.0005;
    meshRef.current.rotation.z += 0.0003;

    // Color shifting with phase difference
    if (materialRef.current) {
      const hue = ((time * 0.15 + 0.5) % 1);
      materialRef.current.color.setHSL(hue, 0.9, 0.55);
    }
  });

  return (
    <mesh ref={meshRef} position={[-3, 2, -5]}>
      <octahedronGeometry args={[1.2, 3]} />
      <meshPhongMaterial
        ref={materialRef}
        emissive={0x06b6d4}
        emissiveIntensity={0.4}
        wireframe={false}
      />
    </mesh>
  );
}

function MorphingShape3() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshPhongMaterial>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;

    const time = clock.getElapsedTime();

    // Third morphing pattern
    meshRef.current.scale.x = 1 + Math.sin(time * 0.35 + 1) * 0.2;
    meshRef.current.scale.y = 1 + Math.cos(time * 0.45 + 1) * 0.2;
    meshRef.current.scale.z = 1 + Math.sin(time * 0.55 + 1) * 0.2;

    // Rotation
    meshRef.current.rotation.x += 0.0003;
    meshRef.current.rotation.y += 0.0006;
    meshRef.current.rotation.z -= 0.0004;

    // Color shifting
    if (materialRef.current) {
      const hue = ((time * 0.12 + 0.3) % 1);
      materialRef.current.color.setHSL(hue, 0.85, 0.5);
    }
  });

  return (
    <mesh ref={meshRef} position={[3, -1, -6]}>
      <tetrahedronGeometry args={[1.3, 3]} />
      <meshPhongMaterial
        ref={materialRef}
        emissive={0xfbbf24}
        emissiveIntensity={0.3}
        wireframe={false}
      />
    </mesh>
  );
}

export function MorphingBackground() {
  return (
    <div className="w-full h-screen absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 4], fov: 75 }}>
        <color attach="background" args={['#0f0f0f']} />
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1} color={0xec4899} />
        <pointLight position={[-10, -10, 5]} intensity={0.8} color={0x06b6d4} />
        <pointLight position={[0, 10, -10]} intensity={0.6} color={0xfbbf24} />
        
        <MorphingShape />
        <MorphingShape2 />
        <MorphingShape3 />
      </Canvas>
    </div>
  );
}
