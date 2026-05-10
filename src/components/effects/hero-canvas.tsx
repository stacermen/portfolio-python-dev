"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Icosahedron, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";

function Starfield() {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(2400 * 3);
    for (let i = 0; i < arr.length; i += 3) {
      const r = 6 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i] = r * Math.sin(phi) * Math.cos(theta);
      arr[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.04;
    ref.current.rotation.x += delta * 0.012;
  });

  return (
    <Points ref={ref} positions={positions} frustumCulled>
      <PointMaterial
        transparent
        size={0.018}
        sizeAttenuation
        depthWrite={false}
        color="#cbd5ff"
        opacity={0.85}
      />
    </Points>
  );
}

function Knot({
  color,
  position,
  scale = 1,
  speed = 0.4,
}: {
  color: string;
  position: [number, number, number];
  scale?: number;
  speed?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * speed;
    ref.current.rotation.y += delta * speed * 0.7;
  });
  return (
    <Float
      speed={1.2}
      rotationIntensity={0.4}
      floatIntensity={0.8}
      position={position}
    >
      <mesh ref={ref} scale={scale}>
        <torusKnotGeometry args={[0.7, 0.22, 220, 32]} />
        <meshStandardMaterial
          color={color}
          metalness={0.85}
          roughness={0.18}
          envMapIntensity={1.4}
          emissive={color}
          emissiveIntensity={0.18}
        />
      </mesh>
    </Float>
  );
}

function GlowingIcosa({
  color,
  position,
  scale = 1,
}: {
  color: string;
  position: [number, number, number];
  scale?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.x = t * 0.18;
    ref.current.rotation.y = t * 0.12;
  });
  return (
    <Float speed={1.8} rotationIntensity={0.6} floatIntensity={1.2} position={position}>
      <Icosahedron ref={ref} args={[0.9, 1]} scale={scale}>
        <meshPhysicalMaterial
          color={color}
          roughness={0.05}
          metalness={0.2}
          transmission={0.85}
          thickness={1.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
          ior={1.45}
          attenuationDistance={1.4}
          envMapIntensity={1.3}
          emissive={color}
          emissiveIntensity={0.06}
        />
      </Icosahedron>
    </Float>
  );
}

function Scene({ pointer }: { pointer: { x: number; y: number } }) {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!group.current) return;
    const targetX = pointer.y * 0.18;
    const targetY = pointer.x * 0.28;
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.04;
    group.current.rotation.y += (targetY - group.current.rotation.y) * 0.04;
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} color="#b39bff" />
      <directionalLight position={[-4, -2, -3]} intensity={0.8} color="#5cf3ff" />

      <Knot color="#a78bfa" position={[-1.6, 0.4, 0]} scale={0.95} speed={0.35} />
      <Knot color="#22d3ee" position={[1.8, -0.5, -0.4]} scale={0.7} speed={-0.45} />
      <GlowingIcosa color="#f472d0" position={[0.2, 1.4, -1]} scale={0.55} />

      <Starfield />
    </group>
  );
}

export function HeroCanvas() {
  const reduced = usePrefersReducedMotion();
  const pointer = useRef({ x: 0, y: 0 });

  return (
    <div
      aria-hidden
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        pointer.current.x =
          ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        pointer.current.y =
          ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      }}
      className="absolute inset-0"
    >
      <Canvas
        camera={{ position: [0, 0, 4.6], fov: 45 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={reduced ? "demand" : "always"}
      >
        <Suspense fallback={null}>
          <Scene pointer={pointer.current} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
