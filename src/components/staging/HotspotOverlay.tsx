"use client";

import type { PlacementSpot } from "@/types/catalog";

export interface HotspotOverlayProps {
  spots: PlacementSpot[];
  activeSpotId: string;
  onSelectSpot: (spot: PlacementSpot) => void;
  isNight: boolean;
}

export function HotspotOverlay({
  spots,
  activeSpotId,
  onSelectSpot,
  isNight,
}: HotspotOverlayProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {spots.map((spot) => {
        const isActive = spot.id === activeSpotId;

        return (
          <button
            key={spot.id}
            type="button"
            onClick={() => onSelectSpot(spot)}
            aria-label={`Ubicar velador en ${spot.label}`}
            aria-pressed={isActive}
            style={{
              left: `${spot.xPercent}%`,
              top: `${spot.yPercent}%`,
            }}
            className="group pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
          >
            {/* Pulso animado para puntos disponibles */}
            {!isActive && (
              <span className="absolute inset-0 m-auto h-7 w-7 animate-ping rounded-full bg-amber-400/55" />
            )}

            {/* Punto central */}
            <span
              className={`relative flex h-5 w-5 items-center justify-center rounded-full border-2 transition-transform duration-200 group-hover:scale-115 ${
                isActive
                  ? "border-white bg-amber-400 shadow-md shadow-amber-400/50"
                  : isNight
                    ? "border-amber-200 bg-zinc-950/80"
                    : "border-white bg-zinc-900/85 shadow-sm"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isActive ? "bg-zinc-950" : "bg-amber-300"
                }`}
              />
            </span>

            {/* Etiqueta flotante del lugar */}
            <span
              className={`absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-md transition-all ${
                isActive
                  ? "bg-amber-400 text-zinc-950 shadow-sm"
                  : isNight
                    ? "bg-zinc-950/75 text-zinc-100 group-hover:bg-zinc-900"
                    : "bg-white/90 text-zinc-800 shadow-xs group-hover:bg-white"
              }`}
            >
              {spot.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
