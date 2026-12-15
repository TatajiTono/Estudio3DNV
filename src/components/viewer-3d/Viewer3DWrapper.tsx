"use client";

import dynamic from "next/dynamic";
import { Rotate3D } from "lucide-react";
import type { LightTone } from "@/types/catalog";
import { LightSwitch } from "./LightSwitch";

function ViewerSkeleton() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#F3EFE8] text-zinc-500">
      <div className="h-14 w-14 animate-pulse rounded-full border-2 border-zinc-300 border-t-zinc-700" />
      <p className="text-xs font-medium tracking-wide uppercase">
        Cargando visor 3D...
      </p>
    </div>
  );
}

const DynamicLampCanvas = dynamic(() => import("./LampCanvas"), {
  ssr: false,
  loading: () => <ViewerSkeleton />,
});

export interface Viewer3DWrapperProps {
  isOn: boolean;
  onToggleLight: () => void;
  filamentColor: string;
  filamentName: string;
  lightTone: LightTone;
  onToneChange: (tone: LightTone) => void;
}

export function Viewer3DWrapper({
  isOn,
  onToggleLight,
  filamentColor,
  filamentName,
  lightTone,
  onToneChange,
}: Viewer3DWrapperProps) {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-zinc-200/80 bg-[#F3EFE8] sm:h-[480px] lg:h-[520px]">
      <DynamicLampCanvas
        isOn={isOn}
        filamentColor={filamentColor}
        lightTone={lightTone}
      />

      {/* Indicador superior izquierdo */}
      <div
        className={`pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-medium backdrop-blur-md transition-colors duration-300 ${
          isOn
            ? "bg-zinc-950/65 text-zinc-200"
            : "bg-white/80 text-zinc-700 shadow-xs"
        }`}
      >
        <Rotate3D className="h-3.5 w-3.5" />
        <span>Girar 360° · Zoom acotado</span>
      </div>

      {/* Etiqueta del color actual */}
      <div
        className={`pointer-events-none absolute top-4 right-4 hidden items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-medium backdrop-blur-md transition-colors duration-300 sm:flex ${
          isOn
            ? "bg-zinc-950/65 text-zinc-200"
            : "bg-white/80 text-zinc-700 shadow-xs"
        }`}
      >
        <span
          className="h-2.5 w-2.5 rounded-full border border-black/15"
          style={{ backgroundColor: filamentColor }}
        />
        <span>PLA {filamentName}</span>
      </div>

      {/* Interruptor ON/OFF y tono de luz */}
      <div className="absolute right-4 bottom-4 left-4 flex justify-center">
        <LightSwitch
          isOn={isOn}
          onToggle={onToggleLight}
          lightTone={lightTone}
          onToneChange={onToneChange}
        />
      </div>
    </div>
  );
}
