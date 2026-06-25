import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useIsMobile } from '@/hooks/use-mobile';

function CherryFruit({ position, scale = 1, delay = 0 }: { position: [number, number, number], scale?: number, delay?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime + delay;
    if (meshRef.current) {
      // Subtle pulsing effect
      const pulse = 1 + Math.sin(time * 1.5) * 0.02;
      meshRef.current.scale.setScalar(scale * pulse);
    }
    if (materialRef.current) {
      // Fluid distortion animation
      materialRef.current.distort = 0.12 + Math.sin(time * 1.2) * 0.06;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <sphereGeometry args={[0.55, 64, 64]} />
      <MeshDistortMaterial
        ref={materialRef}
        color="#c41e3a"
        speed={3}
        distort={0.15}
        radius={1}
        roughness={0.12}
        metalness={0.4}
        envMapIntensity={1.5}
      />
    </mesh>
  );
}

function CherryHighlight({ position, size = 0.12, delay = 0 }: { position: [number, number, number], size?: number, delay?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Twinkling effect on highlights
      const time = state.clock.elapsedTime + delay;
      meshRef.current.scale.setScalar(size * (1 + Math.sin(time * 2) * 0.2));
      (meshRef.current.material as THREE.MeshBasicMaterial).opacity = 0.5 + Math.sin(time * 2.5) * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.7} />
    </mesh>
  );
}

function CherryStem() {
  const stemRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (stemRef.current) {
      // Gentle swaying motion
      stemRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.8) * 0.05;
      stemRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6) * 0.03;
    }
  });

  // Create curved stem path
  const stemCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.35, 0.5, 0),
      new THREE.Vector3(-0.2, 0.9, 0.05),
      new THREE.Vector3(0, 1.3, 0),
      new THREE.Vector3(0.15, 1.6, -0.05),
      new THREE.Vector3(0.1, 1.85, 0),
    ]);
  }, []);

  const stemCurve2 = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.4, 0.45, -0.15),
      new THREE.Vector3(0.3, 0.85, -0.1),
      new THREE.Vector3(0.15, 1.2, -0.05),
      new THREE.Vector3(0.12, 1.5, 0),
      new THREE.Vector3(0.1, 1.85, 0),
    ]);
  }, []);

  return (
    <group ref={stemRef}>
      {/* Stem 1 */}
      <mesh>
        <tubeGeometry args={[stemCurve, 32, 0.028, 8, false]} />
        <meshStandardMaterial 
          color="#2d5a1d" 
          roughness={0.5} 
          metalness={0.15}
        />
      </mesh>
      
      {/* Stem 2 */}
      <mesh>
        <tubeGeometry args={[stemCurve2, 32, 0.028, 8, false]} />
        <meshStandardMaterial 
          color="#2d5a1d" 
          roughness={0.5} 
          metalness={0.15}
        />
      </mesh>

      {/* Small leaf at junction */}
      <mesh position={[0.1, 1.85, 0]} rotation={[0.2, 0.5, 0.3]}>
        <planeGeometry args={[0.4, 0.2]} />
        <meshStandardMaterial 
          color="#4a9a3d" 
          roughness={0.4}
          metalness={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function CherryPair() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Smooth continuous rotation with wobble
      const time = state.clock.elapsedTime;
      groupRef.current.rotation.y = time * 0.2 + Math.sin(time * 0.5) * 0.1;
      groupRef.current.rotation.x = Math.sin(time * 0.3) * 0.08;
      groupRef.current.rotation.z = Math.sin(time * 0.4) * 0.05;
    }
  });

  return (
    <Float 
      speed={2} 
      rotationIntensity={0.1} 
      floatIntensity={0.4}
      floatingRange={[-0.15, 0.15]}
    >
      <group ref={groupRef} position={[0, -0.4, 0]} scale={1.1}>
        {/* Cherry fruits */}
        <CherryFruit position={[-0.35, 0, 0]} scale={1} delay={0} />
        <CherryFruit position={[0.4, -0.05, -0.15]} scale={0.95} delay={0.8} />
        
        {/* Glossy highlights on cherries */}
        <CherryHighlight position={[-0.55, 0.25, 0.38]} size={0.1} delay={0} />
        <CherryHighlight position={[-0.48, 0.12, 0.42]} size={0.05} delay={0.3} />
        <CherryHighlight position={[0.2, 0.22, 0.28]} size={0.08} delay={0.5} />
        <CherryHighlight position={[0.3, 0.08, 0.35]} size={0.04} delay={0.7} />
        
        {/* Stems */}
        <CherryStem />
      </group>
    </Float>
  );
}

function Scene() {
  return (
    <>
      {/* Soft ambient light */}
      <ambientLight intensity={0.5} />
      
      {/* Main key light */}
      <directionalLight 
        position={[3, 4, 5]} 
        intensity={1.8} 
        color="#ffffff" 
      />
      
      {/* Fill light */}
      <directionalLight 
        position={[-3, 2, 3]} 
        intensity={0.5} 
        color="#fff5f5" 
      />
      
      {/* Red accent lights for cherry glow */}
      <pointLight position={[1.5, 1, 2.5]} intensity={0.4} color="#ff4d6d" />
      <pointLight position={[-1.5, -0.5, 2]} intensity={0.3} color="#ff6b8a" />
      <pointLight position={[0, 2, 1]} intensity={0.2} color="#ffb3c1" />
      
      {/* Rim light */}
      <directionalLight 
        position={[0, 2, -3]} 
        intensity={0.6} 
        color="#ffb3c1" 
      />

      <CherryPair />
      
      <Environment preset="studio" />
    </>
  );
}

export function Cherry3D() {
  const isMobile = useIsMobile();

  return (
    <div 
      className="w-full relative mx-auto"
      style={{ 
        height: isMobile ? '280px' : '400px',
        maxWidth: isMobile ? '320px' : '500px'
      }}
    >
      {/* Background glow effect */}
      <div 
        className="absolute inset-0 pointer-events-none rounded-full"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(196, 30, 58, 0.1) 0%, transparent 60%)',
          filter: 'blur(20px)'
        }}
      />
      
      <Canvas
        camera={{ 
          position: [0, 0.5, isMobile ? 5.5 : 5], 
          fov: isMobile ? 38 : 32 
        }}
        style={{ background: 'transparent' }}
        gl={{ 
          alpha: true, 
          antialias: true,
          powerPreference: 'high-performance'
        }}
        dpr={[1, isMobile ? 1.5 : 2]}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
