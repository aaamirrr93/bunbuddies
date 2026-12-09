# Architecture Decisions — Bun Buddies

Short records. One decision each.

## ADR-001 — Keep the root-level `app/` layout

**Date:** 2026-12-09
**Status:** accepted (Phase 2 started on 2026-12-09)

**Context.** `structure.md` §4 draws the tree under `src/`. The repository is a
`create-next-app` project with `app/`, `components/`, `lib/` at the root, and
`tsconfig` maps `@/*` to `./*`. It has no Git history yet, so a move is cheap
now but will not stay cheap.

**Decision.** Keep `app/`, `components/`, `lib/` at the root and add the
feature folders (`features/`, `hooks/`, `types/`, `constants/`) beside them.
`structure.md` §4 explicitly allows adjustment for a concrete reason: moving
to `src/` gives no behaviour and rewrites every import.

**Consequences.** The tree differs from the diagram in `structure.md` by one
level; the layer rules in §3 apply unchanged. `structure.md` gets a one-line
note in Phase 2 if the user approves.

## ADR-002 — GSAP owns the 3D scroll timeline; Framer Motion owns UI only

**Date:** 2026-12-09
**Status:** proposed

**Context.** `structure.md` §2 requires one animation owner per property.

**Decision.** One ScrollTrigger-pinned stage, one master GSAP timeline,
`scrub: true`, reversible. Ingredient transforms, camera, lights and exposure
are GSAP-written on Three.js objects through refs — never React state per
frame. Framer Motion is limited to the header, captions and small overlay
transitions. Captions driven by scroll use GSAP so they stay in sync.

**Consequences.** No `useState` for animation progress. Timeline built inside
`gsap.context()` and reverted on unmount. Scene constants live in a config
module.

## ADR-003 — Burger model route (pending user choice)

**Date:** 2026-12-09
**Status:** open

**Context.** No free, realistic GLB with independently separable, correctly
named ingredients and a clear commercial licence was found. See
`docs/asset-inventory.md`.

**Phase 3 test result (2026-12-09).** Kenney Food Kit burger: 6 separate named
meshes, CC0, 294 tris — works, but looks like a game asset. Vinish double
cheeseburger: realistic, CC BY 4.0, but one merged mesh and the bun is not
split. Sketchfab models could not be downloaded (account required).

**Options.**
- A. Kenney Food Kit (CC0, stylised, parts separable).
- B. Sketchfab "Burger" by Kinga Kroliczek (CC BY 4.0, ingredients not joined).
- C. Pay for a high-detail exploded PBR model (licence to be bought).
- D. Author a procedural burger in R3F from primitives + CC0 PBR textures.

**Decision (provisional).** Kenney burger is the working model for Phases 4–7,
so the animation pipeline is not blocked. The final look is still open: buy a
high-detail model, retexture B, or build G. This needs the user's answer before
the hero scene is approved.
