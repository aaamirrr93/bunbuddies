# Bun Buddies — Implementation Plan (Phase 1)

> Date of inspection: 2026-12-09
> Architecture source of truth: `structure.md` (repo root)
> This plan follows `structure.md` §16. Each phase ends with a report and an
> approval gate.

## 1. Repository state at inspection

| Item | State |
| --- | --- |
| Git repository | **Yes** (set up by the user on 2026-12-09): branch `main`, remote `origin`. |
| Framework | Next.js **16.4.6** (App Router, Turbopack build/dev) |
| React | **19.3.0** |
| Language | TypeScript **strict: true**, `noEmit: true`, path alias `@/* → ./*` |
| Styling | Tailwind CSS **4.3.3** through `@tailwindcss/turbopack`; `tw-animate-css`; `shadcn/tailwind.css` |
| UI kit | shadcn `base-nova` style, `@base-ui/react`, 20 components in `components/ui/` |
| Fonts | Geist + Geist Mono (Latin only) in `app/layout.tsx` |
| Layout | `app/layout.tsx` has `lang="en"` and no `dir`. Not RTL yet. |
| Page | Default `create-next-app` starter in `app/page.tsx` |
| 3D / animation deps | **Not installed**: no `three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `framer-motion`, `zustand` |
| Node | v26.13.1 |
| Docs folder | Did not exist. Created in this phase. |

Other code present: `lib/utils.ts` (re-exports `cn` from the `cn` package),
`components.json` (shadcn config), `eslint.config.mjs`, `.gitignore`,
`AGENTS.md` (Next.js agent rules block), starter SVGs in `public/`.

`next.config.ts` enables `cacheComponents`, `partialPrefetching` and a
Turbopack CSS loader rule. These are Next 16 options; `node_modules/next/dist/docs/`
is read before any code is written, per `AGENTS.md`.

## 2. Goal

A Persian-first, RTL, scroll-driven 3D site where one burger goes through six
cinematic scenes (complete → exploded → beef focus → kitchen grill →
reassembly → final product + Snappfood CTA), then a verified menu.

## 3. Proposed structure (adapts `structure.md` §4)

`structure.md` shows a `src/` tree. This repo already uses root-level `app/`,
`components/`, `lib/` from `create-next-app`. A move to `src/` adds no
behaviour and touches every import. Decision: keep the root-level convention
and add the feature folders beside it. Recorded in
`docs/decisions/001-repository-layout.md`.

```
app/
  layout.tsx            # lang="fa" dir="rtl", Vazirmatn, metadata
  page.tsx              # composition only
  globals.css           # design tokens
components/
  ui/                   # shadcn primitives (exists)
  layout/               # SiteHeader, SiteFooter, ScrollProgress
  shared/               # Container, Section, SectionHeading, Price, OrderButton, LoadingScreen, ErrorFallback
features/
  burger-experience/
    components/         # BurgerCanvas, ScrollStage, IngredientCaption
    scenes/             # HeroScene, ExplodedScene, BeefFocusScene, AssemblyScene, FinalScene
    models/             # BurgerModel, BurgerIngredient, SceneLighting, SceneEnvironment
    animations/         # createBurgerTimeline, scene constants
    hooks/              # useScrollScene, useSceneQuality
    constants/          # ingredient positions, camera keyframes, scroll segments
    types/
  kitchen/
    components/ scenes/ animations/ types/
  menu/
    components/         # MenuSection, MenuCategory, MenuItemCard, MenuItemDetails, ProductPrice
    data/               # menu.ts  (structured data, not JSX)
    services/           # formatPrice, currency helpers
    types/
  ordering/
    components/OrderButton.tsx
    config/ordering.ts  # Snappfood URL
lib/                    # exists; add cn re-export use, formatters stay in features/menu/services
hooks/
types/
constants/
public/
  models/burger/  textures/  images/  videos/  fonts/
```

## 4. Phase plan and gates

| Phase | Work | Check before report |
| --- | --- | --- |
| 1 (this) | Discovery, structure, storyboard, asset + menu audit | Docs reviewed; approval |
| 2 | `lang="fa"` `dir="rtl"`, Vazirmatn, dark cinematic tokens, spacing scale, shared UI, metadata | `tsc --noEmit`, `eslint`, `next build` |
| 3 | Burger model acquisition + verification of separate meshes, materials, GLB optimisation, loading/fallback | Model renders; parts addressable; build passes |
| 4 | Hero scene, lighting, camera, Persian headline, scroll cue | Desktop + mobile framing |
| 5 | Master GSAP ScrollTrigger timeline: explode, camera, captions, reverse scroll | Both scroll directions, resize, no duplicate triggers |
| 6 | Kitchen/grill sequence and transition | Transition quality, media weight |
| 7 | Reassembly, final product, CTA | Full journey |
| 8 | Verified menu data + components + Snappfood links | Currency correctness, missing-data handling |
| 9 | Responsive, reduced motion, WebGL fallback, performance | Real mobile test |
| 10 | Full QA, review, docs, release readiness | `tsc`, lint, build, manual pass |

`structure.md` lists menu work as Phase 8 but its §1 and the project brief ask
for menu data during discovery. This plan keeps the phase order of
`structure.md` and uses Phase 1 only to audit the menu source.

## 5. Missing assets and risks

1. **Menu data is not verifiable from this machine.**
   `https://snappfood.ir/restaurant/menu/...r55869/` answers **HTTP 403**
   (Cloudflare error page) to a normal browser user-agent. `structure.md`
   holds a list of names and five price figures from an earlier manual
   inspection, but I cannot re-verify names, descriptions, categories,
   prices, currency (rial or toman) or images today. Prices must not be
   published until verified. See `docs/menu-source.md`.
3. **No confirmed realistic burger GLB with separate meshes.**
   Research found only stylised candidates. A photoreal asset with split
   ingredients and a clear commercial licence was not found. Options and a
   recommendation are in `docs/asset-inventory.md`. This blocks Phase 3
   until the user picks a route.
4. **Kitchen/grill visual.**
   Real photo-real smoke, sizzle and grill marks cannot come from CSS.
   Options: licensed stock video (Pexels/Pixabay CC0-style licences), a 3D
   grill scene with particles, or a hybrid. Decided in Phase 6, but the
   choice changes asset work, so it is listed now.
5. **Dependency compatibility.**
   React 19.3 + Next 16.4 with R3F v9 must be checked together at install
   time. `@react-three/drei` and `three` versions must match or the canvas
   fails at runtime, not at build.
6. **Fonts.**
   Persian needs a proper font. Vazirmatn is on Google Fonts and works with
   `next/font/google`, but that fetches at build time; a local woff2 in
   `public/fonts/` is the fallback if the build is offline.
7. **`cacheComponents` + heavy client canvas.**
   The 3D stage is a large client component. It must be dynamically
   imported with `ssr: false` from a server page so the first paint stays
   light.
8. **RTL and 3D.**
   The canvas is LTR internally. Persian captions and numbers must sit in
   RTL DOM layers above the canvas, not inside the WebGL tree.
9. **Reduced motion and no WebGL.**
   Both need a static, readable story path with the menu and CTA reachable.

## 6. Phase 3 result (2026-12-09)

- Installed `three`, `@react-three/fiber` and `@react-three/drei`.
- Downloaded and verified two burger GLBs into `public/models/burger/`:
  Kenney (CC0, 6 separate parts) and vinish.dev (CC BY 4.0, look comparison).
- Added the model layer in `features/burger-experience/`: part indexing, model
  normalisation, lighting, lazy canvas, WebGL fallback.
- `/model-lab` (noindex) shows both models and toggles each Kenney part.
- `scripts/inspect-glb.mjs` prints the node, mesh and material tree of a GLB.

Open decision: the final model look (ADR-003).

## 7. Phase 4–5 first pass (2026-12-09)

- Hero on `/` with the vinish.dev layered burger, split bun, GSAP
  ScrollTrigger separation, reversible scroll.
- Camera pulls back while the layers separate; the intro block fades out.
- Narrow screens use a wider camera frame. Reduced motion keeps the page
  static and readable.
- Still to do: captions per layer, kitchen scene, reassembly, menu, mobile
  performance test on a real device.

## 7. What Phase 1 does not change

No application code, no dependency install, no `app/` edits. Only `docs/`
is added.
