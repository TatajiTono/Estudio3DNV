import type { FilamentOption, Product } from "@/types/catalog";

export const AURA_FILAMENTS: FilamentOption[] = [
  {
    id: "blanco-crema",
    name: "Blanco Crema",
    hex: "#F2EDE4",
    emissiveHex: "#FFE1B0",
  },
  {
    id: "terracota",
    name: "Terracota",
    hex: "#C86D51",
    emissiveHex: "#FF9259",
  },
  {
    id: "negro-mate",
    name: "Negro Mate",
    hex: "#27272A",
    emissiveHex: "#D98A4E",
  },
  {
    id: "verde-salvia",
    name: "Verde Salvia",
    hex: "#8FA392",
    emissiveHex: "#CDE0A8",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "velador-aura-3d",
    slug: "velador-aura-3d",
    name: "Velador Aura 3D",
    subtitle: "Pantalla plisada translúcida · Edición Estudio",
    description:
      "Impreso capa a capa en PLA biodegradable de textura mate. Su pantalla acanalada difumina la luz LED sin encandilar y genera un clima cálido en cualquier ambiente.",
    priceArs: 48500,
    featured: true,
    manufacturingStatus: "En stock",
    dimensionsCm: { height: 24, diameter: 15 },
    material: "PLA Mate Biodegradable + Portalámpara E27 LED",
    filamentOptions: AURA_FILAMENTS,
    defaultFilamentId: "blanco-crema",
    glbModelPath: "/models/velador-aura-3d.glb",
  },
  {
    id: "velador-bruma-onda",
    slug: "velador-bruma-onda",
    name: "Velador Bruma Onda",
    subtitle: "Silueta orgánica helicoidal · Luz ambiental",
    description:
      "Cuerpo continuo en espiral que proyecta sombras suaves sobre la pared. Ideal para mesas de luz compactas o estantes abiertos.",
    priceArs: 42900,
    featured: false,
    manufacturingStatus: "A pedido — 48 hs de impresión",
    dimensionsCm: { height: 21, diameter: 13 },
    material: "PLA Silk + Cable textil con tecla",
    filamentOptions: [
      AURA_FILAMENTS[0],
      AURA_FILAMENTS[1],
      AURA_FILAMENTS[3],
    ],
    defaultFilamentId: "terracota",
  },
  {
    id: "velador-monolito-mini",
    slug: "velador-monolito-mini",
    name: "Velador Monolito Mini",
    subtitle: "Geometría arquitectónica · Escritorio y lectura",
    description:
      "Diseño sobrio de líneas rectas y difusor superior embutido. Pensado para sumar luz puntual cálida junto a la compu o en el rack del living.",
    priceArs: 39200,
    featured: false,
    manufacturingStatus: "En stock",
    dimensionsCm: { height: 19, diameter: 11 },
    material: "PLA Mate + Base con peso estabilizador",
    filamentOptions: [
      AURA_FILAMENTS[2],
      AURA_FILAMENTS[0],
      AURA_FILAMENTS[3],
    ],
    defaultFilamentId: "negro-mate",
  },
];

export const FEATURED_PRODUCT: Product =
  PRODUCTS.find((p) => p.featured) ?? PRODUCTS[0];
