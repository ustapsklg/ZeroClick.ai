import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, MeshDistortMaterial } from '@react-three/drei';
import './Hero3D.css';

// İç Geometrik Nöral Kafes (Ters yönde döner)
function InnerLattice() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x -= delta * 0.2;
      meshRef.current.rotation.y -= delta * 0.35;
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.25, 1]} />
      <meshStandardMaterial
        wireframe
        color="#38bdf8"
        emissive="#0284c7"
        emissiveIntensity={0.6}
        transparent
        opacity={0.35}
      />
    </mesh>
  );
}

// Ana Kuantum Çekirdeği (Sürekli dönen sıvı metal/kristal küre)
function CentralSphere() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.25;
      meshRef.current.rotation.x += delta * 0.15;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.5, 64, 64]} />
      <MeshDistortMaterial
        color="#1e3a8a"
        emissive="#0f172a"
        emissiveIntensity={0.5}
        roughness={0.2}
        metalness={0.9}
        distort={0.4}
        speed={1.6}
        transparent
        opacity={0.75}
      />
    </mesh>
  );
}

// Jiroskopik Yörünge Halkaları (Büyük ve farklı eksenlerde döner)
function OrbitalRings() {
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();

  useFrame((state, delta) => {
    if (ring1.current) {
      ring1.current.rotation.x += delta * 0.3;
      ring1.current.rotation.y += delta * 0.2;
    }
    if (ring2.current) {
      ring2.current.rotation.y -= delta * 0.35;
      ring2.current.rotation.z += delta * 0.25;
    }
    if (ring3.current) {
      ring3.current.rotation.z += delta * 0.28;
      ring3.current.rotation.x -= delta * 0.22;
    }
  });

  return (
    <group>
      {/* 1. Halka */}
      <mesh ref={ring1}>
        <torusGeometry args={[2.4, 0.015, 16, 120]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={1.5}
          roughness={0.1}
          metalness={0.9}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* 2. Halka */}
      <mesh ref={ring2} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.9, 0.012, 16, 120]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#7e22ce"
          emissiveIntensity={1.5}
          roughness={0.1}
          metalness={0.9}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* 3. Halka */}
      <mesh ref={ring3} rotation={[0, Math.PI / 4, Math.PI / 5]}>
        <torusGeometry args={[3.4, 0.01, 16, 120]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#0891b2"
          emissiveIntensity={1.4}
          roughness={0.1}
          metalness={0.9}
          transparent
          opacity={0.65}
        />
      </mesh>
    </group>
  );
}

// Tüm Grubu Sürekli Döndüren Ana Katman
function AmbientScene() {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
      groupRef.current.rotation.z += delta * 0.04;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.5}>
      <group ref={groupRef}>
        <CentralSphere />
        <InnerLattice />
        <OrbitalRings />
      </group>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <div className="hero-3d-bg-canvas">
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
      >
        {/* Işıklar */}
        <ambientLight intensity={0.7} />
        <directionalLight position={[8, 10, 6]} intensity={2.0} color="#60a5fa" />
        <pointLight position={[-8, -6, -4]} intensity={1.8} color="#a855f7" />
        <pointLight position={[0, -4, 4]} intensity={1.5} color="#22d3ee" />

        {/* Arka Plan Kozmik Parçacıklar */}
        <Sparkles
          count={70}
          scale={10}
          size={3.0}
          speed={0.4}
          opacity={0.5}
          color="#38bdf8"
        />

        {/* Dönen 3D Sahne */}
        <AmbientScene />
      </Canvas>
    </div>
  );
}
