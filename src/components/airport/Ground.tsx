'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Grid } from '@react-three/drei'
import * as THREE from 'three'

// Ground dimensions - MUST MATCH Buildings.tsx exactly
const WORLD_WIDTH = 200
const WORLD_HEIGHT = 130

// Water
function Water() {
  const meshRef = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = -0.5 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })
  return (
    <mesh ref={meshRef} position={[0, -0.5, 85]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[250, 40]} />
      <meshStandardMaterial color="#5fa8d3" transparent opacity={0.85} />
    </mesh>
  )
}

export function Ground() {
  return (
    <group>
      {/* Grid - same as warehouse view */}
      <Grid
        renderOrder={-1}
        position={[6, 0, -11]}
        infiniteGrid
        cellSize={10}
        cellThickness={0.3}
        cellColor="#B0B0B0"
        sectionSize={50}
        sectionThickness={0.8}
        sectionColor="#808080"
        fadeDistance={500}
        fadeStrength={1.5}
      />

      {/* Clean white/light gray base ground plane */}
      <mesh position={[6, -0.1, -11]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[WORLD_WIDTH, WORLD_HEIGHT]} />
        <meshStandardMaterial 
          color="#F0F0F0" 
          metalness={0.1}
          roughness={0.9}
        />
      </mesh>

      {/* Water */}
      <Water />
    </group>
  )
}

export const LAYOUT_DIMENSIONS = { width: WORLD_WIDTH, height: WORLD_HEIGHT }
