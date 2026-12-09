"use client";

import { useState } from "react";
import type { RootState } from "@react-three/fiber";
import { SITE } from "@/constants/site";
import { KENNEY_BURGER } from "../constants/burger-variants";
import type { PartsReadyHandler } from "../models/burger-model";
import type { BurgerVariant, IngredientId } from "../types/burger";
import { BurgerCanvas } from "./burger-canvas";

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

type BurgerSceneProps = {
  variant?: BurgerVariant;
  hidden?: readonly IngredientId[];
  onPartsReady?: PartsReadyHandler;
  interactive?: boolean;
  cameraPosition?: [number, number, number];
  cameraFov?: number;
  onCanvasCreated?: (state: RootState) => void;
};

export function BurgerScene({
  variant = KENNEY_BURGER,
  hidden,
  onPartsReady,
  interactive = true,
  cameraPosition,
  cameraFov,
  onCanvasCreated,
}: BurgerSceneProps) {
  const [webgl] = useState(supportsWebGL);

  if (!webgl) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-2xl border border-border/60 bg-card/40 p-8 text-center">
        <p className="text-sm font-medium">
          نمایش سه‌بعدی در این مرورگر فعال نیست.
        </p>
        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
          برای دیدن تصویر برگر، مرورگر خود را به‌روز کنید یا شتاب‌دهی سخت‌افزاری
          را روشن کنید. منو و سفارش {SITE.name} بدون این صحنه هم در دسترس است.
        </p>
      </div>
    );
  }

  return (
    <BurgerCanvas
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
