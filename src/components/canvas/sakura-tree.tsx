'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface SakuraTreeProps {
  position: [number, number, number]
  scale?: number
}

export function SakuraTree({ position, scale = 1 }: SakuraTreeProps) {
  const groupRef = useRef<THREE.Group>(null)
  
  // Trunk material - brown bark (faded)
  const trunkMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: '#6B5A4D',
      roughness: 0.9,
      metalness: 0,
      transparent: true,
      opacity: 0.5,
    })
  }, [])
  
  // Sakura pink foliage material (more transparent/faded)
  const foliageMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: '#FFCDD6',
      roughness: 0.8,
      metalness: 0,
      transparent: true,
      opacity: 0.4,
    })
  }, [])
  
  // Darker pink for variation (faded)
  const foliageMaterial2 = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: '#FFB8C4',
      roughness: 0.8,
      metalness: 0,
      transparent: true,
      opacity: 0.35,
    })
  }, [])
  
  // Light pink for highlights (faded)
  const foliageMaterial3 = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: '#FFE4EA',
      roughness: 0.8,
      metalness: 0,
      transparent: true,
      opacity: 0.3,
    })
  }, [])
  
  // Gentle sway animation
  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.elapsedTime
      groupRef.current.rotation.z = Math.sin(t * 0.3) * 0.02
    }
  })

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Main trunk */}
      <mesh position={[0, 3, 0]} material={trunkMaterial} castShadow>
        <cylinderGeometry args={[0.3, 0.5, 6, 8]} />
      </mesh>
      
      {/* Branch 1 */}
      <mesh position={[-0.8, 5, 0.3]} rotation={[0, 0, -0.4]} material={trunkMaterial} castShadow>
        <cylinderGeometry args={[0.15, 0.2, 3, 6]} />
      </mesh>
      
      {/* Branch 2 */}
      <mesh position={[0.7, 5.5, -0.2]} rotation={[0, 0, 0.3]} material={trunkMaterial} castShadow>
        <cylinderGeometry args={[0.12, 0.18, 2.5, 6]} />
      </mesh>
      
      {/* Branch 3 */}
      <mesh position={[0.2, 4.5, 0.6]} rotation={[0.3, 0, 0.2]} material={trunkMaterial} castShadow>
        <cylinderGeometry args={[0.1, 0.15, 2, 6]} />
      </mesh>
      
      {/* Main foliage cluster - center */}
      <mesh position={[0, 7, 0]} material={foliageMaterial} castShadow receiveShadow>
        <sphereGeometry args={[3, 12, 12]} />
      </mesh>
      
      {/* Foliage cluster - left */}
      <mesh position={[-2, 6.5, 0.5]} material={foliageMaterial2} castShadow receiveShadow>
        <sphereGeometry args={[2, 10, 10]} />
      </mesh>
      
      {/* Foliage cluster - right */}
      <mesh position={[1.8, 7.2, -0.3]} material={foliageMaterial} castShadow receiveShadow>
        <sphereGeometry args={[2.2, 10, 10]} />
      </mesh>
      
      {/* Foliage cluster - front */}
      <mesh position={[0.5, 6, 2]} material={foliageMaterial3} castShadow receiveShadow>
        <sphereGeometry args={[1.8, 10, 10]} />
      </mesh>
      
      {/* Foliage cluster - back */}
      <mesh position={[-0.5, 6.8, -1.5]} material={foliageMaterial2} castShadow receiveShadow>
        <sphereGeometry args={[1.6, 10, 10]} />
      </mesh>
      
      {/* Top foliage */}
      <mesh position={[0, 8.5, 0]} material={foliageMaterial3} castShadow receiveShadow>
        <sphereGeometry args={[1.5, 10, 10]} />
      </mesh>
      
      {/* Additional clusters for fullness */}
      <mesh position={[-1.5, 8, 1]} material={foliageMaterial} castShadow receiveShadow>
        <sphereGeometry args={[1.3, 8, 8]} />
      </mesh>
      <mesh position={[1.2, 8, 0.8]} material={foliageMaterial2} castShadow receiveShadow>
        <sphereGeometry args={[1.4, 8, 8]} />
      </mesh>
    </group>
  )
}

// Group of sakura trees for easier placement
interface SakuraGroveProps {
  centerPosition: [number, number, number]
  count?: number
  radius?: number
}

export function SakuraGrove({ centerPosition, count = 5, radius = 15 }: SakuraGroveProps) {
  const trees = useMemo(() => {
    const result: { position: [number, number, number]; scale: number }[] = []
    
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5
      const r = radius * (0.6 + Math.random() * 0.4)
      const x = centerPosition[0] + Math.cos(angle) * r
      const z = centerPosition[2] + Math.sin(angle) * r
      const scale = 0.8 + Math.random() * 0.4
      
      result.push({
        position: [x, centerPosition[1], z],
        scale,
      })
    }
    
    return result
  }, [centerPosition, count, radius])

  return (
    <group>
      {trees.map((tree, i) => (
        <SakuraTree
          key={`sakura-${i}`}
          position={tree.position}
          scale={tree.scale}
        />
      ))}
    </group>
  )
}
