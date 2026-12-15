import type { RoomScene } from "@/types/catalog";

export const ROOMS: RoomScene[] = [
  {
    id: "habitacion",
    name: "Habitación",
    description: "Probá cómo acompaña el descanso junto a la cama o sobre la cómoda.",
    imageUrl: "/rooms/habitacion.svg",
    spots: [
      {
        id: "mesa-luz-izq",
        label: "Mesa de luz izquierda",
        xPercent: 16,
        yPercent: 67,
        scale: 0.96,
      },
      {
        id: "mesa-luz-der",
        label: "Mesa de luz derecha",
        xPercent: 64,
        yPercent: 67,
        scale: 0.96,
      },
      {
        id: "comoda",
        label: "Cómoda",
        xPercent: 86,
        yPercent: 56,
        scale: 0.86,
      },
    ],
  },
  {
    id: "living",
    name: "Living",
    description: "Visualizá el clima cálido en el rack de TV, la mesa auxiliar o un estante.",
    imageUrl: "/rooms/living.svg",
    spots: [
      {
        id: "rack-tv",
        label: "Rack TV",
        xPercent: 22,
        yPercent: 69,
        scale: 0.92,
      },
      {
        id: "mesa-auxiliar",
        label: "Mesa auxiliar",
        xPercent: 81,
        yPercent: 68,
        scale: 1.0,
      },
      {
        id: "estante-flotante",
        label: "Estante flotante",
        xPercent: 56,
        yPercent: 34,
        scale: 0.72,
      },
    ],
  },
  {
    id: "escritorio",
    name: "Escritorio",
    description: "Sumá luz ambiental sin reflejos en el espacio de trabajo o estudio.",
    imageUrl: "/rooms/escritorio.svg",
    spots: [
      {
        id: "rincon-izquierdo",
        label: "Rincón izquierdo",
        xPercent: 20,
        yPercent: 66,
        scale: 1.02,
      },
      {
        id: "lado-derecho",
        label: "Lado derecho",
        xPercent: 79,
        yPercent: 66,
        scale: 1.02,
      },
      {
        id: "biblioteca-superior",
        label: "Biblioteca superior",
        xPercent: 76,
        yPercent: 31,
        scale: 0.74,
      },
    ],
  },
];
