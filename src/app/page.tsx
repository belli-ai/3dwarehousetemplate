'use client'

/**
 * Main Application Page - Rachata Design Theme with Full Functionality
 * Beautiful Rachata UI + Complete Warehouse (Kousuke) + Airport (Linus) features
 * All views have loading screens
 */

import { NavigationBar } from '@/components/ui/NavigationBar'
import { WarehouseProvider, useWarehouseContext } from '@/lib/contexts/warehouse-context'
import { WarehouseSceneWrapper } from '@/components/canvas/warehouse-scene-wrapper'
import { WarehouseControls } from '@/components/ui/warehouse-controls'
import { WarehouseLegend } from '@/components/ui/warehouse-legend'
import { ZoneInfoPanel } from '@/components/ui/zone-info-panel'
import { AirportScene } from '@/components/airport/AirportScene'
import { useEffect } from 'react'

function MainContent() {
  const { viewMode } = useWarehouseContext()
  
  // Listen for custom event from airport buildings to switch to warehouse view
  useEffect(() => {
    const handleSwitchToWarehouse = () => {
      console.log('Event received: Switching to warehouse view')
      viewMode.setExterior()
    }
    
    window.addEventListener('switchToWarehouse', handleSwitchToWarehouse)
    return () => window.removeEventListener('switchToWarehouse', handleSwitchToWarehouse)
  }, [viewMode])
  
  return (
    <>
      {/* Rachata Navigation Bar */}
      <NavigationBar />
      
      {/* Conditionally render Airport or Warehouse Scene */}
      <div className="absolute inset-0 pt-28 z-0">
        {viewMode.viewMode === 'airport' ? (
          <AirportScene />
        ) : (
          <WarehouseSceneWrapper />
        )}
      </div>
      
      {/* Kousuke's UI Controls - Only show in Warehouse views */}
      {viewMode.viewMode !== 'airport' && (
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
      )}
    </>
  )
}

export default function HomePage() {
  return (
    <WarehouseProvider>
      <main className="relative w-full min-h-screen overflow-hidden">
        <MainContent />
      </main>
    </WarehouseProvider>
  )
}
