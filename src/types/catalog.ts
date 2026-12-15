export type LightTone = "warm" | "neutral";

export type ManufacturingStatus =
  | "En stock"
  | "A pedido — 48 hs de impresión";

export interface FilamentOption {
  id: string;
  name: string;
  hex: string;
  emissiveHex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  priceArs: number;
  featured: boolean;
  manufacturingStatus: ManufacturingStatus;
  dimensionsCm: {
    height: number;
    diameter: number;
  };
  material: string;
  filamentOptions: FilamentOption[];
  defaultFilamentId: string;
  glbModelPath?: string;
}

export interface PlacementSpot {
  id: string;
  label: string;
  xPercent: number;
  yPercent: number;
  scale: number;
}

export interface RoomScene {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  spots: PlacementSpot[];
}
