# Bun Buddies — Scene Storyboard

Ownership rule (`structure.md` §2): **GSAP + ScrollTrigger owns the scroll
narrative and every 3D property** (ingredient positions, camera, light
intensity, exposure). **Framer Motion owns short UI transitions only**
(caption fades, header, drawer). No property is animated by both.

One master timeline, one pinned stage, `scrub: true`, reversible by design.
Scroll positions and camera keyframes live in
`features/burger-experience/constants/`, never in JSX.

## Stage model

- One fixed-height pin (`100svh`) holds the WebGL canvas for scenes 1–7.
- A scroll track of ~6–7 viewport heights drives progress `0 → 1`.
- The DOM overlay (headline, ingredient captions, scroll cue) sits above the
  canvas, uses `dir="rtl"`, and is driven by the same ScrollTrigger progress.
- After the pin releases, normal document flow continues into the menu and
  the final CTA sections.

| Progress | Scene | Camera | Burger state |
| --- | --- | --- | --- |
| 0.00–0.14 | 1 Complete burger | Low 3/4 front, slight orbit | Assembled, slow float + spin |
| 0.14–0.40 | 2 Explode | Pull back and rise | Ingredients separate vertically |
| 0.40–0.55 | 3 Beef focus | Push into the patty, shallow DOF | Everything else dimmed |
| 0.55–0.72 | 4 Kitchen | Hand-off to kitchen stage | Burger fades out |
| 0.72–0.90 | 5 Assembly | Return to 3/4 view | Parts drop in, bottom → top |
| 0.90–1.00 | 6 Final product | Hero frame, gentle orbit | Assembled, clean light |

## Scene 1 — Complete burger (`0.00–0.14`)

- Dark charcoal studio, warm key light from the right, cool rim from behind,
  soft contact shadow on a matte dark surface.
- Burger centred, camera slightly below centre for a "hero" angle.
- Gentle float (±0.03 world units) and a slow turntable.
- Overlay: brand mark, headline, one line of Persian copy, scroll cue.
- Persian copy (draft, needs brand approval):
  - Kicker: «فست‌فود بان بادیز»
  - Headline: «یه لقمه، یه دنیا طعم»
  - Sub: «برگر دست‌ساز با گوشت تازه، نان بریوشه و سس مخصوص»
  - Scroll cue: «برای دیدن مواد اولیه اسکرول کن»

## Scene 2 — Exploded burger (`0.14–0.40`)

Stack order from bottom: bottom bun → sauce → beef patty → cheese → tomato →
lettuce → top bun (final order follows the real model in Phase 3).

- Each part moves on its own vertical offset with a small `x/z` spread and a
  small rotation so the stack does not look mechanical.
- Stagger: bottom bun first, top bun last. Each part: 0.6 of the segment.
- Camera rises and pulls back so the whole stack fits; fov widens slightly.
- Caption per part appears from the RTL edge, in order, tied to that part's
  tween. Draft Persian labels:
  «نان بریوشه تازه» · «سس مخصوص بان بادیز» · «گوشت گریل‌شده» ·
  «پنیر چدار ذوب‌شده» · «گوجه‌فرنگی تازه» · «کاهو ترد»
- Reverse scroll must re-stack cleanly: no `onComplete`-only state, no
  one-way flags.

## Scene 3 — Beef focus (`0.40–0.55`)

- Camera dollies to the patty until it fills ~60% of the frame.
- Patty material highlights grilling: roughness variation, sear colour,
  slight subsurface warmth. Values come from named constants.
- Other parts drift out of focus and fade to ~0.25 opacity.
- Copy: «گوشت تازه، گریل روی شعله» + a short line about the sear.

## Scene 4 — Kitchen (`0.55–0.72`)

- Hand-off from the burger stage to the kitchen stage (cross-fade of two
  stage roots, or a single canvas that swaps groups).
- Warm practical lighting, smoke and heat shimmer. Technique decided in
  Phase 6 (stock video layer vs 3D grill + particles).
- Camera: slow push in, then a whip to the grill, then an extreme close-up.
- Copy: «همون‌جایی که طعم شروع می‌شه»

## Scene 5 — Assembly (`0.72–0.90`)

- Return to the studio environment.
- Parts drop with a small overshoot, bottom → top, timed like a chef
  stacking. Each part's y-tween eases to rest with a 4–6% overshoot.
- Copy: «همه‌چیز سر جای خودش»

## Scene 6 — Final product (`0.90–1.00`)

- Hero frame, clean rim light, gentle orbit.
- Overlay card (DOM): product name, Persian description, verified price or
  "قیمت را در اسنپ‌فود ببینید", and the Snappfood button
  «سفارش از اسنپ‌فود» (`target="_blank"`, `rel="noopener noreferrer"`).
- Then the page scrolls on into the menu sections.

## Reduced motion / no WebGL

- A static poster image per scene, stacked as normal sections, with the same
  Persian copy. No pin, no scrub.
- Menu and ordering stay fully usable.

## Mobile

- Same six scenes, fewer pixels: lower DPR cap, fewer shadow maps, no
  post-processing, simpler particles.
- Camera offsets come from a responsive config object, not ad-hoc checks
  inside components.

## Cleanup rules

- `gsap.context()` scope per stage; `ctx.revert()` on unmount.
- `ScrollTrigger.refresh()` on resize and after fonts load.
- Guard against Strict Mode double-mount in dev.
