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
import { KeyboardControls } from './keyboard-controls'
import { AlertSystem } from './alert-system'
import { WarehouseInteriorElements } from './warehouse-interior-elements'
import { WarehouseStructure } from './warehouse-structure'
import { ExteriorElements } from './exterior-elements'
import { SakuraTree, SakuraGrove } from './sakura-tree'
import { cargoBuilding8, cargoBuilding7, truckYards } from '@/lib/warehouse-data'

interface WarehouseSceneProps {
  onShowTrucks?: () => void
  onShowTrolleys?: () => void
}

export function WarehouseScene({ onShowTrucks, onShowTrolleys }: WarehouseSceneProps = {}) {
  const { viewMode, zoneSelection, alerts } = useWarehouseContext()
  const isExterior = viewMode.viewMode === 'exterior'
  const isInterior = viewMode.viewMode === 'interior'

  // カメラの初期位置 - 真上から見下ろすようなアングル
  const cameraPosition: [number, number, number] = [50, 200, 180]

  return (
    <Canvas
      camera={{ position: cameraPosition, fov: 50 }}
      shadows
      gl={{ 
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
        stencil: false,
      }}
      dpr={[1, 1.5]}
      performance={{ min: 0.5 }}
      style={{ background: '#0A0A0A' }}
    >
      {/* Explicit background color */}
      <color attach="background" args={['#0A0A0A']} />
      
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
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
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
          {/* 明るい倉庫照明 */}
          <ambientLight intensity={1.2} color="#FFFFFF" />
          <directionalLight position={[0, 50, 0]} intensity={1.0} castShadow />
          <hemisphereLight intensity={0.8} color="#FFFFFF" groundColor="#E5E7EB" />
          {/* Building 8の照明 */}
          <pointLight position={[0, 12, 0]} intensity={3.0} distance={150} color="#FFFFFF" />
          <pointLight position={[-60, 12, 40]} intensity={2.5} distance={100} color="#FFFFFF" />
          <pointLight position={[60, 12, 40]} intensity={2.5} distance={100} color="#FFFFFF" />
          <pointLight position={[-60, 12, -40]} intensity={2.5} distance={100} color="#FFFFFF" />
          <pointLight position={[60, 12, -40]} intensity={2.5} distance={100} color="#FFFFFF" />
          {/* Building 7の照明 */}
          <pointLight position={[220, 12, -20]} intensity={3.0} distance={120} color="#FFFFFF" />
          <pointLight position={[200, 12, 20]} intensity={2.5} distance={80} color="#FFFFFF" />
          <pointLight position={[240, 12, -50]} intensity={2.5} distance={80} color="#FFFFFF" />
        </>
      )}
      
      {/* Environment for reflections - but don't use as background */}
      {isExterior && <Environment preset="city" background={false} />}
      
      {/* Ground grid */}
      {isExterior && (
        <Grid
          renderOrder={-1}
          position={[50, 0, 0]}
          infiniteGrid
          cellSize={10}
          cellThickness={0.3}
          cellColor="#404040"
          sectionSize={50}
          sectionThickness={0.8}
          sectionColor="#606060"
          fadeDistance={500}
          fadeStrength={1.5}
        />
      )}
      
      {/* Ground plane - extended to cover all elements including far roads */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[50, -0.5, 0]} receiveShadow>
        <planeGeometry args={[1200, 1000]} />
        <meshStandardMaterial color={isInterior ? '#2A2A2A' : '#1A1A1A'} />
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
      
      {/* Sakura Trees - In exterior view, placed further from warehouses */}
      {isExterior && (
        <>
          {/* Sakura trees far left of Building 8 */}
          <SakuraTree position={[-150, 0, 120]} scale={1.2} />
          <SakuraTree position={[-160, 0, 70]} scale={1.0} />
          <SakuraTree position={[-155, 0, 20]} scale={1.1} />
          <SakuraTree position={[-145, 0, -30]} scale={0.9} />
          <SakuraTree position={[-160, 0, -80]} scale={1.0} />
          
          {/* Sakura trees along the far front (south) */}
          <SakuraTree position={[-100, 0, 150]} scale={1.0} />
          <SakuraTree position={[-50, 0, 155]} scale={1.3} />
          <SakuraTree position={[10, 0, 150]} scale={1.1} />
          <SakuraTree position={[70, 0, 155]} scale={1.0} />
          <SakuraTree position={[130, 0, 150]} scale={1.2} />
          
          {/* Sakura trees far right of Building 7 */}
          <SakuraTree position={[160, 0, 100]} scale={1.1} />
          <SakuraTree position={[170, 0, 50]} scale={0.9} />
          <SakuraTree position={[165, 0, 0]} scale={1.0} />
          <SakuraTree position={[170, 0, -50]} scale={1.2} />
          <SakuraTree position={[160, 0, -100]} scale={1.0} />
          
          {/* Sakura trees at the far back (north) */}
          <SakuraTree position={[80, 0, -140]} scale={1.0} />
          <SakuraTree position={[30, 0, -145]} scale={1.1} />
          <SakuraTree position={[-20, 0, -140]} scale={0.9} />
          
          {/* Grove in the far corner areas */}
          <SakuraGrove centerPosition={[-140, 0, -120]} count={4} radius={15} />
          <SakuraGrove centerPosition={[150, 0, -130]} count={3} radius={12} />
          
          {/* Trees along the far right road area */}
          <SakuraTree position={[280, 0, 80]} scale={1.1} />
          <SakuraTree position={[290, 0, 30]} scale={1.0} />
          <SakuraTree position={[285, 0, -20]} scale={0.9} />
          <SakuraTree position={[290, 0, -70]} scale={1.2} />
        </>
      )}
      
      {/* Interior Zones - Show in exterior and interior mode */}
      <InteriorZones
        viewMode={viewMode.viewMode}
        onZoneSelect={zoneSelection.selectZone}
        selectedZoneId={zoneSelection.selectedZone?.id}
      />
      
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
      <ExteriorElements 
        viewMode={viewMode.viewMode}
        onShowTrucks={onShowTrucks}
        onShowTrolleys={onShowTrolleys}
      />

      {/* Alert System */}
      {isExterior && (
        <AlertSystem
          viewMode={viewMode.viewMode}
          showAlerts={alerts.showAlerts}
        />
      )}
      
      {/* Camera Controls */}
      {isExterior && (
        <>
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
          <KeyboardControls enabled={true} />
        </>
      )}
      
      {isInterior && <FirstPersonController enabled={true} />}
    </Canvas>
  )
}
