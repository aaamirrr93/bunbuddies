"use client";

import dynamic from "next/dynamic";
import type { PartsReadyHandler } from "../models/burger-model";
import type { IngredientId } from "../types/burger";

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
  hidden?: readonly IngredientId[];
  onPartsReady?: PartsReadyHandler;
  interactive?: boolean;
};

export function BurgerStage({
  hidden,
  onPartsReady,
  interactive = true,
}: BurgerStageProps) {
  return (
    <BurgerScene
      hidden={hidden}
      onPartsReady={onPartsReady}
      interactive={interactive}
    />
  );
}
