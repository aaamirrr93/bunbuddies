import type { IngredientId } from "../types/burger";

export type IngredientDefinition = {
  id: IngredientId;
  label: string;
};

export const INGREDIENTS: readonly IngredientDefinition[] = [
  { id: "bunTop", label: "نان بالا" },
  { id: "bunBottom", label: "نان پایین" },
  { id: "patty", label: "گوشت" },
  { id: "cheese", label: "پنیر" },
  { id: "tomato", label: "گوجه" },
  { id: "lettuce", label: "کاهو" },
  { id: "sauce", label: "سس" },
  { id: "pickle", label: "خیارشور" },
  { id: "onion", label: "پیاز" },
] as const;

export const INGREDIENT_LABELS: Record<IngredientId, string> = Object.fromEntries(
  INGREDIENTS.map((ingredient) => [ingredient.id, ingredient.label]),
) as Record<IngredientId, string>;
