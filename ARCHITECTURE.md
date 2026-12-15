# Arquitectura — Maqueta E-Commerce de Veladores 3D (Iteración 1)

## Stack Tecnológico

- **Framework:** Next.js (App Router) + React + TypeScript (`strict: true`)
- **Estilos:** Tailwind CSS v4 (diseño mobile-first, estética de estudio de diseño industrial)
- **Motor 3D:** `three`, `@react-three/fiber`, `@react-three/drei`
- **Íconos:** `lucide-react`

> **Alcance de la Iteración 1:** Maqueta interactiva 100 % frontend con datos mock. Sin base de datos, sin autenticación y sin API routes (planificados para iteraciones siguientes).

---

## Estructura de Carpetas (`3dnv/`)

```text
3dnv/
├── ARCHITECTURE.md
├── public/
│   └── rooms/                  # Ilustraciones SVG arquitectónicas de los ambientes
├── src/
│   ├── app/
│   │   ├── globals.css         # Estilos globales y animaciones
│   │   ├── layout.tsx          # Layout raíz y tipografías
│   │   └── page.tsx            # Página principal con Showcase + Catálogo
│   ├── components/
│   │   ├── LampShowcase.tsx    # Bloque del Velador Estrella (tabs 3D / Staging + controles sincronizados)
│   │   ├── ProductCard.tsx     # Tarjeta de producto para la grilla del catálogo
│   │   ├── viewer-3d/
│   │   │   ├── Viewer3DWrapper.tsx   # Carga dinámica (ssr: false) + skeleton de carga
│   │   │   ├── LampCanvas.tsx        # Escena R3F, iluminación, OrbitControls y entorno
│   │   │   ├── ProceduralLamp.tsx    # Velador 3D procedural con pantalla acanalada PLA
│   │   │   ├── GlbLampModel.tsx      # Componente listo con useGLTF para el modelo .glb real
│   │   │   └── LightSwitch.tsx       # Interruptor ON/OFF y selector de tono de luz
│   │   └── staging/
│   │       ├── RoomStaging.tsx       # Selector de ambientes, efecto noche y halo de luz
│   │       ├── HotspotOverlay.tsx    # Puntos interactivos pulsantes sobre el ambiente
│   │       └── Lamp25D.tsx           # Representación 2.5D del velador sincronizada con color/luz
│   ├── data/
│   │   ├── products.ts         # Catálogo mock de 3 veladores 3D
│   │   └── rooms.ts            # 3 ambientes y sus PlacementSpot
│   └── types/
│       └── catalog.ts          # Contratos de datos (Product, RoomScene, PlacementSpot)
```

---

## Contratos de Datos (`src/types/catalog.ts`)

### `FilamentOption`
```ts
export interface FilamentOption {
  id: string;
  name: string;        // Ej: "Blanco Crema", "Terracota", "Negro Mate", "Verde Salvia"
  hex: string;         // Color base del filamento PLA
  emissiveHex: string; // Tono que transmite el filamento al iluminarse desde adentro
}
```

### `Product`
```ts
export type ManufacturingStatus =
  | "En stock"
  | "A pedido — 48 hs de impresión";

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  priceArs: number;
  featured: boolean;
  manufacturingStatus: ManufacturingStatus;
  dimensionsCm: { height: number; diameter: number };
  material: string;
  filamentOptions: FilamentOption[];
  defaultFilamentId: string;
  glbModelPath?: string; // Ruta opcional para cargar el modelo .glb real en GlbLampModel
}
```

### `PlacementSpot`
```ts
export interface PlacementSpot {
  id: string;
  label: string;    // Ej: "Mesa de luz izquierda", "Cómoda", "Rack TV"
  xPercent: number; // Posición horizontal (0 a 100) dentro de la escena
  yPercent: number; // Posición vertical (0 a 100) de apoyo de la base del velador
  scale: number;    // Escala relativa según la profundidad del punto
}
```

### `RoomScene`
```ts
export interface RoomScene {
  id: string;
  name: string;        // "Habitación" | "Living" | "Escritorio"
  description: string;
  imageUrl: string;    // Ruta en /public/rooms/*.svg
  spots: PlacementSpot[];
}
```
