'use client'

import { useMemo } from 'react'
import { MeshStandardMaterial } from 'three'
import { ZoneBlock } from './zone-block'
import { ZoneLabel } from './zone-label'
import { cargoBuilding8, cargoBuilding7, zoneBoundaries } from '@/lib/warehouse-data'
import type { Zone } from '@/lib/types'
import type { ViewMode } from '@/lib/types'

type InteriorZonesProps = {
  viewMode: ViewMode
  onZoneSelect: (zone: Zone | null) => void
  selectedZoneId?: string
}

export function InteriorZones({ viewMode, onZoneSelect, selectedZoneId }: InteriorZonesProps) {
  const handleZoneClick = (zone: Zone) => {
    onZoneSelect(zone)
  }

  const handleZoneHover = (zone: Zone | null) => {
    // Hover handling can be extended here
  }

  return (
    <group>
      {/* Cargo Building 8 zones */}
      {cargoBuilding8.interior.zones.map((zone) => (
        <group key={zone.id}>
          <ZoneBlock
            zone={zone}
            buildingPosition={cargoBuilding8.position}
            viewMode={viewMode}
            isSelected={zone.id === selectedZoneId}
            onHover={handleZoneHover}
            onClick={handleZoneClick}
          />
          <ZoneLabel
            zone={zone}
            buildingPosition={cargoBuilding8.position}
            viewMode={viewMode}
          />
        </group>
      ))}
      
      {/* Cargo Building 7 zones */}
      {cargoBuilding7.interior.zones.map((zone) => (
        <group key={zone.id}>
          <ZoneBlock
            zone={zone}
            buildingPosition={cargoBuilding7.position}
            viewMode={viewMode}
            isSelected={zone.id === selectedZoneId}
            onHover={handleZoneHover}
            onClick={handleZoneClick}
          />
          <ZoneLabel
            zone={zone}
            buildingPosition={cargoBuilding7.position}
            viewMode={viewMode}
          />
        </group>
      ))}
      
      {/* Zone boundaries for Building 8 */}
      {viewMode === 'exterior' && (
        <ZoneBoundaries buildingPosition={cargoBuilding8.position} />
      )}
    </group>
  )
}

// エリア間の境界線を描画
function ZoneBoundaries({ buildingPosition }: { buildingPosition: [number, number, number] }) {
  const [bx, by, bz] = buildingPosition
  
  const boundaryMaterial = useMemo(() => {
    return new MeshStandardMaterial({
      color: '#E5E7EB', // 薄いグレー
      roughness: 0.5,
    })
  }, [])

  return (
    <group position={[bx, by + 0.7, bz]}>
      {zoneBoundaries.map((boundary) => {
        const segments = []
        for (let i = 0; i < boundary.points.length - 1; i++) {
          const [x1, z1] = boundary.points[i]
          const [x2, z2] = boundary.points[i + 1]
          
          const length = Math.sqrt((x2 - x1) ** 2 + (z2 - z1) ** 2)
          const angle = Math.atan2(z2 - z1, x2 - x1)
          const midX = (x1 + x2) / 2
          const midZ = (z1 + z2) / 2
          
          segments.push(
            <mesh
              key={`${boundary.id}-${i}`}
              position={[midX, 0, midZ]}
              rotation={[0, -angle + Math.PI / 2, 0]}
              material={boundaryMaterial}
            >
              <boxGeometry args={[boundary.width, 0.3, length + 0.5]} />
            </mesh>
          )
        }
        return <group key={boundary.id}>{segments}</group>
      })}
    </group>
  )
}
