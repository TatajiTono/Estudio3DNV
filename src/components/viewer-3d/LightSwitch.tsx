"use client";

import { Lightbulb, Moon, Sun } from "lucide-react";
import type { LightTone } from "@/types/catalog";

export interface LightSwitchProps {
  isOn: boolean;
  onToggle: () => void;
  lightTone: LightTone;
  onToneChange: (tone: LightTone) => void;
  compact?: boolean;
}

export function LightSwitch({
  isOn,
  onToggle,
  lightTone,
  onToneChange,
  compact = false,
}: LightSwitchProps) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2 rounded-full border px-2 py-1.5 backdrop-blur-md transition-colors duration-300 ${
        isOn
          ? "border-amber-400/30 bg-zinc-950/75 text-zinc-100 shadow-lg shadow-amber-500/10"
          : "border-zinc-900/10 bg-white/85 text-zinc-900 shadow-sm"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isOn}
        className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
          isOn
            ? "bg-amber-400 text-zinc-950 shadow-sm shadow-amber-400/40"
            : "bg-zinc-900 text-zinc-50 hover:bg-zinc-800"
        }`}
      >
        <Lightbulb
          className={`h-3.5 w-3.5 transition-transform ${
            isOn ? "scale-110 fill-zinc-950" : ""
          }`}
        />
        <span>{isOn ? "Luz encendida" : "Encender velador"}</span>
      </button>

      {!compact && (
        <div
          className={`flex items-center rounded-full p-0.5 text-[11px] font-medium ${
            isOn ? "bg-white/10" : "bg-zinc-100"
          }`}
          role="group"
          aria-label="Tono de luz LED"
        >
          <button
            type="button"
            onClick={() => onToneChange("warm")}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 transition-colors ${
              lightTone === "warm"
                ? isOn
                  ? "bg-amber-300/25 text-amber-200"
                  : "bg-white text-zinc-900 shadow-xs"
                : isOn
                  ? "text-zinc-400 hover:text-zinc-200"
                  : "text-zinc-500 hover:text-zinc-800"
            }`}
          >
            <Moon className="h-3 w-3" />
            <span>Cálida</span>
          </button>
          <button
            type="button"
            onClick={() => onToneChange("neutral")}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 transition-colors ${
              lightTone === "neutral"
                ? isOn
                  ? "bg-white/20 text-white"
                  : "bg-white text-zinc-900 shadow-xs"
                : isOn
                  ? "text-zinc-400 hover:text-zinc-200"
                  : "text-zinc-500 hover:text-zinc-800"
            }`}
          >
            <Sun className="h-3 w-3" />
            <span>Neutra</span>
          </button>
        </div>
      )}
    </div>
  );
}
