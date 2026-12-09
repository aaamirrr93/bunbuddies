# Bun Buddies --- Project Structure & Engineering Guidelines

> **Project:** Bun Buddies cinematic 3D burger website\
> **Application:** Next.js App Router + TypeScript\
> **Primary experience:** Scroll-driven 3D burger storytelling,
> ingredient separation, cinematic kitchen/meat sequence, and burger
> reassembly.\
> **Menu source:** [Bun Buddies on
> Snappfood](https://snappfood.ir/restaurant/menu/%D9%81%D8%B3%D8%AA_%D9%81%D9%88%D8%AF_%D8%A8%D8%A7%D9%86_%D8%A8%D8%A7%D8%AF%DB%8C%D8%B2-r-r55869/)

This document is the source of truth for project architecture, coding
standards, asset management, implementation phases, testing, Git
workflow, and quality gates. Read and follow it before writing
application code. Update it when an approved architectural decision
changes.

------------------------------------------------------------------------

## 1. Project Goals

Build a premium, cinematic restaurant website for **Bun Buddies**. It
must feel like an interactive food advertisement rather than a generic
restaurant template.

The core narrative:

1.  Present a complete, photorealistic burger.
2.  As the visitor scrolls, separate the burger into its individual
    ingredients.
3.  Direct the camera toward the beef patty.
4.  Transition into a cinematic kitchen/grill scene focused on the meat.
5.  Return to the burger and reassemble its ingredients.
6.  Finish with the complete product, menu information, and a clear
    ordering call to action.

The experience must be visually distinctive while remaining responsive,
accessible, maintainable, and performant.

### Product and content requirements

-   Restaurant/brand name: **Bun Buddies**.
-   Use the Snappfood menu URL above as the source for menu names,
    descriptions, categories, and prices.
-   Treat Snappfood as the reference source, not as an assumed permanent
    API.
-   Do not invent, estimate, or silently alter menu prices, ingredients,
    product names, or availability.
-   Preserve the original Persian product names and descriptions where
    appropriate.
-   Display prices in the correct Iranian currency format and clearly
    distinguish toman from rial.
-   Record the date on which menu data was checked.
-   If a price or detail cannot be verified, mark it as unavailable for
    confirmation rather than fabricating it.
-   Keep menu content in structured local data (or a future CMS/API),
    not hardcoded inside presentation components.
-   Ordering should use the approved external ordering destination. Do
    not build a fake checkout or claim that an order has been placed.

### Menu source extraction note

The Snappfood page was inspected during preparation of this document.
The visible page exposes burger products and drinks. Some popular-item
prices are visible, but individual prices for many menu entries are not
present in the extracted page text. Therefore, the implementation must
verify prices from the live menu or an authorized supplied data source
before publishing them.

Visible popular-item prices in the inspected page:

  Product                        Displayed price on source page
  ---------------------------- --------------------------------
  همبرگر                                        1,154,500 تومان
  چیز برگر                                      1,175,600 تومان
  چیزبرگر سوئیسی با قارچ                        1,223,600 تومان
  چیز برگر اوکلاهاما                            1,216,500 تومان
  چیز برگر با سس قارچ و خامه                    1,215,500 تومان

Visible burger menu names include (the list must be reconciled against
the complete live menu before launch):

-   چیزبرگر سوئیسی با قارچ
-   چیزبرگر سوئیسی با قارچ دوبل
-   چیزبرگر آل امریکن
-   دبل آل امریکن
-   چیزبرگر ایتالیایی
-   دبل چیزبرگر ایتالیایی
-   هالوپینو بیکن بان
-   دبل هالوپینو بیکن بان
-   همبرگر
-   دبل برگر
-   چیز برگر
-   دبل چیز برگر
-   چیز برگر با سس قارچ و خامه
-   دبل چیز برگر با سس قارچ و خامه
-   چیز برگر اوکلاهاما
-   دبل چیز برگر اوکلاهاما
-   چیز برگر با بیکن
-   دبل چیز برگر با بیکن
-   چیز برگر با مربا بیکن
-   دبل چیز برگر با مربا بیکن
-   چیز برگر با مربا توت فرنگی و کره بادام زمینی
-   دبل چیز برگر با مربا توت فرنگی و کره بادام زمینی

Visible drink options include canned soft drinks (including Coca-Cola
Zero and Sprite) and small bottled water. Verify all sizes, variants,
availability, and prices from the live source.

------------------------------------------------------------------------

## 2. Technology Stack

Use the following stack unless a technical limitation is documented and
approved:

-   **Next.js App Router** --- application framework and routing.
-   **TypeScript** --- strict type safety.
-   **Tailwind CSS** --- styling and responsive layout.
-   **shadcn/ui** --- accessible primitives where useful; do not force
    it into bespoke cinematic UI.
-   **Three.js** --- 3D rendering.
-   **React Three Fiber** --- declarative Three.js integration.
-   **@react-three/drei** --- useful R3F helpers.
-   **GSAP + ScrollTrigger** --- master timeline and scroll-driven
    animation.
-   **Framer Motion** --- lightweight UI transitions, not a competing
    controller for the same 3D timeline.
-   **Zustand** --- only for genuinely shared client state.
-   **React Hook Form + Zod** --- only if forms are required.

Use compatible, stable package versions. Avoid unnecessary dependencies.
Document why each additional dependency is needed.

### Animation ownership

-   GSAP ScrollTrigger owns the main scroll narrative and 3D timeline.
-   Framer Motion may handle isolated UI transitions.
-   Do not let GSAP and Framer Motion animate the same property at the
    same time.
-   Keep animation timelines outside large page components and make them
    easy to clean up.

------------------------------------------------------------------------

## 3. Architecture Responsibilities

Each layer must have a clear responsibility.

### App / routing layer

-   Defines routes, layouts, metadata, and page composition.
-   Must not contain large 3D scene implementations or business logic.
-   Keep server and client component boundaries intentional.

### Feature layer

-   Groups code by user-facing feature or scene.
-   Owns feature-specific components, hooks, types, and data adapters.
-   Must not duplicate shared functionality.

### UI component layer

-   Contains reusable, presentation-focused components.
-   Receives data and callbacks through typed props.
-   Avoids direct access to unrelated feature state.

### 3D layer

-   Owns scene composition, models, cameras, lights, materials,
    environment, and 3D interactions.
-   Keeps each scene and model component focused.
-   Must not contain menu fetching or unrelated page logic.

### Animation layer

-   Owns GSAP timelines, ScrollTrigger setup, animation constants, and
    lifecycle cleanup.
-   Separates animation configuration from JSX.
-   Must support refresh, resize, route changes, and component
    unmounting safely.

### Data layer

-   Owns menu types, menu data, source adapters, formatting, and
    validation.
-   UI components must not scrape Snappfood directly.
-   Never depend on undocumented private endpoints without explicit
    approval.

### Shared utilities

-   Contains small, generic helpers only.
-   Avoid turning `utils` into a dumping ground.

------------------------------------------------------------------------

## 4. Recommended Project Structure

Use a feature-oriented structure. Adjust only when implementation
reveals a concrete reason.

``` text
bun-buddies/
├── public/
│   ├── models/
│   │   ├── burger/
│   │   └── kitchen/
│   ├── textures/
│   ├── images/
│   ├── videos/
│   ├── audio/
│   └── fonts/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   └── loading.tsx
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── shared/
│   │
│   ├── features/
│   │   ├── hero/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   └── types/
│   │   ├── burger-experience/
│   │   │   ├── components/
│   │   │   ├── scenes/
│   │   │   ├── models/
│   │   │   ├── animations/
│   │   │   ├── hooks/
│   │   │   ├── constants/
│   │   │   └── types/
│   │   ├── kitchen/
│   │   │   ├── components/
│   │   │   ├── scenes/
│   │   │   ├── animations/
│   │   │   └── types/
│   │   ├── menu/
│   │   │   ├── components/
│   │   │   ├── data/
│   │   │   ├── services/
│   │   │   ├── hooks/
│   │   │   └── types/
│   │   └── ordering/
│   │       ├── components/
│   │       └── config/
│   │
│   ├── hooks/
│   ├── lib/
│   ├── store/
│   ├── types/
│   ├── constants/
│   └── styles/
│
├── docs/
│   ├── structure.md
│   ├── asset-inventory.md
│   ├── animation-storyboard.md
│   └── decisions/
│
├── tests/
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

The repository keeps `app/`, `components/`, `lib/` at the project root instead of `src/` (ADR-001 in `docs/decisions/001-architecture-decisions.md`). All other layer rules apply unchanged.

Do not create empty folders merely to match this tree. Create folders
when their responsibilities are implemented. Keep the root
`structure.md` as the canonical architecture document unless the
repository already has an established documentation convention.

------------------------------------------------------------------------

## 5. Reusable Component Requirements

Reusable components are mandatory. Do not create a single giant page or
scene component.

### Shared UI components

Examples:

-   `Button`
-   `Container`
-   `Section`
-   `SectionHeading`
-   `LoadingScreen`
-   `ProgressIndicator`
-   `MenuItemCard`
-   `Price`
-   `OrderButton`
-   `ResponsiveImage`
-   `ErrorFallback`

### 3D components

Examples:

-   `BurgerCanvas`
-   `BurgerScene`
-   `BurgerModel`
-   `BurgerIngredient`
-   `IngredientLabel`
-   `BurgerCamera`
-   `SceneLighting`
-   `SceneEnvironment`
-   `ExplodedBurgerScene`
-   `BurgerAssemblyScene`
-   `KitchenScene`
-   `MeatGrillScene`

### Animation modules

Examples:

-   `createBurgerTimeline`
-   `createExplodedBurgerTimeline`
-   `createKitchenTransition`
-   `createAssemblyTimeline`
-   `useScrollScene`
-   `useReducedMotion`

These are naming suggestions, not a requirement to create every file
immediately.

### Component rules

-   One component should have one clear responsibility.
-   Prefer composition over complicated conditional components.
-   Use typed props and explicit return types where they improve
    clarity.
-   Keep data separate from rendering.
-   Avoid duplicated markup and animation logic.
-   Do not pass large, unrelated prop collections through multiple
    levels.
-   Use a custom hook when it encapsulates meaningful reusable behavior.
-   Avoid premature abstraction: reuse real repeated patterns, not
    hypothetical ones.
-   Keep components small enough to understand and test.
-   Do not put all scenes, timelines, menu data, and page layout in
    `page.tsx`.

------------------------------------------------------------------------

## 6. Clean Code Standards

-   Enable and respect TypeScript strict mode.
-   Avoid `any`; use `unknown` and narrow types when necessary.
-   Use descriptive names for variables, functions, components, and
    files.
-   Keep functions focused and reasonably small.
-   Avoid deeply nested conditionals.
-   Avoid duplicated logic.
-   Avoid magic numbers; put animation timings, ingredient positions,
    and scene thresholds in named constants.
-   Avoid unnecessary comments. Explain intent and non-obvious
    decisions.
-   Remove unused imports, dead code, debug statements, and temporary
    assets.
-   Handle errors explicitly.
-   Do not suppress TypeScript or lint errors merely to make checks
    pass.
-   Do not use `@ts-ignore` unless there is a documented, justified
    reason.
-   Keep formatting and lint rules consistent.
-   Do not over-engineer simple requirements.

### Naming conventions

-   React components: `PascalCase`.
-   Hooks: `useSomething`.
-   Utilities and functions: `camelCase`.
-   Constants: descriptive names; use `UPPER_SNAKE_CASE` for true global
    constants.
-   Types and interfaces: descriptive `PascalCase` names.
-   Keep file names consistent with the repository's chosen convention.

------------------------------------------------------------------------

## 7. 3D Scene and Asset Architecture

### Burger model

Prefer a well-optimized GLB/GLTF model with independently addressable
meshes for:

-   Top bun.
-   Lettuce.
-   Tomato.
-   Cheese.
-   Beef patty.
-   Sauce and optional toppings.
-   Bottom bun.

Do not assume that a single flattened burger mesh can support a
convincing exploded animation. Verify that the model's parts are
separate and correctly named.

### Scroll story

Create one coordinated master scroll timeline with scene segments such
as:

1.  Complete burger hero.
2.  Burger separation.
3.  Ingredient emphasis / beef focus.
4.  Kitchen and grill sequence.
5.  Burger reassembly.
6.  Final product and ordering call to action.

Store timeline positions, ingredient offsets, camera positions, and
animation durations in named configuration files. Tune these values
after testing with the real model.

### Scene transitions

-   Use deliberate camera movement, lighting changes, depth, and
    compositing where appropriate.
-   Avoid abrupt scene swaps.
-   Keep transitions reversible when the visitor scrolls upward.
-   Ensure ScrollTrigger instances are refreshed and cleaned up
    correctly.
-   Avoid creating duplicate ScrollTriggers during React re-renders or
    development Strict Mode.

### Kitchen scene

Use a dedicated scene or cinematic media sequence for the grill and meat
close-ups. Choose real-time 3D, rendered video, or a hybrid approach
based on visual quality and performance.

Do not promise physically realistic smoke, sizzling, or cooking
simulation unless the selected assets and implementation actually
provide it.

### Asset rules

-   Prefer optimized GLB/GLTF for 3D models.
-   Compress textures and use appropriate resolutions.
-   Use modern image formats where supported.
-   Use locally stored assets for critical visuals where possible.
-   Track source, license, attribution requirements, dimensions, and
    optimization status in `docs/asset-inventory.md`.
-   Do not use unlicensed copyrighted assets.
-   Do not leave placeholder URLs or broken asset references in
    production.
-   Include fallback imagery or video if WebGL is unavailable.

------------------------------------------------------------------------

## 8. Menu Data and Price Management

The menu must be driven by structured data.

Suggested type:

``` ts
export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  category: string;
  price: number | null;
  currency: "IRR" | "IRT";
  image?: string;
  isAvailable?: boolean;
  sourceUrl?: string;
  lastVerifiedAt?: string;
};
```

Requirements:

-   Keep menu data in a dedicated data module or a CMS/API adapter.
-   Do not embed menu records directly inside `MenuItemCard`.
-   Store numeric prices, not formatted price strings.
-   Format currency through one shared formatter.
-   Confirm whether the source value is rial or toman before storing it.
-   Never multiply or divide prices without verifying the source
    currency.
-   Preserve Persian text accurately.
-   Do not infer missing product prices.
-   Add a source and verification date for menu data.
-   Handle missing descriptions, images, and prices gracefully.
-   Make future menu updates possible without rewriting UI components.

------------------------------------------------------------------------

## 9. Responsive Design, Accessibility, and Reduced Motion

### Responsive behavior

-   Desktop: full cinematic 3D experience.
-   Tablet: adapt camera framing, layout, and model complexity.
-   Mobile: reduce rendering cost and simplify animation while
    preserving the story.
-   Do not force a heavy desktop-quality WebGL scene on low-powered
    mobile devices.
-   Keep menu and ordering information accessible even if 3D fails.

### Accessibility

-   Use semantic HTML.
-   Provide keyboard-accessible navigation and controls.
-   Maintain readable contrast.
-   Provide meaningful alternative text for informative images.
-   Do not communicate essential information through animation alone.
-   Respect `prefers-reduced-motion`.
-   Provide a reduced-motion experience that presents the story without
    demanding scroll-controlled 3D movement.

------------------------------------------------------------------------

## 10. Performance Requirements

-   Keep the initial page load lightweight.
-   Lazy-load heavy 3D scenes and non-critical media.
-   Show a polished loading state while models load.
-   Use compressed models and textures.
-   Avoid unnecessary React state updates during every animation frame.
-   Avoid React re-renders for values that can be updated efficiently
    within the Three.js/GSAP layer.
-   Use appropriate renderer settings and device-aware quality levels.
-   Pause or reduce rendering when the scene is not visible, where
    appropriate.
-   Clean up geometries, materials, textures, event listeners, and
    animation instances.
-   Test real performance on mobile devices, not only desktop emulation.
-   Set and measure performance budgets before final optimization.

------------------------------------------------------------------------

## 11. State Management

-   Prefer local component state for local UI concerns.
-   Use Zustand only for state that must be shared across distant
    components.
-   Do not store every frame's animation values in React state or
    Zustand.
-   Keep the GSAP timeline as the owner of continuous animation
    progress.
-   Keep menu data separate from transient animation state.
-   Avoid introducing a global store without a demonstrated need.

------------------------------------------------------------------------

## 12. Security and Configuration

-   Never expose secrets, API keys, or private credentials in
    client-side code.
-   Use environment variables for private configuration.
-   Keep `.env` files out of Git; commit only `.env.example` with
    placeholder values.
-   Validate and sanitize externally sourced data before using it.
-   Do not execute untrusted content.
-   Avoid unnecessary third-party scripts.
-   Use secure, maintained dependencies.
-   Review dependency vulnerabilities.
-   Do not build scraping or automation against Snappfood in a way that
    violates its terms or access controls. If reliable menu
    synchronization is needed, use an authorized integration or manually
    verified data.
-   Do not claim that an external order has succeeded; the ordering CTA
    only navigates to the configured destination.

------------------------------------------------------------------------

## 13. Testing and Quality Gates

Run appropriate checks throughout development, not only at the end.

### Required checks

-   TypeScript: `npx tsc --noEmit`
-   Lint: use the repository's configured lint command.
-   Production build: `npm run build`
-   Unit tests for meaningful utilities and data formatting.
-   Component tests for critical reusable UI where a test setup exists.
-   Browser tests for the complete scroll journey when practical.
-   Manual checks for 3D rendering, responsive behavior, and reduced
    motion.

### Scenario tests

-   Burger model loads successfully.
-   Missing or failed model produces a graceful fallback.
-   Scrolling down plays the story in the correct order.
-   Scrolling upward reverses the story correctly.
-   Resizing does not break camera framing or ScrollTrigger positions.
-   Re-entering the page does not duplicate animation timelines.
-   Mobile experience remains usable.
-   Reduced-motion mode remains understandable.
-   Menu prices and currency labels are correct.
-   Ordering CTA opens the configured external destination.
-   No console errors or broken assets remain.

Do not report a test as passed unless it was actually run.

------------------------------------------------------------------------

## 14. Freebuff Review Checklist

Use Freebuff as an additional architecture and code-quality review tool
when available.

Review at meaningful milestones:

-   Architecture and separation of concerns.
-   Reusable component quality.
-   Clean code and maintainability.
-   TypeScript correctness.
-   Security issues.
-   Dependency risks.
-   Performance and rendering concerns.
-   Duplicated code.
-   Unnecessary complexity.
-   Accessibility concerns.

For each finding:

1.  Read and understand the finding.
2.  Determine whether it applies to this project.
3.  Fix valid issues.
4.  Avoid blindly applying recommendations that damage the architecture.
5.  Re-run relevant tests.
6.  Record important unresolved findings and reasons.

Never claim that Freebuff has been run or passed unless it was actually
executed.

------------------------------------------------------------------------

## 15. Git Workflow --- Commit and Push Rules

Git discipline is mandatory.

### Commit

-   Commit after every meaningful, complete, tested unit of work.
-   Commit documentation changes when a meaningful document is
    completed.
-   Commit each completed phase when its tests and review pass.
-   Use small, focused commits.
-   Write descriptive commit messages, for example:
    -   `docs: define Bun Buddies project architecture`
    -   `chore: initialize Next.js application`
    -   `feat: add reusable burger scene components`
    -   `feat: implement scroll-driven exploded burger`
    -   `feat: add cinematic kitchen scene`
    -   `feat: implement burger reassembly sequence`
    -   `perf: optimize 3D assets and rendering`
    -   `fix: correct mobile scene transitions`

### Push

-   Push completed commits to the configured remote branch when
    authentication and remote configuration are available.
-   Before pushing, inspect the current branch, working tree, and
    upstream configuration.
-   Do not push unfinished, untested, or known-broken work.
-   If push fails, report the exact reason and leave local commits
    intact.
-   Never change remote configuration or publish to an unexpected branch
    without approval.

### Strict prohibition: no force operations

**NEVER use force.**

-   Never run `git push --force`.
-   Never run `git push -f`.
-   Never use force-push variants such as `--force-with-lease`.
-   Never use destructive Git commands to overwrite remote or local
    history.
-   Never reset, rewrite, or discard user work to make a push succeed.
-   Never use `git clean -fd` or destructive cleanup without explicit
    approval.
-   If a push is rejected because the remote has new commits, stop.
    Fetch and inspect the differences, integrate safely with a merge or
    another non-destructive approach, run tests again, and ask for
    approval if conflict resolution or history changes are needed.
-   Preserve all existing user changes. Do not overwrite unrelated work.

Before any commit, inspect `git status` and review the staged diff.
Stage only files related to the completed task.

------------------------------------------------------------------------

## 16. Development Phases and Approval Workflow

The project must be implemented in separate phases. Do not start the
next phase until the current phase is complete, tested, reviewed,
committed where appropriate, and explicitly approved by the user.

### Phase 1 --- Discovery and Architecture

-   Inspect the repository and existing code before changing anything.
-   Confirm project constraints and existing conventions.
-   Create this `structure.md` as the architecture source of truth.
-   Create an initial project plan and scene storyboard.
-   Identify required 3D models, kitchen media, fonts, and menu assets.
-   Identify menu data that needs manual verification.
-   Define the component and animation boundaries.

**Exit criteria:** Architecture and asset plan are documented and
reviewed. No application implementation begins before approval.

### Phase 2 --- Project Foundation

-   Initialize or inspect Next.js configuration.
-   Configure TypeScript, styling, fonts, metadata, and global layout.
-   Create shared layout and UI foundations.
-   Establish linting and testing commands.
-   Confirm the project builds.

**Exit criteria:** Clean project foundation, successful checks, user
approval.

### Phase 3 --- Asset Pipeline and Burger Model

-   Acquire or create the burger model.
-   Verify separate ingredient meshes.
-   Prepare materials, textures, lighting, and camera.
-   Add loading and fallback states.
-   Document assets and licenses.

**Exit criteria:** Burger model renders correctly and all ingredient
parts can be controlled independently.

### Phase 4 --- Complete Burger Hero

-   Build the opening hero scene.
-   Add camera and lighting polish.
-   Add introductory typography and scroll guidance.
-   Test desktop and mobile framing.

**Exit criteria:** Opening scene is visually approved and responsive.

### Phase 5 --- Exploded Burger Scroll Experience

-   Build the master GSAP/ScrollTrigger timeline.
-   Animate ingredient separation.
-   Add camera movement and ingredient focus.
-   Support reverse scrolling, refresh, and resize.
-   Test for timeline duplication and scroll jank.

**Exit criteria:** The exploded sequence works reliably in both scroll
directions.

### Phase 6 --- Cinematic Kitchen and Meat Scene

-   Build or integrate the kitchen/grill scene.
-   Add meat close-ups and cinematic transitions.
-   Add smoke, steam, lighting, and visual effects using suitable
    assets/techniques.
-   Optimize media and scene loading.

**Exit criteria:** The kitchen sequence transitions smoothly and
performs acceptably.

### Phase 7 --- Burger Reassembly and Final CTA

-   Animate ingredients back into the complete burger.
-   Build final product presentation.
-   Add menu highlights and ordering CTA.
-   Verify ordering destination.

**Exit criteria:** The complete storytelling journey works from
beginning to end.

### Phase 8 --- Menu and Restaurant Content

-   Verify the full live menu against the Snappfood source.
-   Confirm names, descriptions, categories, prices, and currency.
-   Add structured menu data.
-   Build reusable menu presentation components.
-   Test missing data and formatting.

**Exit criteria:** All published menu information is verified and
accurate.

### Phase 9 --- Responsive, Accessibility, and Performance

-   Optimize desktop, tablet, and mobile.
-   Implement reduced-motion behavior.
-   Test keyboard access and contrast.
-   Optimize 3D models, textures, and loading.
-   Measure and address performance issues.

**Exit criteria:** Responsive and accessibility checks pass; performance
issues are documented and addressed.

### Phase 10 --- Final QA and Release Preparation

-   Run all automated checks.
-   Test the full browser journey.
-   Review console errors and network failures.
-   Run Freebuff review when available.
-   Resolve valid findings.
-   Review Git diff and repository status.
-   Commit and push safely, without force.
-   Update README and project documentation.

**Exit criteria:** Production build succeeds, critical flows work,
remaining issues are documented, and user approves release readiness.

### Mandatory phase procedure

At the end of every phase:

1.  Summarize what was implemented.
2.  List files created or changed.
3.  Report tests actually executed and their results.
4.  Report Freebuff findings if Freebuff was actually run.
5.  List known issues and deferred work.
6.  Review the Git diff.
7.  Create a focused commit if the phase is complete and tested.
8.  Push safely if the remote is configured and the user-approved
    workflow permits it.
9.  Stop and ask the user for approval before proceeding.

Do not silently continue to the next phase.

------------------------------------------------------------------------

## 17. Documentation Maintenance

Keep these documents current:

-   `structure.md` --- architecture, rules, phases, and quality gates.
-   `README.md` --- setup, development, environment variables, and run
    instructions.
-   `docs/asset-inventory.md` --- asset source, license, dimensions,
    format, and optimization status.
-   `docs/animation-storyboard.md` --- scene order, scroll segments,
    transitions, and animation ownership.
-   `docs/decisions/` --- important architectural decisions and their
    rationale.

Do not leave documentation describing an architecture that the code no
longer follows.

------------------------------------------------------------------------

## 18. Definition of Done

A task or phase is complete only when:

-   Its scope is implemented.
-   Code follows the architecture and clean-code rules.
-   Components are reusable where reuse is justified.
-   No unrelated files or user changes were overwritten.
-   Relevant tests and checks have been run.
-   Known issues are documented.
-   Documentation is updated where needed.
-   Git changes have been reviewed.
-   A meaningful commit has been created when appropriate.
-   Push has been handled safely when configured.
-   User approval has been requested before moving to the next phase.

------------------------------------------------------------------------

## 19. Instructions to the Development Agent

Before doing anything:

1.  Inspect the existing repository and its Git status.
2.  Read this document completely.
3.  Do not overwrite existing files or user work without inspecting
    them.
4.  Do not use force commands under any circumstances.
5.  Start with **Phase 1 only**.
6.  Create or update the architecture documentation and planning
    artifacts.
7.  Report the Phase 1 result and wait for explicit approval.

**The priority is not to generate the largest amount of code quickly.
The priority is to build a visually exceptional, technically sound,
maintainable Bun Buddies experience in controlled, verified phases.**
