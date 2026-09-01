# Anurag Kumar Mishra — 3D Portfolio

A personal 3D portfolio built with **React**, **TypeScript**, **Three.js**, **React Three Fiber**, and **GSAP**. Features animated page sections, a 3D character scene, custom cursor interactions, and smooth scroll-driven transitions.

🌐 **Live site:** [https://anuragkumarmishra2005.github.io/portfolio-/](https://anuragkumarmishra2005.github.io/portfolio-/)

![Portfolio Preview](public/images/preview1.png)

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started (Local)](#getting-started-local)
- [Available Scripts](#available-scripts)
- [Deployment — GitHub Pages](#deployment--github-pages)
- [GSAP License Note](#gsap-license-note)
- [Customization Guide](#customization-guide)
- [Troubleshooting](#troubleshooting)
- [License](#license)

---

## Features

- Responsive one-page portfolio layout with reusable section components
- 3D character scene rendering powered by React Three Fiber and Three.js
- GSAP-powered animations and transitions for interactive storytelling
- Custom cursor, hover interactions, and scroll-driven visual effects
- Organized component architecture with dedicated utilities and style modules
- Auto-deploys to GitHub Pages via GitHub Actions on every push to `main`

---

## Tech Stack

### Core
- React 18
- TypeScript
- Vite

### Animation and 3D
- GSAP + `@gsap/react`
- Three.js
- `@react-three/fiber`
- `@react-three/drei`
- `@react-three/postprocessing`
- `@react-three/cannon`
- `@react-three/rapier`

### Supporting Libraries
- `react-icons`
- `react-fast-marquee`
- `@vercel/analytics`

---

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml         # GitHub Actions — auto-deploy to GitHub Pages
├── public/                    # Static assets (images, 3D models, draco decoder)
│   ├── draco/
│   ├── images/
│   └── models/
├── src/
│   ├── assets/                # Local media/assets
│   ├── components/
│   │   ├── Character/         # 3D scene + character logic/utilities
│   │   ├── styles/            # Section/component CSS files
│   │   ├── About.tsx
│   │   ├── Career.tsx
│   │   ├── Contact.tsx
│   │   ├── Landing.tsx
│   │   ├── MainContainer.tsx  # Main page composition
│   │   ├── Navbar.tsx
│   │   ├── TechStack.tsx
│   │   ├── WhatIDo.tsx
│   │   └── Work.tsx
│   ├── context/               # Global providers (loading state, etc.)
│   ├── data/                  # Static data/content definitions
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

---

## Getting Started (Local)

### Prerequisites

- **Node.js** 18 or later — [nodejs.org](https://nodejs.org)
- **npm** 9 or later (bundled with Node.js)
- **Git** — [git-scm.com](https://git-scm.com)

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/anuragkumarmishra2005/portfolio-.git
   cd portfolio-
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the local development server:**

   ```bash
   npm run dev
   ```

4. Open the URL shown in the terminal (typically `http://localhost:5173`).

> **Note:** The dev server sets `base: "/"` by default, so all asset paths resolve correctly locally. The GitHub Pages `base` is only applied during `npm run build`.

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server (host-exposed) |
| `npm run build` | Type-check + build production bundle to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## Deployment — GitHub Pages

This project is configured to deploy automatically via **GitHub Actions** every time you push to the `main` branch.

### How It Works

1. The workflow (`.github/workflows/deploy.yml`) triggers on push to `main`.
2. It installs dependencies, runs `npm run build`, and uploads `dist/` to GitHub Pages.
3. GitHub serves the site at `https://anuragkumarmishra2005.github.io/portfolio-/`.

### First-Time Setup (One-Time Only)

You only need to do this once to enable GitHub Pages for the repository:

1. Go to your repository on GitHub: **https://github.com/anuragkumarmishra2005/portfolio-**
2. Navigate to **Settings → Pages**
3. Under **Build and deployment → Source**, select **GitHub Actions**
4. Click **Save**

After that, every push to `main` will trigger an automatic deployment.

### Manual Deployment (if needed)

```bash
npm run build
# Then push — the GitHub Actions workflow handles the rest automatically.
```

---

## GSAP License Note

This project uses the standard `gsap` package, including bonus plugins now available in the core package.

- Install dependencies with `npm install`.
- If migrating from older setups, remove `gsap-trial` from your project.

Read official installation guidance here: [GSAP Installation Docs](https://gsap.com/docs/v3/Installation/)

---

## Customization Guide

You can adapt this portfolio to your own profile by updating the following areas:

- **Content sections:** Edit files in `src/components/` such as `About.tsx`, `Career.tsx`, `WhatIDo.tsx`, and `Work.tsx`
- **Data source:** Update static values in files under `src/data/`
- **Styling:** Modify component styles in `src/components/styles/` and global styles in `src/index.css` / `src/App.css`
- **3D scene behavior:** Adjust scene logic in `src/components/Character/` and related utilities
- **Animations:** Tweak GSAP utilities under `src/components/utils/`

---

## Troubleshooting

- **Blank screen in development**  
  Check browser console for module import errors and verify all dependencies are installed.

- **3D performance issues on low-end devices**  
  Reduce scene complexity and post-processing effects in the character/scene utilities.

- **GSAP plugin errors**  
  Ensure you have the correct plugin package and license configuration for your target environment.

- **TypeScript build failures**  
  Run `npm run build` and address reported type errors before deploying.

- **404 on GitHub Pages after deploy**  
  Make sure GitHub Pages Source is set to **GitHub Actions** (not "Deploy from branch") in Settings → Pages.

---

## License

This project is open source and available under the [MIT License](LICENSE).
