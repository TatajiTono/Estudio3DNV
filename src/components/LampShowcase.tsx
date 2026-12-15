"use client";

import { useState } from "react";
import {
  Box,
  Check,
  Clock,
  Home,
  Layers,
  Ruler,
  ShoppingBag,
} from "lucide-react";
import type { LightTone, Product } from "@/types/catalog";
import { Viewer3DWrapper } from "@/components/viewer-3d/Viewer3DWrapper";
import { RoomStaging } from "@/components/staging/RoomStaging";

export interface LampShowcaseProps {
  product: Product;
}

type ShowcaseTab = "3d" | "staging";

function formatArs(value: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);
}

export function LampShowcase({ product }: LampShowcaseProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("3d");
  const [isOn, setIsOn] = useState<boolean>(false);
  const [lightTone, setLightTone] = useState<LightTone>("warm");
  const [selectedFilamentId, setSelectedFilamentId] = useState<string>(
    product.defaultFilamentId
  );
  const [ctaFeedback, setCtaFeedback] = useState<boolean>(false);

  const selectedFilament =
    product.filamentOptions.find((f) => f.id === selectedFilamentId) ??
    product.filamentOptions[0];

  const isInStock = product.manufacturingStatus === "En stock";

  const handlePrimaryCta = () => {
    setCtaFeedback(true);
    window.setTimeout(() => setCtaFeedback(false), 3200);
  };

  return (
    <section
      id="velador-estrella"
      className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10"
    >
      {/* Columna izquierda: Visor 3D / Staging 2.5D */}
      <div className="flex flex-col gap-4 lg:col-span-7">
        {/* Pestañas sincronizadas */}
        <div
          className="inline-flex w-full rounded-full border border-zinc-200 bg-white p-1 shadow-xs sm:w-fit"
          role="tablist"
          aria-label="Modo de visualización del velador"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "3d"}
            onClick={() => setActiveTab("3d")}
            className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all sm:flex-initial sm:text-sm ${
              activeTab === "3d"
                ? "bg-zinc-900 text-white shadow-xs"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            <Box className="h-4 w-4" />
            <span>Inspección 3D (360°)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "staging"}
            onClick={() => setActiveTab("staging")}
            className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all sm:flex-initial sm:text-sm ${
              activeTab === "staging"
                ? "bg-zinc-900 text-white shadow-xs"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            <Home className="h-4 w-4" />
            <span>Probar en tu ambiente</span>
          </button>
        </div>

        {/* Contenido activo manteniendo sincronizados luz y filamento */}
        {activeTab === "3d" ? (
          <Viewer3DWrapper
            isOn={isOn}
            onToggleLight={() => setIsOn((prev) => !prev)}
            filamentColor={selectedFilament.hex}
            filamentName={selectedFilament.name}
            lightTone={lightTone}
            onToneChange={setLightTone}
          />
        ) : (
          <RoomStaging
            isOn={isOn}
            onToggleLight={() => setIsOn((prev) => !prev)}
            filamentColor={selectedFilament.hex}
            emissiveColor={selectedFilament.emissiveHex}
            lightTone={lightTone}
            onToneChange={setLightTone}
          />
        )}
      </div>

      {/* Columna derecha: Ficha técnica, selector de filamento y acción */}
      <div className="flex flex-col gap-6 rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs lg:col-span-5 lg:p-8">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
              Producto Estrella
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                isInStock
                  ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                  : "bg-amber-50 text-amber-800 ring-1 ring-amber-200"
              }`}
            >
              {isInStock ? (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              ) : (
                <Clock className="h-3 w-3" />
              )}
              {product.manufacturingStatus}
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
            {product.name}
          </h1>
          <p className="text-sm font-medium text-zinc-500">
            {product.subtitle}
          </p>
          <p className="text-sm leading-relaxed text-zinc-600">
            {product.description}
          </p>
        </div>

        {/* Precio */}
        <div className="border-y border-zinc-100 py-4">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-semibold tracking-tight text-zinc-950">
              {formatArs(product.priceArs)}
            </span>
            <span className="text-xs text-zinc-500">
              Incluye lámpara LED E27 cálida
            </span>
          </div>
        </div>

        {/* Selector de color de filamento */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold tracking-wide text-zinc-800 uppercase">
              Color de filamento PLA
            </span>
            <span className="font-medium text-zinc-500">
              {selectedFilament.name}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
            {product.filamentOptions.map((option) => {
              const active = option.id === selectedFilament.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedFilamentId(option.id)}
                  aria-pressed={active}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-all ${
                    active
                      ? "border-zinc-900 bg-zinc-900/5 text-zinc-950 ring-1 ring-zinc-900"
                      : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400"
                  }`}
                >
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-black/15"
                    style={{ backgroundColor: option.hex }}
                  >
                    {active && (
                      <Check
                        className={`h-3 w-3 ${
                          option.id === "negro-mate"
                            ? "text-white"
                            : "text-zinc-900"
                        }`}
                      />
                    )}
                  </span>
                  <span className="truncate">{option.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detalles técnicos */}
        <div className="grid grid-cols-2 gap-3 rounded-xl bg-zinc-50 p-3.5 text-xs text-zinc-600">
          <div className="flex items-start gap-2">
            <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
            <div>
              <p className="font-medium text-zinc-800">Medidas</p>
              <p>
                {product.dimensionsCm.height} cm alto ×{" "}
                {product.dimensionsCm.diameter} cm diám.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Layers className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
            <div>
              <p className="font-medium text-zinc-800">Fabricación</p>
              <p>Impresión 3D PLA mate</p>
            </div>
          </div>
        </div>

        {/* Botón de acción principal (sin checkout completo en Iteración 1) */}
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={handlePrimaryCta}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>
              Encargar en {selectedFilament.name} ·{" "}
              {formatArs(product.priceArs)}
            </span>
          </button>

          {ctaFeedback ? (
            <p className="rounded-xl bg-amber-50 px-3 py-2 text-center text-xs font-medium text-amber-900 ring-1 ring-amber-200">
              ¡Selección guardada! El carrito y pago online se activan en la
              Iteración 2.
            </p>
          ) : (
            <p className="text-center text-[11px] text-zinc-400">
              Hecho en nuestro estudio · Envíos a todo el país
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
