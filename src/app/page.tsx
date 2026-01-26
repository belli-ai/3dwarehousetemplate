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
import { QuickAccessButtons } from '@/components/ui/QuickAccessButtons'
import { UnifiedDetailPanel } from '@/components/ui/UnifiedDetailPanel'
import { DataStatsOverlay } from '@/components/ui/DataStatsOverlay'
import { FlightListPanel } from '@/components/ui/FlightListPanel'
import { TruckListPanel } from '@/components/ui/TruckListPanel'
import { ULDTrolleyListPanel } from '@/components/ui/ULDTrolleyListPanel'
import { LayoutEditor } from '@/components/layout/LayoutEditor'
import { useCargoFlightStore } from '@/lib/stores/useCargoFlightStore'
import { useTruckStore } from '@/lib/stores/truckStore'
import { useUnifiedCargoStore } from '@/lib/stores/unifiedCargoStore'
import { usePanelStore } from '@/lib/stores/panelStore'
import { useEffect } from 'react'

function MainContent() {
  const { viewMode } = useWarehouseContext()
  const { selectedFlight, selectFlight, flights } = useCargoFlightStore()
  const { selectedTruck, selectTruck, trucks } = useTruckStore()
  const { selectedTrolley, selectTrolley, trolleys } = useUnifiedCargoStore()
  const { currentPanel, closePanel, isOpen } = usePanelStore()

  // Get flight data for list panels
  const arrivalFlights = flights.filter(
    f => f.status === 'INBOUND' || f.status === 'ARRIVED' || f.status === 'UNLOADING'
  )
  const departureFlights = flights.filter(
    f => f.status === 'LOADING' || (f.status !== 'INBOUND' && f.status !== 'ARRIVED' && f.status !== 'UNLOADING' && f.status !== 'DEPARTED')
  )
  const activeTrucks = trucks.filter(t => t.status !== 'gone')
  const activeTrolleys = trolleys.filter(t => t.status !== 'gone')
  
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
      
      {/* Conditionally render Airport, Warehouse, or Layout Editor Scene */}
      <div className="absolute inset-0 pt-16 z-0">
        {viewMode.viewMode === 'airport' ? (
          <AirportScene />
        ) : viewMode.viewMode === 'layout' ? (
          <LayoutEditor />
        ) : (
          <WarehouseSceneWrapper />
        )}
      </div>

      {/* Quick Access Buttons - Hide in layout view */}
      {viewMode.viewMode !== 'layout' && <QuickAccessButtons />}

      {/* Data Stats Overlay - Live operational metrics - Hide in layout view */}
      {viewMode.viewMode !== 'layout' && <DataStatsOverlay />}

      {/* UNIFIED DETAIL PANEL - Shows flight, truck, or ULD details in one panel */}
      <UnifiedDetailPanel />

      {/* Flight List Panels */}
      {isOpen('flight-list-arrivals') && (
        <FlightListPanel
          title="Arrival Flights"
          flights={arrivalFlights}
          onClose={closePanel}
        />
      )}
      {isOpen('flight-list-departures') && (
        <FlightListPanel
          title="Departure Flights"
          flights={departureFlights}
          onClose={closePanel}
        />
      )}

      {/* Truck List Panel */}
      {isOpen('truck-list') && (
        <TruckListPanel
          trucks={activeTrucks}
          onClose={closePanel}
        />
      )}

      {/* ULD List Panel */}
      {isOpen('uld-list') && (
        <ULDTrolleyListPanel
          trolleys={activeTrolleys}
          onClose={closePanel}
        />
      )}
      
      {/* Kousuke's UI Controls - Only show in Warehouse views (exterior/interior, not in airport, layout, or building-exterior) */}
      {viewMode.viewMode !== 'airport' && viewMode.viewMode !== 'layout' && viewMode.viewMode !== 'building-exterior' && (
        <div className="absolute inset-0 z-50 pointer-events-none">
          {/* Legend - Bottom Left */}
          <div className="absolute bottom-6 left-4 pointer-events-auto z-50">
            <WarehouseLegend />
          </div>
          
          {/* Alert Button - Bottom Right */}
          <div className="absolute bottom-6 right-4 pointer-events-auto z-50">
            <WarehouseControls />
          </div>
          
          {/* Zone Info Panel - Bottom Right Above Alert (Shows details when clicking zones) */}
          <div className="absolute bottom-20 right-4 pointer-events-auto z-50">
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
