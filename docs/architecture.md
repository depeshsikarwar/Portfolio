# Architecture Overview

## Directory Structure

- `src/app/` — Root application shell (`App.tsx`) integrating lazy-loaded 3D canvas, navigation, sections, and command palette.
- `src/config/` — Centralized data modules (`portfolio.ts`, `skills.ts`, `projects.ts`, `achievements.ts`, `opensource.ts`).
- `src/scenes/` — Three.js / React Three Fiber 3D core (`PrecisionCore.tsx`), canvas wrapper (`CoreCanvas.tsx`), SVG fallback (`CoreFallback.tsx`), and deterministic scroll math (`coreConfig.ts`).
- `src/hooks/` — `useScrollProgress` (GSAP ScrollTrigger ref), `useReducedMotion`, and `useWebGLSupport`.
- `src/components/` — Modular UI sections and accessible native `<dialog>` overlays.

## 3D Scroll Synchronization

`useScrollProgress` binds a GSAP `ScrollTrigger` across `document.documentElement` and writes normalized progress (`0..1`) into a mutable ref. `PrecisionCore` reads that ref inside `useFrame`, applying `THREE.MathUtils.damp` and pure-function layer offsets (`computeExplosionFactor`, `computeInspectionTilt`), ensuring zero React re-renders during scroll and exact reconstruction when scrolling back up.
