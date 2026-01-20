'use client'

/**
 * Main Application Page - Rachata Design Theme with Full Kousuke Functionality
 * Beautiful Rachata UI + Complete Kousuke warehouse features
 */

import { NavigationBar } from '@/components/ui/NavigationBar'
import { WarehouseProvider } from '@/lib/contexts/warehouse-context'
import { WarehouseScene } from '@/components/canvas/warehouse-scene'
import { WarehouseControls } from '@/components/ui/warehouse-controls'
import { WarehouseLegend } from '@/components/ui/warehouse-legend'
import { ZoneInfoPanel } from '@/components/ui/zone-info-panel'

export default function HomePage() {
  return (
    <WarehouseProvider>
      <main className="relative w-full min-h-screen overflow-hidden">
        {/* Rachata Navigation Bar */}
        <NavigationBar />
        
        {/* 3D Warehouse Scene - Full screen below navigation */}
        <div className="absolute inset-0 pt-28 z-0">
          <WarehouseScene />
        </div>
        
        {/* Kousuke's UI Controls Overlay */}
        <div className="absolute inset-0 pt-28 z-10 pointer-events-none">
          {/* Warehouse Controls - Top Right (View modes, alerts) */}
          <div className="absolute top-4 right-4 pointer-events-auto">
            <WarehouseControls />
          </div>
          
          {/* Legend - Bottom Left */}
          <div className="absolute bottom-4 left-4 pointer-events-auto">
            <WarehouseLegend />
          </div>
          
          {/* Zone Info Panel - Bottom Right (Shows details when clicking zones) */}
          <div className="absolute bottom-4 right-4 pointer-events-auto">
            <ZoneInfoPanel />
          </div>
        </div>
      </main>
    </WarehouseProvider>
  )
}
