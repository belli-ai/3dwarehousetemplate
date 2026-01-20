'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Sky, Cloud, Float } from '@react-three/drei'
import { Suspense, createContext, useState, useContext, useRef, useMemo, useEffect } from 'react'
import * as THREE from 'three'
import { Ground } from './Ground'
import { Buildings, type BuildingData } from './Buildings'
import { Roads } from './Roads'
import { Runways } from './Runways'
import { Concrete } from './Concrete'
import { CargoTerminalMarkers } from './CargoMarkers'
import { AirportPlane } from './AirportPlane'

// Context for selected building state
type SelectedBuildingContextType = {
  selectedBuilding: BuildingData | null
  setSelectedBuilding: (building: BuildingData | null) => void
  hoveredBuilding: BuildingData | null
  setHoveredBuilding: (building: BuildingData | null) => void
}

export const SelectedBuildingContext = createContext<SelectedBuildingContextType>({
  selectedBuilding: null,
  setSelectedBuilding: () => {},
  hoveredBuilding: null,
  setHoveredBuilding: () => {},
})

export function useSelectedBuilding() {
  return useContext(SelectedBuildingContext)
}

// Context for camera state (for compass)
type CameraContextType = {
  cameraRotation: number // Rotation in radians (0 = North, PI/2 = East, etc.)
  setCameraRotation: (rotation: number) => void
}

export const CameraContext = createContext<CameraContextType>({
  cameraRotation: 0,
  setCameraRotation: () => {},
})

export function useCamera() {
  return useContext(CameraContext)
}

// Smoke particle effect for chimneys
function SmokeParticle({ position, delay = 0 }: { position: [number, number, number]; delay?: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const startTime = useRef(delay)

  useFrame((state) => {
    if (!meshRef.current) return
    const t = (state.clock.elapsedTime - startTime.current) % 4
    
    // Rise up and fade out
    meshRef.current.position.y = position[1] + t * 3
    meshRef.current.position.x = position[0] + Math.sin(t * 2 + delay) * 0.5
    meshRef.current.position.z = position[2] + Math.cos(t * 1.5 + delay) * 0.3
    
    // Scale up as it rises
    const scale = 0.5 + t * 0.8
    meshRef.current.scale.setScalar(scale)
    
    // Fade out
    const material = meshRef.current.material as THREE.MeshBasicMaterial
    material.opacity = Math.max(0, 0.6 - t * 0.15)
  })

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#d4d4d4" transparent opacity={0.6} depthWrite={false} />
    </mesh>
  )
}

// Smoke emitter group
function SmokeEmitter({ position }: { position: [number, number, number] }) {
  const particles = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => ({
      id: i,
      delay: i * 0.6,
    }))
  }, [])

  return (
    <group>
      {particles.map((p) => (
        <SmokeParticle key={p.id} position={position} delay={p.delay} />
      ))}
    </group>
  )
}

// Ambient floating particles (dust/pollen)
function AmbientParticles() {
  const count = 50
  const meshRef = useRef<THREE.InstancedMesh>(null)

  const particles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      position: [
        (Math.random() - 0.5) * 200,
        Math.random() * 30 + 5,
        (Math.random() - 0.5) * 130,
      ],
      speed: Math.random() * 0.5 + 0.2,
      offset: Math.random() * Math.PI * 2,
    }))
  }, [])

  useFrame((state) => {
    if (!meshRef.current) return
    const matrix = new THREE.Matrix4()
    
    particles.forEach((p, i) => {
      const t = state.clock.elapsedTime * p.speed + p.offset
      const x = p.position[0] + Math.sin(t) * 2
      const y = p.position[1] + Math.sin(t * 0.5) * 1
      const z = p.position[2] + Math.cos(t * 0.7) * 2
      
      matrix.setPosition(x, y, z)
      meshRef.current!.setMatrixAt(i, matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.15, 6, 6]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.4} />
    </instancedMesh>
  )
}

// Component to track camera rotation and log to console
function CameraTracker() {
  const { camera } = useThree()
  const lastLogTime = useRef(0)
  
  useFrame(() => {
    if (camera) {
      // Get camera's forward direction in world space
      const forward = new THREE.Vector3(0, 0, -1)
      forward.applyQuaternion(camera.quaternion)
      
      // Project to XZ plane (ignore Y)
      forward.y = 0
      forward.normalize()
      
      // Calculate angle: 0 = North (+Z), PI/2 = East (+X), PI = South (-Z), -PI/2 = West (-X)
      const angle = Math.atan2(forward.x, forward.z)
      const angleDeg = (angle * 180) / Math.PI
      
      // Determine cardinal direction
      let direction = ''
      if (angleDeg >= -22.5 && angleDeg < 22.5) direction = 'North (+Z)'
      else if (angleDeg >= 22.5 && angleDeg < 67.5) direction = 'Northeast'
      else if (angleDeg >= 67.5 && angleDeg < 112.5) direction = 'East (+X)'
      else if (angleDeg >= 112.5 && angleDeg < 157.5) direction = 'Southeast'
      else if (angleDeg >= 157.5 || angleDeg < -157.5) direction = 'South (-Z)'
      else if (angleDeg >= -157.5 && angleDeg < -112.5) direction = 'Southwest'
      else if (angleDeg >= -112.5 && angleDeg < -67.5) direction = 'West (-X)'
      else if (angleDeg >= -67.5 && angleDeg < -22.5) direction = 'Northwest'
      
      // Log only every 0.5 seconds to avoid spam
      const now = Date.now()
      if (now - lastLogTime.current > 500) {
        console.log(`Camera direction: ${direction} (${angleDeg.toFixed(1)}°) | Forward vector: X=${forward.x.toFixed(2)}, Z=${forward.z.toFixed(2)}`)
        lastLogTime.current = now
      }
    }
  })
  
  return null
}

// Component to track mouse position and log intersection coordinates when 'p' is pressed
function MouseTracker() {
  const { camera, raycaster, scene } = useThree()
  const pointerRef = useRef({ x: 0, y: 0 })
  const lastKeyPressTime = useRef(0)
  
  // Track mouse position
  useFrame((state) => {
    pointerRef.current.x = state.pointer.x
    pointerRef.current.y = state.pointer.y
  })
  
  // Listen for 'p' key press
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'p') {
        // Prevent default behavior
        event.preventDefault()
        
        // Throttle to avoid multiple logs from key repeat
        const now = Date.now()
        if (now - lastKeyPressTime.current < 200) return
        lastKeyPressTime.current = now
        
        // Update raycaster with current mouse position
        raycaster.setFromCamera(new THREE.Vector2(pointerRef.current.x, pointerRef.current.y), camera)
        
        // Find intersections with all objects in the scene
        const intersects = raycaster.intersectObjects(scene.children, true)
        
        if (intersects.length > 0) {
          const intersection = intersects[0]
          const point = intersection.point
          console.log(`Mouse intersection: X=${point.x.toFixed(2)}, Y=${point.y.toFixed(2)}, Z=${point.z.toFixed(2)}`)
        } else {
          console.log('No intersection found at mouse position')
        }
      }
    }
    
    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [camera, raycaster, scene])
  
  return null
}

// Animated plane component that moves between two points
function AnimatedPlane() {
  const groupRef = useRef<THREE.Group>(null)
  const startPoint = useMemo(() => new THREE.Vector3(-33.53, 0.04, 31.00), [])
  const endPoint = useMemo(() => new THREE.Vector3(54.85, 0.04, 31.00), [])
  const progressRef = useRef(0)
  const speed = 0.45 // units per second
  
  useFrame((state, delta) => {
    if (!groupRef.current) return
    
    // Calculate distance
    const distance = startPoint.distanceTo(endPoint)
    
    // Update progress (0 to 1)
    progressRef.current += (speed * delta) / distance
    if (progressRef.current > 1) {
      progressRef.current = 0 // Loop back to start
    }
    
    // Interpolate position
    const currentPos = new THREE.Vector3().lerpVectors(startPoint, endPoint, progressRef.current)
    groupRef.current.position.copy(currentPos)
    
    // Make plane look towards destination
    const direction = new THREE.Vector3().subVectors(endPoint, currentPos).normalize()
    if (direction.length() > 0) {
      groupRef.current.lookAt(currentPos.clone().add(direction))
    }
  })
  
  return (
    <group ref={groupRef} position={startPoint} scale={[0.35, 0.35, 0.35]}>
      {/* Main body - fuselage along Z axis (nose at +Z, tail at -Z) */}
      <mesh castShadow position={[0, 1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 10, 16]} />
        <meshStandardMaterial color="#e0e0e0" metalness={0.7} roughness={0.3} />
      </mesh>
      
      {/* Nose - cone at front (+Z) */}
      <mesh castShadow position={[0, 1.2, 5.6]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.4, 1.2, 16]} />
        <meshStandardMaterial color="#f0f0f0" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Main wings - extend along X axis */}
      <mesh castShadow position={[0, 1.2, 0]}>
        <boxGeometry args={[10, 0.12, 1.5]} />
        <meshStandardMaterial color="#d0d0d0" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Vertical tail fin */}
      <mesh castShadow position={[0, 2.0, -4.5]}>
        <boxGeometry args={[0.08, 1.2, 0.8]} />
        <meshStandardMaterial color="#e0e0e0" metalness={0.7} roughness={0.3} />
      </mesh>
      
      {/* Horizontal tail stabilizers */}
      <mesh castShadow position={[0, 1.3, -4.5]}>
        <boxGeometry args={[3.5, 0.08, 0.6]} />
        <meshStandardMaterial color="#d0d0d0" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Landing gear - front */}
      {/* Front strut */}
      <mesh castShadow position={[0, 0.6, 2.5]}>
        <boxGeometry args={[0.08, 0.9, 0.08]} />
        <meshStandardMaterial color="#555555" metalness={0.4} roughness={0.6} />
      </mesh>
      {/* Front wheel */}
      <mesh castShadow position={[0, 0.15, 2.5]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.12, 16]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.3} roughness={0.7} />
      </mesh>
      
      {/* Landing gear - rear left */}
      {/* Left strut */}
      <mesh castShadow position={[-0.8, 0.6, -0.5]}>
        <boxGeometry args={[0.08, 0.9, 0.08]} />
        <meshStandardMaterial color="#555555" metalness={0.4} roughness={0.6} />
      </mesh>
      {/* Left wheel */}
      <mesh castShadow position={[-0.8, 0.15, -0.5]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.25, 0.25, 0.15, 16]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.3} roughness={0.7} />
      </mesh>
      
      {/* Landing gear - rear right */}
      {/* Right strut */}
      <mesh castShadow position={[0.8, 0.6, -0.5]}>
        <boxGeometry args={[0.08, 0.9, 0.08]} />
        <meshStandardMaterial color="#555555" metalness={0.4} roughness={0.6} />
      </mesh>
      {/* Right wheel */}
      <mesh castShadow position={[0.8, 0.15, -0.5]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.25, 0.25, 0.15, 16]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.3} roughness={0.7} />
      </mesh>
    </group>
  )
}

function SceneContent() {
  return (
    <>
      {/* Camera positioned for a nice isometric-ish view */}
      <PerspectiveCamera makeDefault position={[80, 60, 100]} fov={45} />
      
      {/* Track camera rotation for compass */}
      <CameraTracker />
      
      {/* Track mouse position and log intersection coordinates */}
      <MouseTracker />

      {/* Orbit controls */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={40}
        maxDistance={200}
        maxPolarAngle={Math.PI / 2.2}
        target={[0, 0, 0]}
      />

      {/* Sky with warm sunset colors */}
      <Sky
        distance={450000}
        sunPosition={[100, 20, 100]}
        inclination={0.6}
        azimuth={0.25}
        turbidity={8}
        rayleigh={0.5}
        mieCoefficient={0.005}
        mieDirectionalG={0.8}
      />

      {/* Clouds for atmosphere */}
      <Cloud
        position={[-40, 50, -30]}
        speed={0.2}
        opacity={0.5}
        segments={20}
      />
      <Cloud
        position={[60, 55, 20]}
        speed={0.15}
        opacity={0.4}
        segments={15}
      />

      {/* Warm ambient light */}
      <ambientLight intensity={0.6} color="#ffeedd" />

      {/* Main sun light - warm and bright */}
      <directionalLight
        position={[80, 100, 60]}
        intensity={1.8}
        color="#fff4e6"
        castShadow
        shadow-mapSize-width={4096}
        shadow-mapSize-height={4096}
        shadow-camera-far={300}
        shadow-camera-left={-150}
        shadow-camera-right={150}
        shadow-camera-top={100}
        shadow-camera-bottom={-100}
        shadow-bias={-0.0001}
      />

      {/* Fill light from opposite side (sky bounce) */}
      <directionalLight
        position={[-50, 30, -40]}
        intensity={0.4}
        color="#87ceeb"
      />

      {/* Hemisphere light for natural outdoor feel */}
      <hemisphereLight
        color="#87ceeb"
        groundColor="#8b7355"
        intensity={0.5}
      />

      {/* Floating ambient particles */}
      <AmbientParticles />

      {/* Ground with stylized terrain */}
      <Ground />

      {/* Concrete areas (detected from layout image) */}
      <Concrete />

      {/* Runways (detected from layout image) */}
      <Runways />

      {/* Roads */}
      <Roads />

      {/* Buildings */}
      <Buildings />

      {/* Cargo Terminal Markers - matching Narita map */}
      <CargoTerminalMarkers />

      {/* Animated plane - ANA Cargo style */}
      <AirportPlane />

      {/* Soft fog for depth - very light for clean look */}
      <fog attach="fog" args={['#E8F4F8', 150, 300]} />
    </>
  )
}

export function Scene() {
  const [selectedBuilding, setSelectedBuilding] = useState<BuildingData | null>(null)
  const [hoveredBuilding, setHoveredBuilding] = useState<BuildingData | null>(null)
  const [cameraRotation, setCameraRotation] = useState(0)

  return (
    <SelectedBuildingContext.Provider
      value={{
        selectedBuilding,
        setSelectedBuilding,
        hoveredBuilding,
        setHoveredBuilding,
      }}
    >
      <CameraContext.Provider
        value={{
          cameraRotation,
          setCameraRotation,
        }}
      >
      <Canvas
        shadows
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        style={{ background: '#E8F4F8' }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
      </CameraContext.Provider>
    </SelectedBuildingContext.Provider>
  )
}
