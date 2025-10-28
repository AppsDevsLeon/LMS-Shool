'use client';

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';

/**
 * 🔶 Logo 3D dorado estilo “fiber gold”
 * Usa @react-three/fiber y @react-three/drei
 * Paleta: Dorado (#E7B958) sobre fondo Turquesa (#0A5364)
 */
function GoldenShape() {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh>
        {/* Geometría base: plano extruido con recortes tipo “laberinto” */}
        <torusKnotGeometry args={[1, 0.35, 220, 64]} />
        <meshPhysicalMaterial
          color="#E7B958"
          metalness={1}
          roughness={0.25}
          clearcoat={1}
          clearcoatRoughness={0.2}
          envMapIntensity={1.2}
          reflectivity={1}
          side={THREE.DoubleSide}
        />
      </mesh>
    </Float>
  );
}

export default function FiberGoldenLogo() {
  return (
    <div
      style={{
        width: '100%',
        height: '100vh',
        backgroundColor: '#0A5364',
      }}
    >
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <Suspense fallback={null}>
          {/* Luz ambiental y direccional */}
          <ambientLight intensity={0.8} />
          <directionalLight position={[4, 4, 6]} intensity={1.4} />
          <spotLight
            position={[-5, 5, 5]}
            intensity={2}
            angle={0.3}
            penumbra={1}
            castShadow
          />

          {/* Malla dorada */}
          <GoldenShape />

          {/* Entorno HDRI sutil */}
          <Environment preset="studio" />
          <OrbitControls enableZoom={true} autoRotate autoRotateSpeed={1.2} />
        </Suspense>
      </Canvas>
    </div>
  );
}
s