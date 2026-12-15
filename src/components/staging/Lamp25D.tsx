"use client";

import { useId } from "react";
import type { LightTone } from "@/types/catalog";

export interface Lamp25DProps {
  filamentColor: string;
  emissiveColor: string;
  isOn: boolean;
  lightTone: LightTone;
}

/**
 * Representación 2.5D del Velador Aura 3D sincronizada con el color de filamento
 * y el estado de encendido/apagado para el Staging de ambientes.
 */
export function Lamp25D({
  filamentColor,
  emissiveColor,
  isOn,
  lightTone,
}: Lamp25DProps) {
  const uid = useId();
  const glowColor = lightTone === "warm" ? "#FFCA80" : "#FFF3DF";

  return (
    <svg
      viewBox="0 0 120 170"
      className="h-auto w-full select-none"
      style={{
        filter: isOn
          ? `drop-shadow(0 0 14px ${lightTone === "warm" ? "rgba(255,186,96,0.75)" : "rgba(255,244,224,0.75)"})`
          : "drop-shadow(0 6px 8px rgba(0,0,0,0.22))",
      }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`shadeGlow-${uid}`} cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor={glowColor} stopOpacity="0.95" />
          <stop offset="55%" stopColor={emissiveColor} stopOpacity="0.82" />
          <stop offset="100%" stopColor={filamentColor} stopOpacity="0.95" />
        </radialGradient>

        <linearGradient id={`shadeDay-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.18" />
          <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.2" />
          <stop offset="68%" stopColor="#000000" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.24" />
        </linearGradient>

        <linearGradient id={`baseShade-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.22" />
          <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.26" />
        </linearGradient>
      </defs>

      {/* Sombra de contacto en la superficie */}
      <ellipse
        cx="60"
        cy="163"
        rx="28"
        ry="5"
        fill="#000000"
        opacity={isOn ? 0.45 : 0.25}
      />

      {/* Base minimalista */}
      <path
        d="M36 161 C36 151 42 134 46 116 L74 116 C78 134 84 151 84 161 Z"
        fill={filamentColor}
      />
      <path
        d="M36 161 C36 151 42 134 46 116 L74 116 C78 134 84 151 84 161 Z"
        fill={`url(#baseShade-${uid})`}
      />

      {/* Aro metálico de unión */}
      <rect x="44" y="112" width="32" height="5" rx="2" fill="#C8B9A6" />

      {/* Pantalla plisada */}
      <path
        d="M27 26 C18 52 18 86 26 112 L94 112 C102 86 102 52 93 26 C82 21 38 21 27 26 Z"
        fill={isOn ? `url(#shadeGlow-${uid})` : filamentColor}
      />
      <path
        d="M27 26 C18 52 18 86 26 112 L94 112 C102 86 102 52 93 26 C82 21 38 21 27 26 Z"
        fill={`url(#shadeDay-${uid})`}
        opacity={isOn ? 0.35 : 0.85}
      />

      {/* Acanalado vertical (pliegues de impresión 3D) */}
      <g
        stroke={isOn ? "#FFFFFF" : "#000000"}
        strokeOpacity={isOn ? 0.26 : 0.14}
        strokeWidth="1.4"
      >
        <path d="M34 25 C28 54 28 84 34 111" fill="none" />
        <path d="M42 24 C38 54 38 84 42 111" fill="none" />
        <path d="M51 23 C49 54 49 84 51 111" fill="none" />
        <path d="M60 23 L60 111" fill="none" />
        <path d="M69 23 C71 54 71 84 69 111" fill="none" />
        <path d="M78 24 C82 54 82 84 78 111" fill="none" />
        <path d="M86 25 C92 54 92 84 86 111" fill="none" />
      </g>

      {/* Halo superior en la boca de la pantalla cuando está encendida */}
      {isOn && (
        <ellipse
          cx="60"
          cy="25"
          rx="32"
          ry="5"
          fill={glowColor}
          opacity="0.85"
        />
      )}
    </svg>
  );
}
