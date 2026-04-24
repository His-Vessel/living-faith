import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { MeshDistortMaterial, Float, Environment } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";
import logoUrl from "@/assets/logo.png";

function ChurchCross() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.3) * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <group ref={groupRef} position={[0, 0.5, 0]}>
        {/* Vertical beam */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.15, 2.2, 0.15]} />
          <meshStandardMaterial
            color="#8B0000"
            roughness={0.15}
            metalness={0.95}
            emissive="#3a0000"
            emissiveIntensity={0.3}
          />
        </mesh>
        {/* Horizontal beam */}
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[1.4, 0.15, 0.15]} />
          <meshStandardMaterial
            color="#8B0000"
            roughness={0.15}
            metalness={0.95}
            emissive="#3a0000"
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>
    </Float>
  );
}

function GlowingSphere({ position, scale }: { position: [number, number, number]; scale: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.08;
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.12;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <icosahedronGeometry args={[1, 64]} />
      <MeshDistortMaterial
        color="#8B0000"
        roughness={0.08}
        metalness={1}
        distort={0.35}
        speed={1.2}
        emissive="#500000"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

function ParticleRing() {
  const pointsRef = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const count = 300;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 3.5 + Math.random() * 0.8;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 1.5;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return positions;
  }, []);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#F5F5DC"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function FloatingOrbs() {
  return (
    <>
      <GlowingSphere position={[-3, 1.5, -2]} scale={0.5} />
      <GlowingSphere position={[3.5, -1, -3]} scale={0.7} />
      <GlowingSphere position={[0, -2.5, -1]} scale={0.35} />
    </>
  );
}

export default function FluidBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 7], fov: 50 }} dpr={[1, 2]}>
        <fog attach="fog" args={["#0A0A0A", 5, 18]} />
        <ambientLight intensity={0.2} color="#F5F5DC" />
        <directionalLight position={[5, 8, 5]} intensity={1.2} color="#F5F5DC" />
        <directionalLight position={[-3, -2, 4]} intensity={0.4} color="#8B0000" />
        <pointLight position={[0, 3, 3]} intensity={0.8} color="#8B0000" distance={10} decay={2} />
        <pointLight position={[0, -3, 2]} intensity={0.3} color="#F5F5DC" distance={8} decay={2} />

        <ChurchCross />
        <ParticleRing />
        <FloatingOrbs />
      </Canvas>
    </div>
  );
}
