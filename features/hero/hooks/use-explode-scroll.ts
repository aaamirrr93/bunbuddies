"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Vector3, type Camera, type Object3D } from "three";
import type { IngredientId } from "@/features/burger-experience/types/burger";
import { HERO, LAYER_OFFSETS, LAYER_ORDER } from "../constants/explode";

gsap.registerPlugin(ScrollTrigger);

type ExplodeScrollOptions = {
  sectionRef: RefObject<HTMLElement | null>;
  partsRef: RefObject<Map<IngredientId, Object3D[]>>;
  cameraRef: RefObject<Camera | null>;
  overlayRef: RefObject<HTMLElement | null>;
  ready: boolean;
  enabled: boolean;
  viewportKey?: number;
};

export function useExplodeScroll({
  sectionRef,
  partsRef,
  cameraRef,
  overlayRef,
  ready,
  enabled,
  viewportKey = 0,
}: ExplodeScrollOptions) {
  useEffect(() => {
    if (!ready || !enabled) return;

    const section = sectionRef.current;
    const parts = partsRef.current;
    if (!section || !parts) return;

    // Narrow screens need a wider frame so the layers stay in view.
    const aspect = section.clientWidth / Math.max(window.innerHeight, 1);
    const narrow = aspect < 0.8;
    const startZ = narrow ? 5.6 : HERO.cameraStart[2];
    const endZ = narrow ? 7.2 : HERO.cameraEnd[2];

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.9,
        },
      });

      const layers = LAYER_ORDER.filter((id) => {
        const offset = LAYER_OFFSETS[id];
        return offset !== undefined && parts.get(id)?.length;
      });

      layers.forEach((id, index) => {
        const objects = parts.get(id);
        const offset = LAYER_OFFSETS[id];
        if (!objects?.length || offset === undefined) return;

        // The model root is scaled to one unit, so convert world offsets to
        // mesh-local units before writing position.y.
        const worldScale = objects[0].getWorldScale(new Vector3()).y || 1;

        timeline.fromTo(
          objects.map((object) => object.position),
          { y: 0 },
          { y: offset / worldScale, duration: HERO.spread },
          HERO.hold + index * HERO.stagger,
        );
      });

      if (overlayRef.current) {
        timeline.to(
          overlayRef.current,
          { autoAlpha: 0, y: -24, duration: 0.25 },
          0,
        );
      }

      const camera = cameraRef.current;
      if (camera) {
        timeline.fromTo(
          camera.position,
          { z: startZ },
          { z: endZ, duration: 0.9 },
          HERO.hold,
        );
      }
    }, section);

    return () => context.revert();
  }, [ready, enabled, sectionRef, partsRef, cameraRef, overlayRef, viewportKey]);
}
