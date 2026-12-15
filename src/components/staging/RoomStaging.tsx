"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import type { LightTone, PlacementSpot, RoomScene } from "@/types/catalog";
import { ROOMS } from "@/data/rooms";
import { withBasePath } from "@/lib/assetPath";
import { LightSwitch } from "@/components/viewer-3d/LightSwitch";
import { HotspotOverlay } from "./HotspotOverlay";
import { Lamp25D } from "./Lamp25D";

export interface RoomStagingProps {
  isOn: boolean;
  onToggleLight: () => void;
  filamentColor: string;
  emissiveColor: string;
  lightTone: LightTone;
  onToneChange: (tone: LightTone) => void;
}

export function RoomStaging({
  isOn,
  onToggleLight,
  filamentColor,
  emissiveColor,
  lightTone,
  onToneChange,
}: RoomStagingProps) {
  const [selectedRoomId, setSelectedRoomId] = useState<string>(ROOMS[0].id);
  const [selectedSpotByRoom, setSelectedSpotByRoom] = useState<
    Record<string, string>
  >(() =>
    Object.fromEntries(ROOMS.map((room) => [room.id, room.spots[0].id]))
  );

  const activeRoom: RoomScene =
    ROOMS.find((r) => r.id === selectedRoomId) ?? ROOMS[0];

  const activeSpotId =
    selectedSpotByRoom[activeRoom.id] ?? activeRoom.spots[0].id;
  const activeSpot: PlacementSpot =
    activeRoom.spots.find((s) => s.id === activeSpotId) ?? activeRoom.spots[0];

  const handleSelectSpot = (spot: PlacementSpot) => {
    setSelectedSpotByRoom((prev) => ({
      ...prev,
      [activeRoom.id]: spot.id,
    }));
  };

  const haloGradient =
    lightTone === "warm"
      ? "radial-gradient(circle, rgba(255,196,112,0.85) 0%, rgba(255,164,74,0.42) 32%, rgba(255,140,60,0.12) 60%, rgba(255,140,60,0) 78%)"
      : "radial-gradient(circle, rgba(255,246,230,0.82) 0%, rgba(255,235,204,0.38) 32%, rgba(255,228,192,0.1) 60%, rgba(255,228,192,0) 78%)";

  return (
    <div className="flex flex-col gap-3">
      {/* Selector de ambientes */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex rounded-full border border-zinc-200 bg-zinc-100/80 p-1"
          role="tablist"
          aria-label="Seleccionar ambiente"
        >
          {ROOMS.map((room) => {
            const selected = room.id === activeRoom.id;
            return (
              <button
                key={room.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSelectedRoomId(room.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  selected
                    ? "bg-zinc-900 text-white shadow-xs"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                {room.name}
              </button>
            );
          })}
        </div>

        <p className="flex items-center gap-1.5 text-xs text-zinc-500">
          <MapPin className="h-3.5 w-3.5 text-amber-600" />
          <span>Tocá un punto para mover el velador</span>
        </p>
      </div>

      {/* Escena del ambiente 2.5D */}
      <div className="relative h-[380px] w-full overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-900 sm:h-[440px] lg:h-[472px]">
        {/* Fondo arquitectónico con filtro noche animado */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBasePath(activeRoom.imageUrl)}
          alt={`Ambiente ${activeRoom.name}`}
          className={`h-full w-full object-cover transition-all duration-700 ${
            isOn
              ? "brightness-[0.36] contrast-[1.14] saturate-[0.78]"
              : "brightness-100 contrast-100 saturate-100"
          }`}
        />

        {/* Viñeta nocturna suave cuando el velador está encendido */}
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-zinc-950/35 transition-opacity duration-700 ${
            isOn ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Halo radial de luz cálida/neutra proyectado alrededor del velador */}
        <div
          aria-hidden="true"
          style={{
            left: `${activeSpot.xPercent}%`,
            top: `${activeSpot.yPercent - 9}%`,
            width: `${Math.round(340 * activeSpot.scale)}px`,
            height: `${Math.round(340 * activeSpot.scale)}px`,
            background: haloGradient,
          }}
          className={`pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen transition-all duration-500 ease-out ${
            isOn ? "scale-100 opacity-100" : "scale-75 opacity-0"
          }`}
        />

        {/* Velador 2.5D que se traslada suavemente al punto activo */}
        <div
          style={{
            left: `${activeSpot.xPercent}%`,
            top: `${activeSpot.yPercent}%`,
            width: `${Math.round(92 * activeSpot.scale)}px`,
          }}
          className="pointer-events-none absolute z-15 -translate-x-1/2 -translate-y-full transition-all duration-500 ease-out"
        >
          <Lamp25D
            filamentColor={filamentColor}
            emissiveColor={emissiveColor}
            isOn={isOn}
            lightTone={lightTone}
          />
        </div>

        {/* Puntos interactivos pulsantes */}
        <HotspotOverlay
          spots={activeRoom.spots}
          activeSpotId={activeSpot.id}
          onSelectSpot={handleSelectSpot}
          isNight={isOn}
        />

        {/* Interruptor ON/OFF sincronizado */}
        <div className="absolute right-4 bottom-4 left-4 z-30 flex justify-center">
          <LightSwitch
            isOn={isOn}
            onToggle={onToggleLight}
            lightTone={lightTone}
            onToneChange={onToneChange}
          />
        </div>
      </div>

      <p className="text-xs text-zinc-500">{activeRoom.description}</p>
    </div>
  );
}
