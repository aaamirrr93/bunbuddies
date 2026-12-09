"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RootState } from "@react-three/fiber";
import type { Camera, Object3D } from "three";
import { BurgerStage } from "@/features/burger-experience/components/burger-stage";
import { LAYERED_BURGER } from "@/features/burger-experience/constants/burger-variants";
import type { IngredientId } from "@/features/burger-experience/types/burger";
import { SITE } from "@/constants/site";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { HERO } from "../constants/explode";
import { useExplodeScroll } from "../hooks/use-explode-scroll";

/** The model's onion rings render as a thin white band, so they stay hidden. */
const HIDDEN_LAYERS: readonly IngredientId[] = ["onion"];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const partsRef = useRef<Map<IngredientId, Object3D[]>>(new Map());
  const cameraRef = useRef<Camera | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [viewportKey, setViewportKey] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  const handlePartsReady = useCallback(
    (parts: ReadonlyMap<IngredientId, Object3D[]>) => {
      partsRef.current = new Map(parts);
      setReady(true);
    },
    [],
  );

  const handleCanvasCreated = useCallback((state: RootState) => {
    cameraRef.current = state.camera;
    state.camera.lookAt(...HERO.lookAt);
  }, []);

  useEffect(() => {
    let frame = 0;
    const onResize = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() =>
        setViewportKey((key) => key + 1),
      );
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useExplodeScroll({
    sectionRef,
    partsRef,
    cameraRef,
    overlayRef,
    ready,
    enabled: !reducedMotion,
    viewportKey,
  });

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={`relative w-full bg-background ${
        reducedMotion ? "" : "h-[320vh]"
      }`}
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,color-mix(in_oklch,var(--primary)_16%,transparent),transparent_60%)]"
        />

        <div className="absolute inset-0">
          <BurgerStage
            variant={LAYERED_BURGER}
            hidden={HIDDEN_LAYERS}
            interactive={false}
            cameraPosition={[...HERO.cameraStart]}
            cameraFov={HERO.fov}
            onPartsReady={handlePartsReady}
            onCanvasCreated={handleCanvasCreated}
          />
        </div>

        <a
          href={LAYERED_BURGER.credit.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-2 left-3 z-10 text-[10px] text-muted-foreground/60 hover:text-muted-foreground"
        >
          مدل سه‌بعدی: {LAYERED_BURGER.credit.author} ({LAYERED_BURGER.credit.license})
        </a>

        <div
          ref={overlayRef}
          className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-between p-6 text-center sm:p-10"
        >
          <div className="flex flex-col items-center gap-3">
            <span className="text-[0.65rem] font-medium tracking-[0.5em] text-primary">
              {SITE.nameLatin.toUpperCase()}
            </span>
            <h1 className="text-4xl leading-tight font-bold text-balance sm:text-6xl lg:text-7xl">
              {SITE.name}
            </h1>
            <p className="max-w-sm text-sm text-muted-foreground sm:text-base">
              هر لایه، یک قصه. برای دیدن مواد اولیه اسکرول کنید.
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 text-xs text-muted-foreground">
            <span className="relative flex h-10 w-5 items-start justify-center rounded-full border border-border/70 p-1">
              <span className="size-1.5 animate-bounce rounded-full bg-primary" />
            </span>
            <span>اسکرول</span>
          </div>
        </div>
      </div>
    </section>
  );
}
