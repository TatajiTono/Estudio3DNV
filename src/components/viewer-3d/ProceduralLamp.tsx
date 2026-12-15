"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { LightTone } from "@/types/catalog";

export interface ProceduralLampProps {
  isOn: boolean;
  filamentColor: string;
  lightTone: LightTone;
}

const LIGHT_COLORS: Record<LightTone, string> = {
  warm: "#FFBE78",
  neutral: "#FFF1DC",
};

/**
 * Genera la geometría de una pantalla plisada/acanalada típica de impresión 3D
 * aplicando ondas radiales suaves sobre un perfil curvo.
 */
function createPleatedShadeGeometry(): THREE.BufferGeometry {
  const radialSegments = 144;
  const heightSegments = 48;
  const height = 1.18;
  const flutes = 32;

  const geometry = new THREE.CylinderGeometry(
    0.58,
    0.72,
    height,
    radialSegments,
    heightSegments,
    true
  );

  const pos = geometry.attributes.position;
  const vertex = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    vertex.fromBufferAttribute(pos, i);
    // t va de 0 (base de la pantalla) a 1 (parte superior)
    const t = (vertex.y + height / 2) / height;
    const angle = Math.atan2(vertex.z, vertex.x);

    // Perfil orgánico levemente abombado en la parte media-baja
    const profileRadius =
      0.56 + 0.22 * Math.sin(t * Math.PI * 0.88 + 0.18) - 0.1 * t;

    // Relieve acanalado de impresión 3D (más suave en los bordes para un cierre prolijo)
    const edgeFade = Math.sin(t * Math.PI);
    const fluteDepth = 0.036 * (0.35 + 0.65 * edgeFade);
    const fluteWave = Math.cos(angle * flutes) * fluteDepth;

    // Micro-estrías horizontales sutiles simulando capas de filamento PLA
    const layerRipple = Math.sin(t * Math.PI * 36) * 0.0022;

    const finalRadius = profileRadius + fluteWave + layerRipple;
    vertex.x = Math.cos(angle) * finalRadius;
    vertex.z = Math.sin(angle) * finalRadius;

    pos.setXYZ(i, vertex.x, vertex.y, vertex.z);
  }

  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Genera el perfil torneado de la base minimalista con LatheGeometry.
 */
function createBaseGeometry(): THREE.LatheGeometry {
  const points: THREE.Vector2[] = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.46, 0.0),
    new THREE.Vector2(0.48, 0.03),
    new THREE.Vector2(0.45, 0.14),
    new THREE.Vector2(0.36, 0.34),
    new THREE.Vector2(0.28, 0.56),
    new THREE.Vector2(0.26, 0.66),
    new THREE.Vector2(0.29, 0.69),
    new THREE.Vector2(0.001, 0.69),
  ];
  return new THREE.LatheGeometry(points, 64);
}

export function ProceduralLamp({
  isOn,
  filamentColor,
  lightTone,
}: ProceduralLampProps) {
  const pointLightRef = useRef<THREE.PointLight>(null);
  const topFillLightRef = useRef<THREE.PointLight>(null);
  const shadeMaterialRef = useRef<THREE.MeshStandardMaterial>(null);
  const bulbMaterialRef = useRef<THREE.MeshStandardMaterial>(null);

  const shadeGeometry = useMemo(() => createPleatedShadeGeometry(), []);
  const baseGeometry = useMemo(() => createBaseGeometry(), []);

  useEffect(() => {
    return () => {
      shadeGeometry.dispose();
      baseGeometry.dispose();
    };
  }, [shadeGeometry, baseGeometry]);

  const lightColor = LIGHT_COLORS[lightTone];

  // Mezclamos ligeramente el color del filamento con el tono de la lámpara para el brillo PLA
  const emissiveColor = useMemo(() => {
    const base = new THREE.Color(filamentColor);
    const bulb = new THREE.Color(lightColor);
    return base.clone().lerp(bulb, 0.68);
  }, [filamentColor, lightColor]);

  useFrame((_, delta) => {
    const speed = Math.min(1, delta * 7);

    const targetLightIntensity = isOn ? (lightTone === "warm" ? 4.4 : 4.8) : 0;
    const targetTopFill = isOn ? 1.4 : 0;
    const targetShadeEmissive = isOn ? 1.15 : 0;
    const targetBulbEmissive = isOn ? 2.8 : 0;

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

    if (shadeMaterialRef.current) {
      shadeMaterialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        shadeMaterialRef.current.emissiveIntensity,
        targetShadeEmissive,
        speed
      );
    }

    if (bulbMaterialRef.current) {
      bulbMaterialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        bulbMaterialRef.current.emissiveIntensity,
        targetBulbEmissive,
        speed
      );
    }
  });

  return (
    <group position={[0, -0.92, 0]}>
      {/* Almohadilla antideslizante inferior */}
      <mesh position={[0, 0.008, 0]} receiveShadow>
        <cylinderGeometry args={[0.455, 0.455, 0.016, 48]} />
        <meshStandardMaterial color="#1E1E20" roughness={0.95} />
      </mesh>

      {/* Base minimalista torneada en PLA */}
      <mesh geometry={baseGeometry} castShadow receiveShadow>
        <meshStandardMaterial
          color={filamentColor}
          roughness={0.58}
          metalness={0.04}
        />
      </mesh>

      {/* Aro metálico sutil de unión */}
      <mesh position={[0, 0.695, 0]} castShadow>
        <cylinderGeometry args={[0.295, 0.295, 0.035, 48]} />
        <meshStandardMaterial
          color="#C8B9A6"
          roughness={0.35}
          metalness={0.55}
        />
      </mesh>

      {/* Portalámpara + foco LED interno */}
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.11, 0.13, 0.18, 32]} />
        <meshStandardMaterial color="#27272A" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.02, 0]}>
        <sphereGeometry args={[0.16, 32, 32]} />
        <meshStandardMaterial
          ref={bulbMaterialRef}
          color="#FFFDF8"
          emissive={lightColor}
          emissiveIntensity={0}
          roughness={0.25}
        />
      </mesh>

      {/* Pantalla plisada de filamento PLA */}
      <mesh
        geometry={shadeGeometry}
        position={[0, 1.24, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          ref={shadeMaterialRef}
          color={filamentColor}
          emissive={emissiveColor}
          emissiveIntensity={0}
          roughness={0.62}
          metalness={0.03}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Borde superior fino de terminación */}
      <mesh position={[0, 1.83, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.535, 0.014, 16, 64]} />
        <meshStandardMaterial
          color={filamentColor}
          roughness={0.55}
          metalness={0.04}
        />
      </mesh>

      {/* Luz interna principal que ilumina el velador y proyecta calidez hacia la mesa */}
      <pointLight
        ref={pointLightRef}
        position={[0, 1.15, 0]}
        color={lightColor}
        intensity={0}
        distance={7.5}
        decay={2}
      />

      {/* Luz suave superior que escapa por la abertura de la pantalla */}
      <pointLight
        ref={topFillLightRef}
        position={[0, 2.02, 0]}
        color={lightColor}
        intensity={0}
        distance={5}
        decay={2}
      />
    </group>
  );
}
