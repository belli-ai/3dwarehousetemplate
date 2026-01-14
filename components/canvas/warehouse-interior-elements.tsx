'use client'

import type { ReactNode } from 'react'
import { MetalShelving } from './metal-shelving'
import { CargoPallet } from './cargo-pallet'
import { ULDContainer } from './uld-container'
import { Forklift } from './forklift'
import { ConveyorBelt } from './conveyor-belt'
import type { ViewMode } from '@/lib/types'

type WarehouseInteriorElementsProps = {
  viewMode: ViewMode
  buildingPosition: [number, number, number]
  buildingSize: [number, number, number]
}

export function WarehouseInteriorElements({
  viewMode,
  buildingPosition,
  buildingSize,
}: WarehouseInteriorElementsProps) {
  // Only show in interior view
  if (viewMode !== 'interior') return null

  const [bx, , bz] = buildingPosition
  const [width, , depth] = buildingSize

  return (
    <group>
      {/* Metal shelving units - arranged in rows */}
      {generateShelvingRows(bx, bz, width, depth)}

      {/* Cargo pallets on floor */}
      {generateFloorPallets(bx, bz, width, depth)}

      {/* ULD containers */}
      {generateULDContainers(bx, bz, width, depth)}

      {/* Forklifts */}
      <Forklift 
        position={[bx - width / 4, 0.1, bz]} 
        rotation={[0, Math.PI / 6, 0]} 
      />
      <Forklift 
        position={[bx + width / 4, 0.1, bz - depth / 4]} 
        rotation={[0, -Math.PI / 4, 0]} 
      />

      {/* Conveyor belts */}
      <ConveyorBelt 
        position={[bx, 0.1, bz + depth / 4]} 
        length={width * 0.6}
        width={1.2}
        rotation={[0, Math.PI / 2, 0]}
      />
    </group>
  )
}

function generateShelvingRows(
  bx: number,
  bz: number,
  width: number,
  depth: number
): ReactNode {
  const shelves: ReactNode[] = []
  const rowSpacing = 8
  const shelfSpacing = 6
  const numRows = Math.floor(depth * 0.6 / rowSpacing)
  const numPerRow = Math.floor(width * 0.6 / shelfSpacing)

  for (let row = 0; row < numRows; row++) {
    const zPos = bz - depth * 0.3 + row * rowSpacing
    for (let i = 0; i < numPerRow; i++) {
      const xPos = bx - width * 0.3 + i * shelfSpacing
      shelves.push(
        <MetalShelving
          key={`shelf-${row}-${i}`}
          position={[xPos, 0, zPos]}
          levels={4}
          width={4}
          depth={1.5}
          withCargo={Math.random() > 0.2}
        />
      )
    }
  }

  return <>{shelves}</>
}

function generateFloorPallets(
  bx: number,
  bz: number,
  width: number,
  depth: number
): ReactNode {
  const pallets: ReactNode[] = []
  const palletPositions: [number, number][] = [
    // Receiving area
    [bx - width * 0.35, bz + depth * 0.3],
    [bx - width * 0.35 + 2, bz + depth * 0.3],
    [bx - width * 0.35 + 4, bz + depth * 0.3],
    // Dispatch area
    [bx + width * 0.35, bz + depth * 0.3],
    [bx + width * 0.35 - 2, bz + depth * 0.3],
    // Random floor pallets
    [bx - width * 0.1, bz - depth * 0.35],
    [bx + width * 0.1, bz - depth * 0.35],
    [bx, bz - depth * 0.2],
  ]

  palletPositions.forEach(([x, z], i) => {
    pallets.push(
      <CargoPallet
        key={`floor-pallet-${i}`}
        position={[x, 0.1, z]}
        scale={1}
        wrapped={Math.random() > 0.3}
      />
    )
  })

  return <>{pallets}</>
}

function generateULDContainers(
  bx: number,
  bz: number,
  width: number,
  depth: number
): ReactNode {
  const containers: ReactNode[] = []
  
  // LD3 containers in a row
  for (let i = 0; i < 4; i++) {
    containers.push(
      <ULDContainer
        key={`uld-ld3-${i}`}
        position={[bx - width * 0.4 + i * 3, 0.1, bz + depth * 0.35]}
        type="LD3"
      />
    )
  }

  // LD7 containers
  containers.push(
    <ULDContainer
      key="uld-ld7-1"
      position={[bx + width * 0.2, 0.1, bz + depth * 0.35]}
      type="LD7"
    />
  )
  containers.push(
    <ULDContainer
      key="uld-ld7-2"
      position={[bx + width * 0.35, 0.1, bz + depth * 0.35]}
      type="LD7"
    />
  )

  // PMC container
  containers.push(
    <ULDContainer
      key="uld-pmc-1"
      position={[bx + width * 0.3, 0.1, bz - depth * 0.4]}
      type="PMC"
    />
  )

  return <>{containers}</>
}
