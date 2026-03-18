import React, { Suspense, useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  useGLTF,
  useAnimations,
  Environment,
  ContactShadows,
  OrbitControls,
  Html,
} from "@react-three/drei";
import * as THREE from "three";

// ── Nurse Model ───────────────────────────────────────────────────────────────
function NurseModel({ mousePosition }) {
  const groupRef = useRef();
  const { scene, animations } = useGLTF(
    "https://threejs.org/examples/models/gltf/Michelle.glb"
  );
  const { actions, names } = useAnimations(animations, groupRef);
  const { size } = useThree();

  // Play the first animation clip (idle / walk)
  useEffect(() => {
    if (names.length > 0) {
      const clip = actions[names[0]];
      if (clip) {
        clip.reset().fadeIn(0.5).play();
      }
    }
    // Ensure the model casts shadows
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [actions, names, scene]);

  // Smooth cursor-tracking rotation
  const targetRotY = useRef(0);
  const targetRotX = useRef(0);

  useFrame(() => {
    if (!groupRef.current) return;

    // Map mouse position (0-1 normalized) to rotation
    const nx = (mousePosition.current.x / window.innerWidth) * 2 - 1;
    const ny = (mousePosition.current.y / window.innerHeight) * 2 - 1;

    targetRotY.current = nx * 0.4; // ±0.4 rad
    targetRotX.current = ny * 0.15; // ±0.15 rad

    // Lerp toward target
    groupRef.current.rotation.y +=
      (targetRotY.current - groupRef.current.rotation.y) * 0.06;
    groupRef.current.rotation.x +=
      (targetRotX.current - groupRef.current.rotation.x) * 0.04;
  });

  return (
    <group ref={groupRef} position={[0, -1.6, 0]} scale={1.5}>
      <primitive object={scene} />
    </group>
  );
}

// ── Loading spinner shown inside the canvas ────────────────────────────────────
function LoadingFallback() {
  return (
    <Html center>
      <div className="nurse-loading-spinner">
        <div className="spinner-ring" />
        <p className="spinner-label">Loading...</p>
      </div>
    </Html>
  );
}

// ── Scene lights ──────────────────────────────────────────────────────────────
function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.6} color="#f0fdfa" />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.4}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        color="#ffffff"
      />
      {/* Teal fill light from front-left */}
      <pointLight position={[-3, 2, 4]} intensity={0.8} color="#0d9488" />
      {/* Warm rim light from right */}
      <pointLight position={[4, 3, -2]} intensity={0.5} color="#fef3c7" />
    </>
  );
}

// ── Main exported component ───────────────────────────────────────────────────
export default function Nurse3D({ mousePosition }) {
  return (
    <div className="nurse-canvas-wrapper">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.5, 3.8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <SceneLights />

        <Suspense fallback={<LoadingFallback />}>
          <NurseModel mousePosition={mousePosition} />
          <Environment preset="city" />
          <ContactShadows
            position={[0, -1.6, 0]}
            opacity={0.4}
            scale={3}
            blur={2.5}
            far={4}
            color="#0d9488"
          />
        </Suspense>

        {/* Allow subtle scroll-based orbit — disabled user interaction */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={false}
        />
      </Canvas>

      {/* Glow ring beneath canvas */}
      <div className="nurse-glow-ring" />
    </div>
  );
}

// Pre-load the model so it starts fetching immediately
useGLTF.preload("https://threejs.org/examples/models/gltf/Michelle.glb");
