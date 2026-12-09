"use client";

import { useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { Mesh, type Object3D } from "three";
import { indexIngredientParts, normalizeModel } from "../lib/model-parts";
import { splitMeshByHeight } from "../lib/split-mesh";
import type { BurgerVariant, IngredientId } from "../types/burger";

const EMPTY_HIDDEN: readonly IngredientId[] = [];

export type PartsReadyHandler = (
  parts: ReadonlyMap<IngredientId, Object3D[]>,
  unmatched: readonly string[],
) => void;

function materialNameOf(mesh: Mesh): string {
  const material = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
  return material?.name ?? "";
}

/** Replace the single merged bun mesh with a top and a bottom part. */
function splitBun(root: Object3D, fraction: number) {
  let bun: Mesh | null = null;

  root.traverse((object) => {
    if (bun) return;
    if (object instanceof Mesh && materialNameOf(object) === "Bun") {
      bun = object;
    }
  });

  if (!bun) return;

  const target = bun as Mesh;
  const parent = target.parent;
  if (!parent) return;

  const { top, bottom } = splitMeshByHeight(target, fraction);

  const topMesh = new Mesh(top, target.material);
  topMesh.name = "bun-top";
  topMesh.scale.copy(target.scale);
  topMesh.position.copy(target.position);
  topMesh.rotation.copy(target.rotation);

  const bottomMesh = new Mesh(bottom, target.material);
  bottomMesh.name = "bun-bottom";
  bottomMesh.scale.copy(target.scale);
  bottomMesh.position.copy(target.position);
  bottomMesh.rotation.copy(target.rotation);

  parent.add(topMesh, bottomMesh);
  parent.remove(target);
  target.geometry.dispose();
}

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
    if (variant.splitBun !== undefined) splitBun(clone, variant.splitBun);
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
