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
  id: "kenney" | "vinish";
  label: string;
  url: string;
  /** Normalized model height in world units. */
  height: number;
  parts: Partial<Record<IngredientId, readonly string[]>>;
  credit: ModelCredit;
};
