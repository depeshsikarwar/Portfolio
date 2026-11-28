# Depesh Sikarwar — Interactive 3D Developer Portfolio

A minimal, high-performance interactive 3D developer portfolio built with React, TypeScript, Three.js (React Three Fiber), GSAP ScrollTrigger, and Tailwind CSS.

Its signature centerpiece is a **precision-engineered 3D modular computing core** that begins fully assembled in the hero section, progressively disassembles into its internal layers along X, Y, and Z axes as you scroll down, and deterministically reconstructs itself when scrolling back up.

## Features

- **Scroll-Driven 3D Exploded Core**: Deterministic, reversible disassembly/reconstruction driven by GSAP ScrollTrigger with zero per-frame React re-renders.
- **WebGL & Reduced-Motion Fallbacks**: Graceful SVG engineering blueprint fallback when WebGL is unavailable, adaptive DPR, tab-visibility frame throttling, and full `prefers-reduced-motion` support.
- **Centralized Configuration**: Update personal details, projects, skills, achievements, and open-source contributions from `src/config/`.
- **Accessible Native Overlays**: Project detail modals and `Cmd/Ctrl + K` Command Palette built on the native `<dialog>` element.
- **GitHub Integration**: Live public repository count fetched from the GitHub API with `localStorage` caching and graceful static fallback.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide React
- **3D**: Three.js, React Three Fiber, Drei
- **Animation**: GSAP + ScrollTrigger

## Local Development

```bash
npm install
npm run dev
```

Type-check and build for production:

```bash
npm run typecheck
npm run build
npm run preview
```

## Customization

All portfolio data lives in `src/config/`:

- `src/config/portfolio.ts` — Name, headline, bio, social links, education, and timeline.
- `src/config/skills.ts` — Skill categories and items.
- `src/config/projects.ts` — Featured projects, stack, features, and demo/repo URLs.
- `src/config/achievements.ts` — Competitive programming highlights and platform links.
- `src/config/opensource.ts` — Verified pull requests and open-source repositories.

See [docs/customization.md](docs/customization.md) and [docs/deployment.md](docs/deployment.md) for detailed instructions.

## Deployment (Vercel)

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

`vercel.json` is preconfigured for SPA routing.

## License

MIT — see [LICENSE](LICENSE).
