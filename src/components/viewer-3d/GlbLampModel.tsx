"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { LightTone } from "@/types/catalog";
import { withBasePath } from "@/lib/assetPath";

export interface GlbLampModelProps {
  modelPath: string;
  isOn: boolean;
  filamentColor: string;
  lightTone: LightTone;
  scale?: number;
}

const LIGHT_COLORS: Record<LightTone, string> = {
  warm: "#FFBE78",
  neutral: "#FFF1DC",
};

/**
 * Componente preparado para reemplazar ProceduralLamp cuando exista el archivo .glb real.
 * Clona la escena GLTF, aplica el color del filamento y sincroniza la emisión de luz.
 */
export function GlbLampModel({
  modelPath,
  isOn,
  filamentColor,
  lightTone,
  scale = 1,
}: GlbLampModelProps) {
  const { scene } = useGLTF(withBasePath(modelPath));
  const pointLightRef = useRef<THREE.PointLight>(null);

  const clonedScene = useMemo(() => scene.clone(true), [scene]);
  const lightColor = LIGHT_COLORS[lightTone];

  const emissiveColor = useMemo(() => {
    const base = new THREE.Color(filamentColor);
    const bulb = new THREE.Color(lightColor);
    return base.clone().lerp(bulb, 0.65);
  }, [filamentColor, lightColor]);

  // Preparamos materiales clonados y aplicamos color de filamento
  useEffect(() => {
    const clonedMaterials: THREE.Material[] = [];

    clonedScene.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material) {
        const material = (
          Array.isArray(child.material)
            ? child.material[0]
            : child.material
        ).clone();

        if (material instanceof THREE.MeshStandardMaterial) {
          material.color.set(filamentColor);
          const isShade =
            child.name.toLowerCase().includes("shade") ||
            child.name.toLowerCase().includes("pantalla");
          if (isShade) {
            material.emissive.copy(emissiveColor);
            material.side = THREE.DoubleSide;
          }
        }

        child.material = material;
        child.castShadow = true;
        child.receiveShadow = true;
        clonedMaterials.push(material);
      }
    });

    return () => {
      clonedMaterials.forEach((mat) => mat.dispose());
    };
  }, [clonedScene, filamentColor, emissiveColor]);

  useFrame((_, delta) => {
    const speed = Math.min(1, delta * 7);
    const targetIntensity = isOn ? (lightTone === "warm" ? 4.4 : 4.8) : 0;
    const targetEmissive = isOn ? 1.1 : 0;

    if (pointLightRef.current) {
      pointLightRef.current.intensity = THREE.MathUtils.lerp(
        pointLightRef.current.intensity,
        targetIntensity,
        speed
      );
    }

    clonedScene.traverse((child) => {
      if (
        child instanceof THREE.Mesh &&
        child.material instanceof THREE.MeshStandardMaterial
      ) {
        const isShade =
          child.name.toLowerCase().includes("shade") ||
          child.name.toLowerCase().includes("pantalla");
        if (isShade) {
          child.material.emissiveIntensity = THREE.MathUtils.lerp(
            child.material.emissiveIntensity,
            targetEmissive,
            speed
          );
        }
      }
    });
  });

  return (
    <group scale={scale}>
      <primitive object={clonedScene} />
      <pointLight
        ref={pointLightRef}
        position={[0, 0.35, 0]}
        color={lightColor}
        intensity={0}
        distance={7.5}
        decay={2}
      />
    </group>
  );
}

export function preloadLampModel(modelPath: string) {
  useGLTF.preload(withBasePath(modelPath));
}
