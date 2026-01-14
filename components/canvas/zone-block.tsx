'use client'

import { useMemo, useState } from 'react'
import { MeshStandardMaterial } from 'three'
import type { Zone, ViewMode } from '@/lib/types'

type ZoneBlockProps = {
  zone: Zone
  buildingPosition: [number, number, number]
  viewMode: ViewMode
  isSelected: boolean
  onHover: (zone: Zone | null) => void
  onClick: (zone: Zone) => void
}

export function ZoneBlock({
  zone,
  buildingPosition,
  viewMode,
  isSelected,
  onHover,
  onClick,
}: ZoneBlockProps) {
  const [isHovered, setIsHovered] = useState(false)
  
  const isExterior = viewMode === 'exterior'

  // Create material for floor-style zone rendering
  const material = useMemo(() => {
    // 外観モードでは完全不透明で表示
    const opacity = isSelected ? 1.0 : isHovered ? 0.95 : 0.9
    
    return new MeshStandardMaterial({
      color: zone.color,
      transparent: false,
      opacity,
      roughness: 0.5,
      metalness: 0.0,
    })
  }, [zone.color, isSelected, isHovered])

  // Position relative to building
  const [x, y, z] = zone.position
  const [bx, by, bz] = buildingPosition
  const [zoneWidth, , zoneDepth] = zone.size

  // 床エリアとして表示 - 高さは0.3で固定（見やすいように）
  const displayHeight = 0.3

  const absolutePosition: [number, number, number] = [
    bx + x,
    by + 0.2, // 床から少し浮かせる
    bz + z,
  ]

  if (!isExterior) return null // 外観モードでのみ表示

  return (
    <mesh
      position={absolutePosition}
      material={material}
      receiveShadow
      onPointerEnter={() => {
        setIsHovered(true)
        onHover(zone)
        document.body.style.cursor = 'pointer'
      }}
      onPointerLeave={() => {
        setIsHovered(false)
        onHover(null)
        document.body.style.cursor = 'default'
      }}
      onClick={(e) => {
        e.stopPropagation()
        onClick(zone)
      }}
    >
      <boxGeometry args={[zoneWidth, displayHeight, zoneDepth]} />
    </mesh>
  )
}
