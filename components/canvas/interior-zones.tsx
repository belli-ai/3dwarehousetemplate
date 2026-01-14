'use client'

import { ZoneBlock } from './zone-block'
import { ZoneLabel } from './zone-label'
import { cargoBuilding8, cargoBuilding7 } from '@/lib/warehouse-data'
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
    </group>
  )
}
