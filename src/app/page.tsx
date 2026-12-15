import { Sparkles } from "lucide-react";
import { FEATURED_PRODUCT, PRODUCTS } from "@/data/products";
import { LampShowcase } from "@/components/LampShowcase";
import { ProductCard } from "@/components/ProductCard";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-zinc-900">
      {/* Header minimalista de estudio de diseño industrial */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#FAF8F5]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950 text-xs font-semibold tracking-tight text-amber-300">
              A3
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-tight text-zinc-950">
                Aura 3D Studio
              </p>
              <p className="text-[11px] text-zinc-500">
                Iluminación impresa en 3D
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-xs font-medium text-zinc-600 sm:flex">
            <a
              href="#velador-estrella"
              className="transition-colors hover:text-zinc-950"
            >
              Visor interactivo
            </a>
            <a
              href="#catalogo"
              className="transition-colors hover:text-zinc-950"
            >
              Colección
            </a>
          </nav>

          <a
            href="#catalogo"
            className="rounded-full bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
          >
            Ver colección
          </a>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Intro breve */}
        <div className="flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-600">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            <span>Diseño industrial · Impresión 3D capa a capa</span>
          </span>
          <p className="max-w-2xl text-sm text-zinc-600 sm:text-base">
            Inspeccioná cada pliegue en 360°, encendé el velador para probar el
            paso de luz por el filamento PLA y ubicalo en distintos ambientes.
          </p>
        </div>

        {/* Bloque principal: Velador Estrella con 3D + Staging sincronizados */}
        <LampShowcase product={FEATURED_PRODUCT} />

        {/* Grilla de catálogo */}
        <section id="catalogo" className="flex flex-col gap-6 pt-4">
          <div className="flex flex-col justify-between gap-2 border-b border-zinc-200/80 pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
                Colección 2026
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-950">
                Veladores de diseño en PLA
              </h2>
            </div>
            <p className="text-xs text-zinc-500">
              Pasá el cursor sobre cada modelo para verlo encendido.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-12 border-t border-zinc-200/80 bg-white/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
          <p>Aura 3D Studio · Maqueta interactiva (Iteración 1)</p>
          <p>Impresión 3D en PLA biodegradable · Hecho en Argentina</p>
        </div>
      </footer>
    </div>
  );
}
