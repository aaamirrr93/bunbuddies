"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/shared/container";
import { INGREDIENTS } from "../constants/ingredients";
import {
  KENNEY_BURGER,
  LAYERED_BURGER,
  VINISH_BURGER,
} from "../constants/burger-variants";
import type { IngredientId } from "../types/burger";

const BurgerCanvas = dynamic(
  () => import("./burger-canvas").then((module) => module.BurgerCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
        در حال آماده‌سازی صحنه…
      </div>
    ),
  },
);

type PartReport = Map<IngredientId, number>;

function summarize(parts: ReadonlyMap<IngredientId, object[]>): PartReport {
  const report: PartReport = new Map();
  for (const [ingredient, meshes] of parts) {
    report.set(ingredient, meshes.length);
  }
  return report;
}

export function ModelLab() {
  const [hidden, setHidden] = useState<IngredientId[]>([]);
  const [found, setFound] = useState<PartReport>(new Map());

  const handlePartsReady = useCallback(
    (parts: ReadonlyMap<IngredientId, object[]>) => {
      setFound(summarize(parts));
    },
    [],
  );

  const toggle = (id: IngredientId) => {
    setHidden((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <main className="min-h-dvh bg-background py-16">
      <Container className="flex flex-col gap-8">
        <header className="flex flex-col gap-2">
          <p className="text-xs tracking-[0.3em] text-primary">MODEL LAB</p>
          <h1 className="text-3xl font-semibold">Burger model comparison</h1>
          <p className="text-sm text-muted-foreground">
            Development page. Drag to orbit. Toggling a part hides its meshes.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="gap-4 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-heading text-base font-medium">
                {KENNEY_BURGER.label}
              </h2>
              <span className="text-xs text-muted-foreground">CC0</span>
            </div>
            <div className="h-[min(60vh,420px)] w-full">
              <BurgerCanvas
                variant={KENNEY_BURGER}
                hidden={hidden}
                onPartsReady={handlePartsReady}
              />
            </div>
            <ul className="flex flex-wrap gap-2">
              {INGREDIENTS.map((ingredient) => {
                const count = found.get(ingredient.id) ?? 0;
                const disabled = count === 0;
                const active = !hidden.includes(ingredient.id);
                return (
                  <li key={ingredient.id}>
                    <button
                      type="button"
                      onClick={() => toggle(ingredient.id)}
                      disabled={disabled}
                      aria-pressed={!disabled && active}
                      className="rounded-full border border-border px-3 py-1 text-xs disabled:opacity-40 aria-pressed:border-primary aria-pressed:bg-primary/15"
                    >
                      {ingredient.label}
                      <span className="ms-2 text-muted-foreground">{count}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="text-xs text-muted-foreground">
              Parts found:{" "}
              {[...found.entries()]
                .map(([id, count]) => `${id}=${count}`)
                .join(", ") || "waiting…"}
            </p>
          </Card>

          <Card className="gap-4 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-heading text-base font-medium">
                {LAYERED_BURGER.label}
              </h2>
              <span className="text-xs text-muted-foreground">CC BY 4.0</span>
            </div>
            <div className="h-[min(60vh,420px)] w-full">
              <BurgerCanvas variant={LAYERED_BURGER} interactive />
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Ten material groups: bun, crumb, sesame, patty, cheese, lettuce,
              tomato, onion. Better match for the reference photo.
            </p>
          </Card>

          <Card className="gap-4 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-heading text-base font-medium">
                {VINISH_BURGER.label}
              </h2>
              <span className="text-xs text-muted-foreground">CC BY 4.0</span>
            </div>
            <div className="h-[min(60vh,420px)] w-full">
              <BurgerCanvas variant={VINISH_BURGER} interactive />
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              One merged mesh with eight material groups. It has no separate bun
              halves, tomato or lettuce. Credit: “Double Cheeseburger” by
              vinish.dev, CC BY 4.0.
            </p>
          </Card>
        </div>
      </Container>
    </main>
  );
}
