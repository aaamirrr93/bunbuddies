"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls, useProgress } from "@react-three/drei";
import { BurgerModel, type PartsReadyHandler } from "../models/burger-model";
import { SceneLighting } from "../models/scene-lighting";
import type { BurgerVariant, IngredientId } from "../types/burger";

type BurgerCanvasProps = {
  variant: BurgerVariant;
  hidden?: readonly IngredientId[];
  onPartsReady?: PartsReadyHandler;
  interactive?: boolean;
};

function LoadProgress() {
  const { active, progress } = useProgress();
  const visible = active;
  return (
    <div
      aria-hidden={!visible}
      className={`pointer-events-none absolute inset-x-0 bottom-4 flex justify-center text-xs text-muted-foreground transition-opacity ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {visible ? `در حال بارگذاری مدل… ${Math.round(progress)}%` : null}
    </div>
  );
}

export function BurgerCanvas({
  variant,
  hidden,
  onPartsReady,
  interactive = true,
}: BurgerCanvasProps) {
  return (
    <div className="relative h-full w-full">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 1.15, 2.5], fov: 32 }}
        gl={{ antialias: true, alpha: true }}
      >
        <SceneLighting />
        <Suspense fallback={null}>
          <BurgerModel
            variant={variant}
            hidden={hidden}
            onPartsReady={onPartsReady}
          />
        </Suspense>
        <ContactShadows
          position={[0, 0, 0]}
          opacity={0.45}
          scale={5}
          blur={2.6}
          far={3}
          color="#000000"
        />
        {interactive ? (
          <OrbitControls
            makeDefault
            target={[0, 0.5, 0]}
            enablePan={false}
            minDistance={1.6}
            maxDistance={6}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 1.9}
          />
        ) : null}
      </Canvas>
      <LoadProgress />
    </div>
  );
}
