import type { BurgerVariant } from "../types/burger";

const KENNEY_CREDIT = {
  author: "Kenney",
  license: "CC0 1.0",
  licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  sourceUrl: "https://kenney.nl/assets/food-kit",
} as const;

export const KENNEY_BURGER: BurgerVariant = {
  id: "kenney",
  label: "Kenney Food Kit — burger",
  url: "/models/burger/kenney-burger.glb",
  height: 1,
  parts: {
    bunTop: ["bun-top"],
    bunBottom: ["bun-bottom"],
    patty: ["patty"],
    cheese: ["cheese"],
    tomato: ["tomato"],
    lettuce: ["salad"],
  },
  credit: KENNEY_CREDIT,
};

export const VINISH_BURGER: BurgerVariant = {
  id: "vinish",
  label: "vinish.dev — double cheeseburger",
  url: "/models/burger/vinish-double-cheeseburger.glb",
  height: 1,
  parts: {
    patty: ["patty"],
    cheese: ["cheese_slice"],
    pickle: ["pickle"],
    onion: ["onion"],
    sauce: ["ketchup", "mustard"],
  },
  credit: {
    author: "vinish.dev",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    sourceUrl: "https://vinish.dev/free-3d-models/fast-food",
  },
};

export const LAYERED_BURGER: BurgerVariant = {
  id: "layered",
  label: "vinish.dev — layered burger",
  url: "/models/burger/vinish-burger-layers.glb",
  height: 1,
  splitBun: 0.4,
  parts: {
    bunTop: ["bun-top", "sesame"],
    bunBottom: ["bun-bottom", "bun_crumb"],
    patty: ["patty"],
    cheese: ["cheese_slice"],
    lettuce: ["lettuce"],
    tomato: ["tomato"],
    onion: ["onion"],
  },
  credit: {
    author: "vinish.dev",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    sourceUrl: "https://vinish.dev/free-3d-models/food",
  },
};

export const BURGER_VARIANTS: readonly BurgerVariant[] = [
  KENNEY_BURGER,
  VINISH_BURGER,
  LAYERED_BURGER,
];
