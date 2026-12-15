"use client";

import { useState } from "react";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Product } from "@/types/catalog";
import { Lamp25D } from "@/components/staging/Lamp25D";

export interface ProductCardProps {
  product: Product;
}

function formatArs(value: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedId, setSelectedId] = useState(product.defaultFilamentId);
  const [previewLit, setPreviewLit] = useState(false);

  const activeFilament =
    product.filamentOptions.find((f) => f.id === selectedId) ??
    product.filamentOptions[0];

  const isInStock = product.manufacturingStatus === "En stock";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white transition-shadow hover:shadow-md">
      {/* Mini vista previa interactiva (al pasar el mouse o tocar, enciende) */}
      <div
        onMouseEnter={() => setPreviewLit(true)}
        onMouseLeave={() => setPreviewLit(false)}
        className={`relative flex h-56 items-center justify-center transition-colors duration-500 ${
          previewLit ? "bg-zinc-900" : "bg-[#F3EFE8]"
        }`}
      >
        <div className="w-24 transition-transform duration-300 group-hover:scale-105">
          <Lamp25D
            filamentColor={activeFilament.hex}
            emissiveColor={activeFilament.emissiveHex}
            isOn={previewLit}
            lightTone="warm"
          />
        </div>

        <span
          className={`absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium backdrop-blur-md ${
            isInStock
              ? "bg-white/85 text-emerald-800"
              : "bg-white/85 text-amber-800"
          }`}
        >
          {isInStock ? (
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          ) : (
            <Clock className="h-3 w-3" />
          )}
          {product.manufacturingStatus}
        </span>

        {product.featured && (
          <span className="absolute top-3 right-3 rounded-full bg-zinc-900 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white uppercase">
            Estrella
          </span>
        )}
      </div>

      {/* Info del producto */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-semibold text-zinc-950">
              {product.name}
            </h3>
            <span className="text-sm font-semibold text-zinc-900">
              {formatArs(product.priceArs)}
            </span>
          </div>
          <p className="text-xs text-zinc-500">{product.subtitle}</p>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-600">
            {product.description}
          </p>
        </div>

        {/* Swatches + botón */}
        <div className="flex items-center justify-between border-t border-zinc-100 pt-4">
          <div className="flex items-center gap-1.5">
            {product.filamentOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedId(opt.id)}
                title={opt.name}
                aria-label={`Ver ${product.name} en ${opt.name}`}
                className={`h-5 w-5 cursor-pointer rounded-full border border-black/15 transition-transform ${
                  opt.id === activeFilament.id
                    ? "scale-110 ring-2 ring-zinc-900 ring-offset-1"
                    : "hover:scale-105"
                }`}
                style={{ backgroundColor: opt.hex }}
              />
            ))}
          </div>

          <a
            href="#velador-estrella"
            className="inline-flex items-center gap-1 rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white"
          >
            <span>Ver detalle</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
