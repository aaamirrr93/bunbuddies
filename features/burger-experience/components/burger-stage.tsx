"use client";

import dynamic from "next/dynamic";
import type { RootState } from "@react-three/fiber";
import type { PartsReadyHandler } from "../models/burger-model";
import type { BurgerVariant, IngredientId } from "../types/burger";

const BurgerScene = dynamic(
  () => import("./burger-scene").then((module) => module.BurgerScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
        در حال آماده‌سازی صحنه…
      </div>
    ),
  },
);

type BurgerStageProps = {
  variant?: BurgerVariant;
  hidden?: readonly IngredientId[];
  onPartsReady?: PartsReadyHandler;
  interactive?: boolean;
  cameraPosition?: [number, number, number];
  cameraFov?: number;
  onCanvasCreated?: (state: RootState) => void;
};

export function BurgerStage({
  variant,
  hidden,
  onPartsReady,
  interactive = true,
  cameraPosition,
  cameraFov,
  onCanvasCreated,
}: BurgerStageProps) {
  return (
    <BurgerScene
      variant={variant}
      hidden={hidden}
      onPartsReady={onPartsReady}
      interactive={interactive}
      cameraPosition={cameraPosition}
      cameraFov={cameraFov}
      onCanvasCreated={onCanvasCreated}
    />
  );
}
