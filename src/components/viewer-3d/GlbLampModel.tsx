"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { LightTone } from "@/types/catalog";

// Constantes de ajuste rápido para orientación y encastre entre base y pantalla
const MODEL_ROTATION_X = -Math.PI / 2;
const SHADE_Y_OFFSET = 0;
const TARGET_HEIGHT = 2.2;

const basePath = process.env.NODE_ENV === "production" ? "/Estudio3DNV" : "";
const BASE_MODEL_URL = `${basePath}/models/velador-base-v1.glb`;
const SHADE_MODEL_URL = `${basePath}/models/velador-superior-v2.glb`;

const EMISSIVE_COLORS: Record<LightTone, string> = {
  warm: "#ffae52",
  neutral: "#fff4e0",
};

export interface GlbLampModelProps {
  isOn: boolean;
  filamentColor: string;
  lightTone: LightTone;
}

export function GlbLampModel({
  isOn,
  filamentColor,
  lightTone,
}: GlbLampModelProps) {
  const baseGltf = useGLTF(BASE_MODEL_URL);
  const shadeGltf = useGLTF(SHADE_MODEL_URL);

  const pointLightRef = useRef<THREE.PointLight>(null);
  const topFillLightRef = useRef<THREE.PointLight>(null);
  const baseMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const shadeMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);

  // Clonamos ambas escenas y normalizamos escala, centrado en X/Z y apoyo en y = 0 con Box3
  const { baseScene, shadeScene, normalizedScale, offset } = useMemo(() => {
    const clonedBase = baseGltf.scene.clone(true);
    const clonedShade = shadeGltf.scene.clone(true);

    const measureGroup = new THREE.Group();

    const baseHolder = new THREE.Group();
    baseHolder.rotation.x = MODEL_ROTATION_X;
    baseHolder.add(clonedBase);

    const shadeHolder = new THREE.Group();
    shadeHolder.rotation.x = MODEL_ROTATION_X;
    shadeHolder.add(clonedShade);

    measureGroup.add(baseHolder, shadeHolder);
    measureGroup.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(measureGroup);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const scale = size.y > 0.0001 ? TARGET_HEIGHT / size.y : 1;

    // Desacoplamos los clones del grupo temporal para montarlos en el grafo de R3F
    baseHolder.remove(clonedBase);
    shadeHolder.remove(clonedShade);

    return {
      baseScene: clonedBase,
      shadeScene: clonedShade,
      normalizedScale: scale,
      offset: [
        -center.x * scale,
        -box.min.y * scale,
        -center.z * scale,
      ] as [number, number, number],
    };
  }, [baseGltf.scene, shadeGltf.scene]);

  const emissiveHex = EMISSIVE_COLORS[lightTone];

  // Creamos y asignamos materiales PLA una sola vez por par de escenas (cero realocación al cambiar color)
  useEffect(() => {
    const baseMaterial = new THREE.MeshStandardMaterial({
      roughness: 0.75,
      metalness: 0.04,
    });

    const shadeMaterial = new THREE.MeshStandardMaterial({
      emissiveIntensity: 0,
      roughness: 0.56,
      metalness: 0.03,
      side: THREE.DoubleSide,
    });

    baseMaterialRef.current = baseMaterial;
    shadeMaterialRef.current = shadeMaterial;

    baseScene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material = baseMaterial;
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    shadeScene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material = shadeMaterial;
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    return () => {
      baseMaterial.dispose();
      shadeMaterial.dispose();
      baseMaterialRef.current = null;
      shadeMaterialRef.current = null;
    };
  }, [baseScene, shadeScene]);

  // Actualizamos color de filamento y tono emisivo sin recrear materiales WebGL
  useEffect(() => {
    if (baseMaterialRef.current) {
      baseMaterialRef.current.color.set(filamentColor);
    }
    if (shadeMaterialRef.current) {
      shadeMaterialRef.current.color.set(filamentColor);
      shadeMaterialRef.current.emissive.set(emissiveHex);
    }
  }, [filamentColor, emissiveHex]);

  // Transición suave de luz interna y brillo emisivo al encender/apagar
  useFrame((_, delta) => {
    const speed = Math.min(1, delta * 7);
    const targetEmissive = isOn ? 1.4 : 0;
    const targetLightIntensity = isOn ? (lightTone === "warm" ? 4.6 : 5.0) : 0;
    const targetTopFill = isOn ? 1.5 : 0;

    if (shadeMaterialRef.current) {
      shadeMaterialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        shadeMaterialRef.current.emissiveIntensity,
        targetEmissive,
        speed
      );
    }

    if (pointLightRef.current) {
      pointLightRef.current.intensity = THREE.MathUtils.lerp(
        pointLightRef.current.intensity,
        targetLightIntensity,
        speed
      );
    }

    if (topFillLightRef.current) {
      topFillLightRef.current.intensity = THREE.MathUtils.lerp(
        topFillLightRef.current.intensity,
        targetTopFill,
        speed
      );
    }
  });

  return (
    <group>
      {/* Conjunto normalizado: ~2.2 unidades de alto, centrado en X/Z y apoyado en y = 0 */}
      <group position={offset} scale={normalizedScale}>
        {/* Base mate (velador-base-v1.glb) */}
        <group rotation={[MODEL_ROTATION_X, 0, 0]}>
          <primitive object={baseScene} />
        </group>

        {/* Pantalla superior emisiva (velador-superior-v2.glb) */}
        <group position={[0, SHADE_Y_OFFSET / normalizedScale, 0]}>
          <group rotation={[MODEL_ROTATION_X, 0, 0]}>
            <primitive object={shadeScene} />
          </group>
        </group>
      </group>

      {/* Luz interna cálida/neutra dentro de la pantalla */}
      <pointLight
        ref={pointLightRef}
        position={[0, 1.25, 0]}
        color={emissiveHex}
        intensity={0}
        distance={8}
        decay={2}
      />

      {/* Luz suave superior que escapa por la abertura */}
      <pointLight
        ref={topFillLightRef}
        position={[0, 2.25, 0]}
        color={emissiveHex}
        intensity={0}
        distance={5.5}
        decay={2}
      />
    </group>
  );
}

useGLTF.preload(BASE_MODEL_URL);
useGLTF.preload(SHADE_MODEL_URL);
