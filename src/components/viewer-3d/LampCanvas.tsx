"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { LightTone } from "@/types/catalog";
import { GlbLampModel } from "./GlbLampModel";

export interface LampCanvasProps {
  isOn: boolean;
  filamentColor: string;
  lightTone: LightTone;
}

function StudioAtmosphere({ isOn }: { isOn: boolean }) {
  const bgColorRef = useRef<THREE.Color>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);

  const dayBg = useMemo(() => new THREE.Color("#F3EFE8"), []);
  const nightBg = useMemo(() => new THREE.Color("#131418"), []);

  useFrame((_, delta) => {
    const speed = Math.min(1, delta * 5.5);

    if (bgColorRef.current) {
      bgColorRef.current.lerp(isOn ? nightBg : dayBg, speed);
    }

    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        isOn ? 0.22 : 0.85,
        speed
      );
    }

    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        keyLightRef.current.intensity,
        isOn ? 0.28 : 1.55,
        speed
      );
    }

    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.lerp(
        rimLightRef.current.intensity,
        isOn ? 0.32 : 0.75,
        speed
      );
    }
  });

  return (
    <>
      <color ref={bgColorRef} attach="background" args={["#F3EFE8"]} />
      <ambientLight ref={ambientRef} intensity={0.85} color="#FFF8F0" />
      <directionalLight
        ref={keyLightRef}
        position={[3.5, 5.2, 4]}
        intensity={1.55}
        color="#FFFBF5"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight
        ref={rimLightRef}
        position={[-4, 3, -3.5]}
        intensity={0.75}
        color="#DDE6F2"
      />
    </>
  );
}

export default function LampCanvas({
  isOn,
  filamentColor,
  lightTone,
}: LampCanvasProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      shadows
      camera={{ position: [0, 1.85, 4.6], fov: 36 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full touch-none"
    >
      <StudioAtmosphere isOn={isOn} />

      <Suspense fallback={null}>
        <GlbLampModel
          isOn={isOn}
          filamentColor={filamentColor}
          lightTone={lightTone}
        />
      </Suspense>

      {/* Base de apoyo sutil en y = 0 para reflejar la luz cálida cuando está encendido */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.005, 0]}
        receiveShadow
      >
        <circleGeometry args={[3.4, 64]} />
        <meshStandardMaterial
          color={isOn ? "#1B1C22" : "#EAE4DA"}
          roughness={0.88}
          metalness={0.02}
        />
      </mesh>

      <ContactShadows
        position={[0, 0.001, 0]}
        opacity={isOn ? 0.65 : 0.35}
        scale={5.5}
        blur={2.2}
        far={2.8}
      />

      <OrbitControls
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        minDistance={2.8}
        maxDistance={6.5}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.04}
        target={[0, 1.05, 0]}
      />
    </Canvas>
  );
}
