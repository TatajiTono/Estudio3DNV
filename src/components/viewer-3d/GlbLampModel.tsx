"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { LightTone } from "@/types/catalog";

// Constantes de ajuste rápido para orientación y encastre entre base y pantalla
const MODEL_ROTATION_X = 0;
const BASE_ROTATION: [number, number, number] = [MODEL_ROTATION_X, 0, 0];
const SHADE_ROTATION: [number, number, number] = [MODEL_ROTATION_X, 0, 0];
const SHADE_Y_OFFSET = -0.05; // Desplazamiento vertical (en unidades normalizadas) para encastrar en el aro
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

  // Centramos y apilamos ambas piezas de forma independiente con Box3 antes de escalar el conjunto
  const {
    baseScene,
    shadeScene,
    baseOffset,
    shadeOffset,
    normalizedScale,
  } = useMemo(() => {
    const clonedBase = baseGltf.scene.clone(true);
    const clonedShade = shadeGltf.scene.clone(true);

    // 1) Medimos la base con su rotación aplicada
    const baseHolder = new THREE.Group();
    baseHolder.rotation.set(...BASE_ROTATION);
    baseHolder.add(clonedBase);
    baseHolder.updateMatrixWorld(true);

    const baseBox = new THREE.Box3().setFromObject(baseHolder);
    const baseCenter = new THREE.Vector3();
    const baseSize = new THREE.Vector3();
    baseBox.getCenter(baseCenter);
    baseBox.getSize(baseSize);
    baseHolder.remove(clonedBase);

    // Base centrada en X/Z y apoyada en y = 0 (su tope queda en baseSize.y)
    const computedBaseOffset: [number, number, number] = [
      -baseCenter.x,
      -baseBox.min.y,
      -baseCenter.z,
    ];

    // 2) Medimos la pantalla con su rotación aplicada
    const shadeHolder = new THREE.Group();
    shadeHolder.rotation.set(...SHADE_ROTATION);
    shadeHolder.add(clonedShade);
    shadeHolder.updateMatrixWorld(true);

    const shadeBox = new THREE.Box3().setFromObject(shadeHolder);
    const shadeCenter = new THREE.Vector3();
    const shadeSize = new THREE.Vector3();
    shadeBox.getCenter(shadeCenter);
    shadeBox.getSize(shadeSize);
    shadeHolder.remove(clonedShade);

    // Pantalla centrada en X/Z y apoyada justo sobre el tope de la base (baseSize.y)
    const computedShadeOffset: [number, number, number] = [
      -shadeCenter.x,
      baseSize.y - shadeBox.min.y,
      -shadeCenter.z,
    ];

    // 3) Escala global para que el conjunto completo mida ~2.2 unidades de alto
    const totalRawHeight = baseSize.y + shadeSize.y;
    const scale = totalRawHeight > 0.0001 ? TARGET_HEIGHT / totalRawHeight : 1;

    return {
      baseScene: clonedBase,
      shadeScene: clonedShade,
      baseOffset: computedBaseOffset,
      shadeOffset: computedShadeOffset,
      normalizedScale: scale,
    };
  }, [baseGltf.scene, shadeGltf.scene]);

  const emissiveHex = EMISSIVE_COLORS[lightTone];

  // Creamos y asignamos materiales PLA una sola vez por par de escenas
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
      {/* Base mate (velador-base-v1.glb): centrada en X/Z y apoyada en y = 0 */}
      <group scale={normalizedScale}>
        <group position={baseOffset}>
          <group rotation={BASE_ROTATION}>
            <primitive object={baseScene} />
          </group>
        </group>
      </group>

      {/* Pantalla superior emisiva (velador-superior-v2.glb): centrada en X/Z y apilada sobre la base + encastre */}
      <group position={[0, SHADE_Y_OFFSET, 0]}>
        <group scale={normalizedScale}>
          <group position={shadeOffset}>
            <group rotation={SHADE_ROTATION}>
              <primitive object={shadeScene} />
            </group>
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
