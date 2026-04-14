# Babit Shrestha — 3D Interactive Portfolio

A fully interactive 3D developer portfolio built with React, Three.js, and React Three Fiber.

## Features

- **6 navigable 3D zones**: About, Skills, Experience, Projects, Contact, and a hidden Secret Room
- **Third-person character controller**: WASD movement + mouse look (pointer lock)
- **Mini-game**: Collect 5 golden Data Cubes scattered across the map to unlock the Secret Room
- **HUD**: Zone name display, data cube counter, and controls cheatsheet
- **Minimap**: Real-time player position and zone labels
- **Loading screen**: Animated progress bar intro
- **Mobile fallback**: Static portfolio view for small screens
- **Post-processing**: Bloom glow effect via `@react-three/postprocessing`

## Controls

| Key | Action |
|-----|--------|
| W / ↑ | Move forward |
| S / ↓ | Move backward |
| A / ← | Strafe left |
| D / → | Strafe right |
| Mouse | Look around (click canvas to lock) |
| E | Interact with objects |

## Tech Stack

- [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Three.js](https://threejs.org/) via [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber)
- [@react-three/drei](https://github.com/pmndrs/drei) — helpers (Grid, Stars, Float, Text, …)
- [@react-three/postprocessing](https://github.com/pmndrs/react-postprocessing) — Bloom
- [Tailwind CSS](https://tailwindcss.com/) — UI styling
- [Framer Motion](https://www.framer.com/motion/) — animations
- [Zustand](https://github.com/pmndrs/zustand) — global state

## Getting Started

```bash
npm install
npm run dev      # development server
npm run build    # production build
npm run preview  # preview production build
```

## Portfolio Owner

**Babit Shrestha** — Software Engineer (SQL · ETL · Backend)  
📍 Kathmandu, Nepal  
🔗 [github.com/babeetstha](https://github.com/babeetstha)
