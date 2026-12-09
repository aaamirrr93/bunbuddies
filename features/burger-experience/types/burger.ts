export type IngredientId =
  | "bunTop"
  | "bunBottom"
  | "patty"
  | "cheese"
  | "tomato"
  | "lettuce"
  | "sauce"
  | "pickle"
  | "onion";

export type ModelCredit = {
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

export type BurgerVariant = {
  id: "kenney" | "vinish" | "layered";
  label: string;
  url: string;
  /** Normalized model height in world units. */
  height: number;
  parts: Partial<Record<IngredientId, readonly string[]>>;
  /** If set, split the merged "Bun" mesh at this height fraction (0–1). */
  splitBun?: number;
  credit: ModelCredit;
};
