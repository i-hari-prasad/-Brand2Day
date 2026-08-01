"use client";

import { useEffect, useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sphere, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// A digital wireframe globe
function DigitalGlobe({ globeRef }: { globeRef: React.RefObject<THREE.Group | null> }) {
  const randomRotations = useMemo(() => {
    return Array.from({ length: 5 }).map(() => [
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      0,
    ] as [number, number, number]);
  }, []);

  return (
    <group ref={globeRef} position={[0, 0, -5]}>
      {/* Outer Glow */}
      <Sphere args={[2.2, 32, 32]}>
        <meshBasicMaterial color="#3B82F6" transparent opacity={0.1} side={THREE.BackSide} />
      </Sphere>
      {/* Wireframe Globe */}
      <Sphere args={[2, 32, 32]}>
        <meshBasicMaterial color="#3B82F6" wireframe transparent opacity={0.3} />
      </Sphere>
      {/* Inner Core */}
      <Sphere args={[1.9, 32, 32]}>
        <meshBasicMaterial color="#0A2FFF" transparent opacity={0.2} />
      </Sphere>
      
      {/* Some random data lines around the globe */}
      {randomRotations.map((rotation, i) => (
        <mesh key={i} rotation={rotation as [number, number, number]}>
          <ringGeometry args={[2.3, 2.32, 64]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.2} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

// A floor made of grid/hexagons
function HexFloor({ floorRef }: { floorRef: React.RefObject<THREE.Group | null> }) {
  return (
    <group ref={floorRef} position={[0, -3, -5]} rotation={[-Math.PI / 2, 0, 0]}>
      <gridHelper args={[40, 40, "#3B82F6", "#0A2FFF"]} position={[0, 0, 0]} />
      <mesh position={[0, -0.1, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.8} />
      </mesh>
    </group>
  );
}

// Waterfall particles
function DataWaterfall({ particlesRef }: { particlesRef: React.RefObject<THREE.Points | null> }) {
  const count = 2000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 4; // x
      pos[i * 3 + 1] = Math.random() * 20; // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4 - 5; // z
    }
    return pos;
  }, [count]);

  return (
    <Points ref={particlesRef} positions={positions} stride={3} frustumCulled={false} visible={false}>
      <PointMaterial transparent color="#3B82F6" size={0.05} sizeAttenuation={true} depthWrite={false} blending={THREE.AdditiveBlending} />
    </Points>
  );
}

// Dark metallic floor for second scene
function MetallicFloor({ secondFloorRef }: { secondFloorRef: React.RefObject<THREE.Mesh | null> }) {
  return (
    <mesh ref={secondFloorRef} position={[0, -25, -5]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[50, 50]} />
      <meshStandardMaterial color="#050505" metalness={0.9} roughness={0.1} />
    </mesh>
  );
}

function MainScene() {
  const { camera } = useThree();
  const globeRef = useRef<THREE.Group>(null);
  const floorRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const secondFloorRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Timeline connected to scroll
    // Assuming the scroll distance is roughly 2 windows heights (Hero + Process)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "2000px top", // Adjust based on how far down Process section is
        scrub: 1,
      },
    });

    // Animate Globe: Scale down and move up slightly as we scroll down
    if (globeRef.current) {
      tl.to(globeRef.current.scale, { x: 0.1, y: 0.1, z: 0.1, duration: 2 }, 0);
      tl.to(globeRef.current.position, { y: 2, duration: 2 }, 0);
      tl.to(globeRef.current, { visible: false, duration: 0.1 }, 2); // Hide globe after shrinking
    }

    // Animate Camera: Pan vertically downwards through the floor
    tl.to(camera.position, { y: -22, duration: 6 }, 0);

    // Floor dissolve
    if (floorRef.current) {
      tl.to(floorRef.current.position, { y: 5, duration: 2 }, 0);
      tl.to(floorRef.current.scale, { x: 1.5, y: 1.5, z: 1.5, duration: 2 }, 0);
    }

    // Show particles halfway down
    if (particlesRef.current) {
      tl.to(particlesRef.current, { visible: true, duration: 0.1 }, 1);
    }

    return () => {
      tl.kill();
    };
  }, [camera]);

  useFrame((state, delta) => {
    // Continuous rotation for Globe
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.2;
      globeRef.current.rotation.x += delta * 0.05;
    }

    // Animate Waterfall particles moving down continuously
    if (particlesRef.current && particlesRef.current.visible) {
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < positions.length / 3; i++) {
        positions[i * 3 + 1] -= delta * 15; // move down on y axis
        
        // Reset particle to top if it falls below the second floor
        if (positions[i * 3 + 1] < -25) {
          positions[i * 3 + 1] = camera.position.y + 10;
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={1} color="#3B82F6" />
      <pointLight position={[0, -23, -5]} intensity={2} color="#0A2FFF" distance={20} />
      
      <DigitalGlobe globeRef={globeRef} />
      <HexFloor floorRef={floorRef} />
      <DataWaterfall particlesRef={particlesRef} />
      <MetallicFloor secondFloorRef={secondFloorRef} />
      
      {/* Fog for the misty sci-fi effect at the bottom */}
      <fog attach="fog" args={["#000000", 5, 30]} />
    </group>
  );
}

export function Scene3D() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] bg-black">
      <Canvas
        camera={{ position: [0, 0, 0], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <MainScene />
      </Canvas>
    </div>
  );
}
