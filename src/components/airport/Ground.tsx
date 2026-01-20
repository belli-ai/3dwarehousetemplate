'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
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
      {/* Base green ground plane */}
      <mesh position={[6, 0, -11]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[WORLD_WIDTH, WORLD_HEIGHT]} />
        <meshStandardMaterial color="#119F00" />
      </mesh>

      {/* Water */}
      <Water />
    </group>
  )
}

export const LAYOUT_DIMENSIONS = { width: WORLD_WIDTH, height: WORLD_HEIGHT }
