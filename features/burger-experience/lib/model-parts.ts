import { Box3, Vector3, type Mesh, type Object3D } from "three";
import type { BurgerVariant, IngredientId } from "../types/burger";

export type IndexedParts = {
  byIngredient: Map<IngredientId, Object3D[]>;
  unmatched: string[];
};

function materialName(mesh: Mesh): string {
  const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
  return materials.map((material) => material?.name ?? "").join(" ");
}

function labelOf(mesh: Mesh): string {
  return `${mesh.name} ${materialName(mesh)}`.toLowerCase();
}

/** Map each mesh to one ingredient by matching tokens against name and material. */
export function indexIngredientParts(
  root: Object3D,
  variant: BurgerVariant,
): IndexedParts {
  const byIngredient = new Map<IngredientId, Object3D[]>();
  const unmatched: string[] = [];

  root.traverse((object) => {
    const mesh = object as Mesh;
    if (!mesh.isMesh) return;

    const label = labelOf(mesh);
    const entry = Object.entries(variant.parts).find(([, tokens]) =>
      tokens?.some((token) => label.includes(token.toLowerCase())),
    );

    if (!entry) {
      unmatched.push(mesh.name || "(unnamed mesh)");
      return;
    }

    const ingredient = entry[0] as IngredientId;
    const list = byIngredient.get(ingredient) ?? [];
    list.push(mesh);
    byIngredient.set(ingredient, list);
  });

  return { byIngredient, unmatched };
}

/** Scale and centre a model so it stands on y = 0 with the requested height. */
export function normalizeModel(root: Object3D, height: number): number {
  root.updateMatrixWorld(true);
  const initialBox = new Box3().setFromObject(root);
  const size = initialBox.getSize(new Vector3());
  const scale = height / Math.max(size.y, 1e-6);
  root.scale.multiplyScalar(scale);
  root.updateMatrixWorld(true);

  const box = new Box3().setFromObject(root);
  const center = box.getCenter(new Vector3());
  root.position.x -= center.x;
  root.position.z -= center.z;
  root.position.y -= box.min.y;
  root.updateMatrixWorld(true);

  return scale;
}
