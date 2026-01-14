# Contributing Guide

Welcome to the 3D Warehouse onboarding project! This guide will help you get set up and contributing quickly.

## 🏁 First Day Setup

### 1. Environment Setup

```bash
# Verify Node.js version (18+ required)
node --version

# Install pnpm if not present
npm install -g pnpm

# Clone your fork
git clone https://github.com/belli-ai/3d_warehouse.git
cd 3d_warehouse

# Install dependencies
pnpm install

# Start dev server
pnpm dev
```

### 2. Verify Everything Works

1. Open http://localhost:3000
2. You should see a basic 3D canvas
3. Try orbiting with mouse drag

### 3. Create Your Feature Branch

```bash
git checkout -b onboarding/your-name
```

---

## 🔄 Development Workflow

### Daily Flow

```bash
# Pull latest changes
git pull origin main

# Make changes...

# Stage and commit
git add .
git commit -m "feat: add cargo building model"

# Push to your branch
git push origin onboarding/your-name
```

### Commit Message Format

Use conventional commits:

| Prefix | Use For |
|--------|---------|
| `feat:` | New features |
| `fix:` | Bug fixes |
| `refactor:` | Code restructuring |
| `style:` | Formatting, no logic change |
| `docs:` | Documentation only |
| `perf:` | Performance improvements |

**Examples:**
```
feat: add warehouse building component
fix: correct lighting shadow mapping
refactor: extract cargo model to separate file
docs: add Three.js resource links
```

---

## 📐 Code Style

### File Organization

- **One component per file** — `Warehouse.tsx` contains only `<Warehouse />`
- **Group by feature** — All 3D components in `components/canvas/`
- **Keep files < 400 lines** — Split if larger

### TypeScript

```tsx
// ✅ Good: Explicit types
interface CargoProps {
  position: [number, number, number]
  type: 'container' | 'pallet' | 'uld'
  onClick?: () => void
}

// ❌ Bad: Any types
const Cargo = (props: any) => { ... }
```

### Three.js / R3F Patterns

```tsx
// ✅ Good: Use Drei helpers
import { Box, useTexture } from '@react-three/drei'

function Warehouse() {
  return <Box args={[10, 5, 8]} position={[0, 2.5, 0]} />
}

// ✅ Good: Memoize expensive calculations
const geometry = useMemo(() => new BoxGeometry(10, 5, 8), [])

// ✅ Good: Use refs for animations
const meshRef = useRef<Mesh>(null)
useFrame((state, delta) => {
  if (meshRef.current) {
    meshRef.current.rotation.y += delta * 0.5
  }
})
```

### Comments

```tsx
// ✅ Good: Explain WHY
// Using instancing here because we render 100+ cargo containers
// and individual meshes would tank performance
<Instances limit={200}>

// ❌ Bad: Explain WHAT (obvious from code)
// Create a box with width 10
<Box args={[10, 5, 8]} />
```

---

## 🧪 Testing Your Work

### Visual Testing

1. Test camera controls work smoothly
2. Check performance (aim for 60fps)
3. Verify on different screen sizes
4. Test with Stats component enabled

### Performance Checklist

- [ ] No jank when orbiting camera
- [ ] Draw calls reasonable (< 100 for basic scene)
- [ ] Textures not excessively large
- [ ] No memory leaks on component unmount

---

## 🆘 Getting Help

### Before Asking

1. Check the [README resources section](./README.md#-learning-resources)
2. Search existing issues/PRs
3. Try debugging with React DevTools + Three.js inspector

### When Asking

Include:
- What you're trying to do
- What you tried
- Error messages (if any)
- Screenshots/videos of the issue

### Where to Ask

- **#engineering** Slack channel
- Tag your onboarding buddy
- Create a GitHub issue for bugs

---

## ✅ PR Checklist

Before requesting review:

- [ ] Code follows style guidelines above
- [ ] No TypeScript errors (`pnpm tsc --noEmit`)
- [ ] No lint errors (`pnpm lint`)
- [ ] Tested in browser
- [ ] Added comments for non-obvious code
- [ ] Updated README if needed
- [ ] Screenshots/video attached to PR

---

Good luck and welcome to Belli AI! 🚀

