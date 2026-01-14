'use client'

import { Html } from '@react-three/drei'
import type { Zone, ViewMode } from '@/lib/types'

type ZoneLabelProps = {
  zone: Zone
  buildingPosition: [number, number, number]
  viewMode: ViewMode
}

export function ZoneLabel({ zone, buildingPosition, viewMode }: ZoneLabelProps) {
  if (viewMode !== 'exterior') return null

  const [bx, by, bz] = buildingPosition
  const [x, , z] = zone.position
  
  const labelX = bx + x
  const labelY = by + 12
  const labelZ = bz + z

  const bgColor = zone.category === 'import' ? '#3D8B7A' : 
                  zone.category === 'export' ? '#4A8AC4' : 
                  '#6B7280'

  const isMainArea = zone.id === 'import-area' || zone.id === 'export-area'

  return (
    <group position={[labelX, labelY, labelZ]}>
      {/* 接続線 */}
      <mesh position={[0, -4, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 8, 4]} />
        <meshStandardMaterial color={bgColor} />
      </mesh>
      
      {/* ラベルカード - 1/2サイズ */}
      <Html
        center
        style={{ pointerEvents: 'none' }}
      >
        <div
          style={{
            backgroundColor: bgColor,
            color: 'white',
            padding: isMainArea ? '6px 14px' : '5px 10px',
            borderRadius: '4px',
            fontWeight: isMainArea ? 'bold' : '600',
            fontSize: isMainArea ? '12px' : '10px',
            whiteSpace: 'nowrap',
            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
            transform: 'skewX(-5deg)',
            minWidth: isMainArea ? '84px' : '66px',
            textAlign: 'center',
          }}
        >
          {zone.name}
        </div>
      </Html>
    </group>
  )
}

type AllZoneLabelsProps = {
  zones: Zone[]
  buildingPosition: [number, number, number]
  viewMode: ViewMode
}

export function AllZoneLabels({ zones, buildingPosition, viewMode }: AllZoneLabelsProps) {
  if (viewMode !== 'exterior') return null
  
  return (
    <>
      {zones.map((zone) => (
        <ZoneLabel
          key={zone.id}
          zone={zone}
          buildingPosition={buildingPosition}
          viewMode={viewMode}
        />
      ))}
    </>
  )
}
