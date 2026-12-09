# Bun Buddies — Asset Inventory (Phase 1 audit)

Status: **Phase 3 completed on 2026-12-09.** Two burger models are downloaded,
verified and wired into a comparison page. The kitchen media is still research
only. Every row will be updated again when the final model is approved.

## 1. Burger 3D model — the critical asset

Requirement (`structure.md` §7): GLB/glTF, separate meshes for top bun,
lettuce, tomato, cheese, patty, sauce, bottom bun, at a quality that reads as
a real food advert.

Candidate sources found on 2026-12-09. None is confirmed to meet all
requirements, so the user must choose a route.

| # | Candidate | Licence | Separate parts | Quality | Status |
| --- | --- | --- | --- | --- | --- |
| A | [Kenney Food Kit](https://kenney.nl/assets/food-kit) ([itch listing](https://kenney-assets.itch.io/food-kit)) | **CC0** | **Verified.** 6 separate meshes: `bun-bottom`, `bun-top`, `cheese`, `patty`, `salad`, `tomato`. | 294 tris, 34.5 KB, one shared texture atlas. Low-poly, cartoon. | **Downloaded and rendering.** Works with the part contract; looks stylised. |
| B | [Burger — Kinga Kroliczek, Sketchfab](https://sketchfab.com/3d-models/burger-98f925fd86004cd793381174606efd04) | **CC BY 4.0** | Author states ingredients are **not** joined; patty, cheese, tomato, pickles, lettuce named. Bun halves unverified. | 25.7k tris, coloured materials, no textures | **Not tested.** Sketchfab download needs a signed-in account; there is no such account here. |
| C | [Double Cheeseburger — Vinish.dev](https://vinish.dev/free-3d-models/fast-food) | CC BY 4.0 (credit required) | **Verified.** One mesh, 8 material groups: `Bun`, `Bun_Crumb`, `Patty`, `Cheese_Slice`, `Pickle`, `Onion`, `Ketchup`, `Mustard`. The bun is **one piece** from base to top. No tomato, no lettuce. | 5,379 tris, 273 KB, PBR textures, realistic look | **Downloaded and rendering.** Best look of the two, but it cannot be split into bun halves. |
| D | [Exploded Burger — ARTEL_3D_STUDIO, Sketchfab](https://sketchfab.com/3d-models/exploded-burger-3d-food-model-5e7bf90cdb8b45e79e521bd151d008bc) | Unverified / likely paid | Exploded by design, PBR textured | 498.8k tris | Visually closest to the brief. Licence and price unknown. Needs user purchase or approval. |
| E | [Burger — jonas_hilschmann, Sketchfab](https://sketchfab.com/3d-models/burger-stylized-3d-food-model-38b2358e3c494380b387c089ec905b70) | CC BY 4.0 | Unverified | 499.2k tris, PBR maps | High detail, heavy for mobile. Part separation must be checked. |
| F | [CGTrader free "BURGER 3D MODEL hamburger"](https://www.cgtrader.com/free-3d-models/food/miscellaneous/burger-3d-model-hamburger) | Free, royalty-free (site terms) | Unverified | 928k tris | Too heavy for web without heavy decimation. |
| G | Build it procedurally in R3F | Owned by us | Full control, every part is a mesh | Depends on texture work | No licence risk, exact exploded control, but needs CC0 PBR food textures and time. |

### Phase 3 verification result (2026-12-09)

Inspected with `scripts/inspect-glb.cjs`, then rendered in
`/model-lab` with three.js through React Three Fiber.

- **Kenney burger is the working model.** All six parts render, each part can
  be hidden and shown on its own, and the parts map cleanly to the storyboard
  ingredients (the kit calls lettuce `salad`). It needs its sidecar texture
  `Textures/colormap.png`, which is stored next to the GLB.
- **Vinish is the better-looking model**, but its bun is one mesh, and it has
  no tomato or lettuce. It cannot carry a split-bun exploded story without
  new geometry.
- **Sketchfab (B, D, E) was not tested.** Their download flow needs a signed-in
  Sketchfab account.

### Final model for the hero (2026-12-09)

`vinish.dev "Burger"` (`vinish-burger-layers.glb`, 377 KB, 8,539 tris,
CC BY 4.0): ten material groups. Its single merged `Bun` mesh is split at
runtime at 40% height into `bun-top` and `bun-bottom`. The onion group is
hidden because it reads as a thin white band. Credit shows in the hero.

### Recommendation for the final model

1. Build and tune the scroll story on **A (Kenney)** now: it proves every
   animation stage with zero licence risk.
2. In parallel, pick the final look before Phase 4 is signed off:
   - buy high-detail **D** (best look, needs a licence purchase), or
   - commission/build **G** (procedural or custom, full control), or
   - retexture **B** after a manual Sketchfab download by the user.
3. Keep the part-mapping layer so a new GLB only needs a new entry in
   `constants/burger-variants.ts`.

A stylised model must not silently ship as the final "photoreal" product.
The upgrade decision is recorded in ADR-003 and needs user approval.

### Model part naming contract (for Phase 3)

```
BunTop, Sauce, Patty, Cheese, Tomato, Lettuce, BunBottom
```

The animation layer addresses parts by these names. If the chosen model uses
other names, a mapping file goes in
`features/burger-experience/constants/ingredient-map.ts`, not inside a
component.

## 2. Kitchen / grill visuals

| Option | Source type | Notes |
| --- | --- | --- |
| Stock video | Pexels / Pixabay clips (their licences allow commercial use) | Fastest way to real smoke and sizzle. Needs a short, muted, compressed MP4 (H.264) and a poster frame. Must be checked for a licence that fits food advertising. |
| 3D grill + particles | R3F scene with emissive grill bars, animated smoke sprites | Full control and no licence issue; realism is lower than video. |
| Hybrid (recommended) | Video for the extreme close-ups, 3D for the camera hand-off | Best quality per kilobyte; transitions stay smooth. |

To be decided in Phase 6. Budget: keep the kitchen clip under ~6 MB, lazy
loaded, `preload="none"`, poster image shown first.

## 3. Fonts

| Use | Font | Licence | Status |
| --- | --- | --- | --- |
| Persian body + headings (proposed) | Vazirmatn | SIL OFL 1.1 | Planned via `next/font/google` (has `arabic` subset) with a local woff2 fallback in `public/fonts/` |
| Persian display alternative | Estedad | SIL OFL 1.1 | Option if Vazirmatn feels too neutral |
| Latin numerals / brand | Geist (already installed) | SIL OFL | Keep for Latin-only strings |

Persian digits: display prices and counts with Persian numerals
(`toLocaleString("fa-IR")`), keep the stored value numeric.

## 4. Images and brand

| Asset | Status |
| --- | --- |
| Logo | The chat attachment is a small red circular mark (approx. 224 px). Needs a vector or a larger export from the user. |
| Product photography for menu cards | Not available. Snappfood images are not licensed for reuse. Needs the user's own photos. |
| Hero/fallback poster images | To be rendered from the 3D scene in Phase 4 (screenshot of the final frame). |

## 5. Textures

| Need | Candidate |
| --- | --- |
| PBR food maps (bread, beef, lettuce, tomato, cheese, sauce) | CC0 sets on Poly Haven / ambientCG, or author from licensed photos |
| Grill-mark normal map | Author or CC0 normal map |
| Studio HDRI for reflections | Poly Haven CC0 HDRI, downscaled (1k) |

Every texture gets a row here with source URL, licence, resolution and final
optimised size before it is committed.

## 6. Audio

Not planned. The brief does not ask for sound. If added later it must be
muted by default and user-initiated.
