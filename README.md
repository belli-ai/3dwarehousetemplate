# 3D Warehouse — Engineer Onboarding Project

> Build an interactive 3D cargo warehouse visualization using Three.js and Next.js

Welcome to Belli AI! This onboarding project will get you hands-on with our core tech stack while building something visual and satisfying.

## 🎯 Project Goal

Create an interactive 3D model of a **cargo warehouse terminal** — inspired by [Narita Airport's Air Cargo Terminal](https://www.narita-airport.jp/en/), one of the world's busiest air cargo hubs handling 60% of Japan's international air cargo.

By the end of this project, you'll have built:
- A 3D warehouse environment with cargo buildings, storage areas, and vehicle paths
- Interactive camera controls (orbit, pan, zoom)
- Clickable elements that display information panels
- Basic animations (cargo movement, door operations)

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [Next.js 14+](https://nextjs.org/) (App Router) |
| 3D Engine | [Three.js](https://threejs.org/) |
| React Bindings | [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) |
| 3D Helpers | [Drei](https://github.com/pmndrs/drei) |
| Styling | Tailwind CSS |
| Language | TypeScript |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (preferred) or npm
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/belli-ai/3d_warehouse.git
cd 3d_warehouse

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see your warehouse.

---

## 📁 Project Structure

```
3d_warehouse/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page (3D canvas)
│   └── globals.css         # Global styles
├── components/
│   ├── canvas/             # 3D scene components
│   │   ├── Scene.tsx       # Main Three.js scene
│   │   ├── Warehouse.tsx   # Warehouse building model
│   │   ├── Cargo.tsx       # Cargo/container models
│   │   ├── Ground.tsx      # Ground plane & grid
│   │   └── Lighting.tsx    # Scene lighting setup
│   └── ui/                 # 2D UI overlays
│       ├── InfoPanel.tsx   # Information display
│       └── Controls.tsx    # UI control buttons
├── lib/
│   └── three/              # Three.js utilities
├── public/
│   └── models/             # 3D model files (.glb, .gltf)
├── types/                  # TypeScript type definitions
└── dev_resources/          # Debug data, test artifacts (gitignored)
```

---

## 📋 Onboarding Tasks

Complete these milestones in order. Each builds on the previous.

### Milestone 1: Environment Setup ✅
- [ ] Fork & clone the repository
- [ ] Install dependencies and run dev server
- [ ] Verify the starter scene loads

### Milestone 2: Basic Scene
- [ ] Create a ground plane with grid
- [ ] Add ambient + directional lighting
- [ ] Implement OrbitControls for camera navigation
- [ ] Add a skybox or environment background

### Milestone 3: Warehouse Structure
- [ ] Model a basic warehouse building (box geometry)
- [ ] Add multiple cargo buildings (reference: Narita has 8+ cargo buildings)
- [ ] Create roadways/paths between buildings
- [ ] Add basic textures/materials

### Milestone 4: Cargo & Details
- [ ] Create cargo container models (ULDs - Unit Load Devices)
- [ ] Add forklifts or cargo vehicles
- [ ] Implement loading dock areas
- [ ] Add warehouse labels/signage

### Milestone 5: Interactivity
- [ ] Click-to-select buildings
- [ ] Display info panel on selection (building name, capacity, status)
- [ ] Highlight hovered objects
- [ ] Add camera focus animation on selection

### Milestone 6: Animation
- [ ] Animate cargo movement along paths
- [ ] Add warehouse door open/close animations
- [ ] Vehicle movement animations
- [ ] Day/night lighting cycle (stretch goal)

### Milestone 7: Polish
- [ ] Performance optimization (instancing, LOD)
- [ ] Mobile-responsive controls
- [ ] Loading states and progress indicator
- [ ] Final code cleanup and documentation

---

## 📚 Reference Material

### Narita Air Cargo Terminal
The reference for this project is **Narita International Airport's Cargo Terminal** — a world-class logistics hub:

- **Scale**: 8 major cargo buildings across the airport
- **Layout**: Export warehouses, import warehouses, bonded storage areas
- **Flow**: Cargo arrives → customs clearance → breakdown/sorting → domestic distribution
- **Capacity**: Handles ~2 million tons of cargo annually

Key areas to model:
1. **Cargo Buildings** — Large warehouse structures for storage
2. **Apron/Tarmac** — Aircraft loading/unloading zones  
3. **Landside Operations** — Truck docks, forklift areas
4. **Internal Roads** — Vehicle circulation paths

### Learning Resources

**Three.js**
- [Three.js Fundamentals](https://threejs.org/manual/#en/fundamentals)
- [Discover Three.js](https://discoverthreejs.com/)

**React Three Fiber**
- [R3F Documentation](https://docs.pmnd.rs/react-three-fiber)
- [Drei Helpers](https://github.com/pmndrs/drei)

**3D Modeling**
- [Blender (free)](https://www.blender.org/) — for creating custom models
- [Sketchfab](https://sketchfab.com/) — free 3D model downloads

---

## 🧪 Development Tips

### Performance
```tsx
// Use instancing for repeated objects (cargo containers)
import { Instances, Instance } from '@react-three/drei'

// Enable shadows selectively
<mesh castShadow receiveShadow={false}>
```

### Debugging
```tsx
// Add stats monitor
import { Stats } from '@react-three/drei'
<Stats />

// Use Leva for live parameter tweaking
import { useControls } from 'leva'
```

### File Size
- Keep 3D models under 5MB each
- Use `.glb` format (compressed GLTF)
- Compress textures to 1024x1024 or lower

---

## 🤝 Code Standards

Follow the [Belli AI coding standards](../):
- Keep files under 400 lines
- Use TypeScript strictly
- Comment intent, not just what code does
- Prefer simple solutions over clever ones

---

## 📝 Submission

When complete:
1. Ensure all milestones are checked off
2. Write a brief summary of your approach in `NOTES.md`
3. Create a PR with screenshots/video of your warehouse
4. Tag your onboarding buddy for review

---

## ❓ Questions?

Reach out in **#engineering** on Slack or ping your onboarding buddy.

Happy building! 🏗️

