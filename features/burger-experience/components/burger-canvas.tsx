"use client";

import { Suspense } from "react";
import { Canvas, type RootState } from "@react-three/fiber";
import { ContactShadows, OrbitControls, useProgress } from "@react-three/drei";
import { BurgerModel, type PartsReadyHandler } from "../models/burger-model";
import { SceneLighting } from "../models/scene-lighting";
import type { BurgerVariant, IngredientId } from "../types/burger";

type BurgerCanvasProps = {
  variant: BurgerVariant;
  hidden?: readonly IngredientId[];
  onPartsReady?: PartsReadyHandler;
  interactive?: boolean;
  cameraPosition?: [number, number, number];
  cameraFov?: number;
  onCanvasCreated?: (state: RootState) => void;
};

function LoadProgress() {
  const { active, progress } = useProgress();
  return (
    <div
      aria-hidden={!active}
      className={`pointer-events-none absolute inset-x-0 bottom-4 flex justify-center text-xs text-muted-foreground transition-opacity ${
        active ? "opacity-100" : "opacity-0"
      }`}
    >
      {active ? `در حال بارگذاری مدل… ${Math.round(progress)}%` : null}
    </div>
  );
}

export function BurgerCanvas({
  variant,
  hidden,
  onPartsReady,
  interactive = true,
  cameraPosition = [0, 1.15, 2.5],
  cameraFov = 32,
  onCanvasCreated,
}: BurgerCanvasProps) {
  return (
    <div className="relative h-full w-full">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: cameraPosition, fov: cameraFov }}
        gl={{ antialias: true, alpha: true }}
        onCreated={onCanvasCreated}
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
