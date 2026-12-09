# Bun Buddies — Asset Inventory (Phase 1 audit)

Status: **research only.** No asset is downloaded, licensed or wired in yet.
Every row must be updated with the real file, licence and size in Phase 3 and
Phase 6.

## 1. Burger 3D model — the critical asset

Requirement (`structure.md` §7): GLB/glTF, separate meshes for top bun,
lettuce, tomato, cheese, patty, sauce, bottom bun, at a quality that reads as
a real food advert.

Candidate sources found on 2026-12-09. None is confirmed to meet all
requirements, so the user must choose a route.

| # | Candidate | Licence | Separate parts | Quality | Status |
| --- | --- | --- | --- | --- | --- |
| A | [Kenney Food Kit](https://kenney.nl/assets/food-kit) ([itch listing](https://kenney-assets.itch.io/food-kit)) | **CC0** | Listing states the hamburger parts can be taken apart. Exact mesh names unverified. | Low-poly, flat palette, cartoon | Usable today, licence is safe. Would look "stylised", not photoreal. |
| B | [Burger — Kinga Kroliczek, Sketchfab](https://sketchfab.com/3d-models/burger-98f925fd86004cd793381174606efd04) | **CC BY 4.0** | Author states ingredients are **not** joined; patty, cheese, tomato, pickles, lettuce named. Bun halves unverified. | 25.7k tris, coloured materials, no textures | Best licence/parts combination. Needs Sketchfab account download; needs retexturing. |
| C | [Burger — Vinish.dev](https://vinish.dev/free-3d-models/food) → [burger.glb](https://models.vinish.dev/food/burger.glb) | CC BY 4.0 | Unverified | 8.5k tris, 369 KB, stylised with normal maps | Small and easy to test, but part separation is not confirmed. |
| D | [Exploded Burger — ARTEL_3D_STUDIO, Sketchfab](https://sketchfab.com/3d-models/exploded-burger-3d-food-model-5e7bf90cdb8b45e79e521bd151d008bc) | Unverified / likely paid | Exploded by design, PBR textured | 498.8k tris | Visually closest to the brief. Licence and price unknown. Needs user purchase or approval. |
| E | [Burger — jonas_hilschmann, Sketchfab](https://sketchfab.com/3d-models/burger-stylized-3d-food-model-38b2358e3c494380b387c089ec905b70) | CC BY 4.0 | Unverified | 499.2k tris, PBR maps | High detail, heavy for mobile. Part separation must be checked. |
| F | [CGTrader free "BURGER 3D MODEL hamburger"](https://www.cgtrader.com/free-3d-models/food/miscellaneous/burger-3d-model-hamburger) | Free, royalty-free (site terms) | Unverified | 928k tris | Too heavy for web without heavy decimation. |
| G | Build it procedurally in R3F | Owned by us | Full control, every part is a mesh | Depends on texture work | No licence risk, exact exploded control, but needs CC0 PBR food textures and time. |

### Recommendation

**Route G with an A/B test first**, unless the user prefers otherwise:

1. In Phase 3, download candidate **B** (CC BY 4.0, confirmed separate
   ingredients) and the CC0 **A** kit, and inspect the real mesh trees with a
   small GLTF script. This is cheap and settles what is really separable.
2. If B's geometry is usable, retexture it with CC0 PBR maps (bun, beef,
   lettuce, tomato, cheese, sauce) and optimise with `gltf-transform`
   (weld, prune, Draco or meshopt, texture resize to 1–2k).
3. If neither reads as premium, build a procedural burger from primitives
   (lathe/cylinder buns, patty with grill-mark normal map, ruffled lettuce
   plane, cheese slices) so every part is authored for the exploded view.

Option D is the best-looking but needs a paid licence the user must buy.
No low-quality placeholder will be shipped silently.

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
