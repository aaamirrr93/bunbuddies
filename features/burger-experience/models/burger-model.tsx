"use client";

import { useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import type { Object3D } from "three";
import { indexIngredientParts, normalizeModel } from "../lib/model-parts";
import type { BurgerVariant, IngredientId } from "../types/burger";

const EMPTY_HIDDEN: readonly IngredientId[] = [];

export type PartsReadyHandler = (
  parts: ReadonlyMap<IngredientId, Object3D[]>,
  unmatched: readonly string[],
) => void;

type BurgerModelProps = {
  variant: BurgerVariant;
  hidden?: readonly IngredientId[];
  onPartsReady?: PartsReadyHandler;
};

export function BurgerModel({
  variant,
  hidden = EMPTY_HIDDEN,
  onPartsReady,
}: BurgerModelProps) {
  const { scene } = useGLTF(variant.url);

  const model = useMemo(() => {
    const clone = scene.clone(true);
    normalizeModel(clone, variant.height);
    return clone;
  }, [scene, variant]);

  useEffect(() => {
    const { byIngredient, unmatched } = indexIngredientParts(model, variant);

    for (const [ingredient, meshes] of byIngredient) {
      const visible = !hidden.includes(ingredient);
      for (const mesh of meshes) mesh.visible = visible;
    }

    onPartsReady?.(byIngredient, unmatched);
  }, [model, variant, hidden, onPartsReady]);

  return <primitive object={model} />;
}
