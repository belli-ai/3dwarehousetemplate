'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Grid, Environment } from '@react-three/drei'
import { useWarehouseContext } from '@/lib/contexts/warehouse-context'
import { RoadNetwork } from './road-network'
import { CargoBuilding8 } from './cargo-building-8'
import { CargoBuilding7 } from './cargo-building-7'
import { InteriorZones } from './interior-zones'
import { TruckYardArea } from './truck-yard'
import { ViewModeController } from './view-mode-controller'
import { FirstPersonController } from './first-person-controller'
import { AlertSystem } from './alert-system'
import { WarehouseInteriorElements } from './warehouse-interior-elements'
import { WarehouseStructure } from './warehouse-structure'
import { ExteriorElements } from './exterior-elements'
import { cargoBuilding8, cargoBuilding7, truckYards } from '@/lib/warehouse-data'

export function WarehouseScene() {
  const { viewMode, zoneSelection, alerts } = useWarehouseContext()
  const isExterior = viewMode.viewMode === 'exterior'
  const isInterior = viewMode.viewMode === 'interior'

  // カメラの初期位置 - 真上から見下ろすようなアングル
  const cameraPosition: [number, number, number] = [50, 200, 180]

  return (
    <Canvas
      camera={{ position: cameraPosition, fov: 50 }}
      shadows
      gl={{ antialias: true }}
    >
      <ViewModeController
        viewMode={viewMode}
        targetBuildingId={viewMode.targetBuildingId}
      />
      
      {/* Lighting */}
      {isExterior ? (
        <>
          <ambientLight intensity={0.9} color="#FFFFFF" />
          <directionalLight
            position={[100, 250, 100]}
            intensity={1.0}
            castShadow
            shadow-mapSize-width={4096}
            shadow-mapSize-height={4096}
            shadow-camera-far={600}
            shadow-camera-left={-300}
            shadow-camera-right={300}
            shadow-camera-top={300}
            shadow-camera-bottom={-300}
          />
          <directionalLight position={[-100, 150, -100]} intensity={0.4} color="#E8E8FF" />
          <hemisphereLight intensity={0.5} color="#87CEEB" groundColor="#E5E7EB" />
        </>
      ) : (
        <>
          <ambientLight intensity={0.3} color="#FFF5E6" />
          <directionalLight position={[0, 50, 0]} intensity={0.4} castShadow />
          <pointLight position={[0, 14, 0]} intensity={2.0} distance={80} color="#FFF8E7" />
          <pointLight position={[-50, 14, -30]} intensity={1.8} distance={60} color="#FFF8E7" />
          <pointLight position={[50, 14, -30]} intensity={1.8} distance={60} color="#FFF8E7" />
          <pointLight position={[180, 14, -20]} intensity={2.0} distance={60} color="#FFF8E7" />
        </>
      )}
      
      {isExterior && <Environment preset="city" />}
      
      {/* Ground grid */}
      {isExterior && (
        <Grid
          renderOrder={-1}
          position={[50, 0, 0]}
          infiniteGrid
          cellSize={10}
          cellThickness={0.3}
          cellColor="#B0B0B0"
          sectionSize={50}
          sectionThickness={0.8}
          sectionColor="#808080"
          fadeDistance={500}
          fadeStrength={1.5}
        />
      )}
      
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[50, -0.1, 0]} receiveShadow>
        <planeGeometry args={[800, 600]} />
        <meshStandardMaterial color={isInterior ? '#D1D5DB' : '#F0F0F0'} />
      </mesh>
      
      {/* Road Network */}
      {isExterior && <RoadNetwork />}
      
      {/* Truck Yards */}
      {isExterior && truckYards.map((yard) => (
        <TruckYardArea key={yard.id} yard={yard} />
      ))}
      
      {/* Buildings */}
      <CargoBuilding8
        viewMode={viewMode.viewMode}
        onClick={viewMode.enterBuilding}
      />
      <CargoBuilding7
        viewMode={viewMode.viewMode}
        onClick={viewMode.enterBuilding}
      />
      
      {/* Interior Zones */}
      {isExterior && (
        <InteriorZones
          viewMode={viewMode.viewMode}
          onZoneSelect={zoneSelection.selectZone}
          selectedZoneId={zoneSelection.selectedZone?.id}
        />
      )}
      
      {/* Interior structure and elements */}
      {isInterior && (
        <>
          <WarehouseStructure
            viewMode={viewMode.viewMode}
            buildingPosition={cargoBuilding8.position}
            buildingSize={cargoBuilding8.size}
          />
          <WarehouseStructure
            viewMode={viewMode.viewMode}
            buildingPosition={cargoBuilding7.position}
            buildingSize={cargoBuilding7.size}
          />
          <WarehouseInteriorElements
            viewMode={viewMode.viewMode}
            buildingPosition={cargoBuilding8.position}
            buildingSize={cargoBuilding8.size}
          />
          <WarehouseInteriorElements
            viewMode={viewMode.viewMode}
            buildingPosition={cargoBuilding7.position}
            buildingSize={cargoBuilding7.size}
          />
        </>
      )}
      
      {/* Exterior Elements - trucks, forklifts, cargo */}
      <ExteriorElements viewMode={viewMode.viewMode} />

      {/* Alert System */}
      {isExterior && (
        <AlertSystem
          viewMode={viewMode.viewMode}
          showAlerts={alerts.showAlerts}
        />
      )}
      
      {/* Camera Controls */}
      {isExterior && (
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          target={[50, 0, 0]}
          minDistance={100}
          maxDistance={600}
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2.2}
          dampingFactor={0.05}
        />
      )}
      
      {isInterior && <FirstPersonController enabled={true} />}
    </Canvas>
  )
}
