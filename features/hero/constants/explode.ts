import type { IngredientId } from "@/features/burger-experience/types/burger";

/** Vertical distance of each layer in world units at full separation. */
export const LAYER_OFFSETS: Partial<Record<IngredientId, number>> = {
  bunTop: 0.78,
  onion: 0.5,
  tomato: 0.4,
  lettuce: 0.28,
  cheese: 0.14,
  patty: 0.02,
  bunBottom: -0.58,
};

/** Order in which layers separate, for a small stagger. */
export const LAYER_ORDER: readonly IngredientId[] = [
  "bunTop",
  "onion",
  "tomato",
  "lettuce",
  "cheese",
  "patty",
  "bunBottom",
];

export const HERO = {
  scrollHeight: "320vh",
  cameraStart: [0, 0.5, 4.2] as [number, number, number],
  cameraEnd: [0, 0.5, 7] as [number, number, number],
  lookAt: [0, 0.5, 0] as [number, number, number],
  fov: 30,
  hold: 0.12,
  spread: 0.62,
  stagger: 0.05,
} as const;
