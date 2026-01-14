'use client'

import { useMemo } from 'react'
import { Text } from '@react-three/drei'
import { MeshStandardMaterial } from 'three'
import { roads, cargoGate } from '@/lib/warehouse-data'

export function RoadNetwork() {
  const roadMaterial = useMemo(() => {
    return new MeshStandardMaterial({
      color: '#4B5563',
      roughness: 0.9,
      metalness: 0.0,
    })
  }, [])

  const lineMaterial = useMemo(() => {
    return new MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.5,
    })
  }, [])

  return (
    <group>
      {/* Roads */}
      {roads.map((road) => (
        <RoadSegments key={road.id} road={road} material={roadMaterial} lineMaterial={lineMaterial} />
      ))}
      
      {/* Northern Cargo gate */}
      <CargoGateBuilding position={cargoGate.position} label={cargoGate.label} />
      
      {/* Traffic arrows */}
      <TrafficArrows />
      
      {/* Truck icons on roads */}
      <TruckIcons />
    </group>
  )
}

// Cargo Gate
function CargoGateBuilding({ position, label }: { position: [number, number, number], label?: string }) {
  const [x, y, z] = position
  
  return (
    <group position={[x, y, z]}>
      {/* Gate building - 五角形 */}
      <mesh position={[0, 2.5, 0]}>
        <boxGeometry args={[35, 5, 18]} />
        <meshStandardMaterial color="#D1D5DB" />
      </mesh>
      <mesh position={[0, 5.5, 0]} rotation={[0, 0, 0]}>
        <coneGeometry args={[20, 3, 4]} />
        <meshStandardMaterial color="#9CA3AF" />
      </mesh>
      {/* Label */}
      {label && (
        <Text
          position={[-50, 3, 0]}
          fontSize={6}
          color="#1E40AF"
          anchorX="center"
          anchorY="middle"
        >
          {label}
        </Text>
      )}
    </group>
  )
}

type RoadSegmentsProps = {
  road: typeof roads[0]
  material: MeshStandardMaterial
  lineMaterial: MeshStandardMaterial
}

function RoadSegments({ road, material, lineMaterial }: RoadSegmentsProps) {
  const segments = []
  
  for (let i = 0; i < road.path.length - 1; i++) {
    const [x1, z1] = road.path[i]
    const [x2, z2] = road.path[i + 1]
    
    const length = Math.sqrt((x2 - x1) ** 2 + (z2 - z1) ** 2)
    const angle = Math.atan2(z2 - z1, x2 - x1)
    const midX = (x1 + x2) / 2
    const midZ = (z1 + z2) / 2
    
    segments.push(
      <group key={`segment-${road.id}-${i}`}>
        {/* Road surface */}
        <mesh
          position={[midX, 0.08, midZ]}
          rotation={[0, -angle + Math.PI / 2, 0]}
          material={material}
          receiveShadow
        >
          <boxGeometry args={[road.width, 0.15, length + 2]} />
        </mesh>
        
        {/* Center line */}
        {road.type === 'two_way' && (
          <mesh
            position={[midX, 0.15, midZ]}
            rotation={[0, -angle + Math.PI / 2, 0]}
            material={lineMaterial}
          >
            <boxGeometry args={[0.3, 0.05, length]} />
          </mesh>
        )}
      </group>
    )
  }

  return <>{segments}</>
}

function TrafficArrows() {
  return (
    <group>
      {/* 上部道路の双方向矢印 */}
      <DoubleArrow position={[-250, 0.2, -210]} rotation={Math.PI / 5} />
      <DoubleArrow position={[-100, 0.2, -160]} rotation={Math.PI / 12} />
      <DoubleArrow position={[50, 0.2, -145]} rotation={0} />
      <DoubleArrow position={[180, 0.2, -145]} rotation={-Math.PI / 20} />
      
      {/* 左側道路 */}
      <DoubleArrow position={[-220, 0.2, 30]} rotation={-Math.PI / 15} />
      <DoubleArrow position={[-150, 0.2, 45]} rotation={0} />
      
      {/* Building 8 北側 */}
      <DoubleArrow position={[50, 0.2, -128]} rotation={Math.PI / 2} />
      
      {/* Building 8 下側 */}
      <DoubleArrow position={[-50, 0.2, 115]} rotation={0} />
      <DoubleArrow position={[50, 0.2, 115]} rotation={0} />
      
      {/* Building 8 右側（一方通行） */}
      <SingleArrow position={[115, 0.2, 30]} rotation={-Math.PI / 2} />
      <SingleArrow position={[115, 0.2, -40]} rotation={-Math.PI / 2} />
      
      {/* Building 7 北側 */}
      <DoubleArrow position={[220, 0.2, -130]} rotation={Math.PI / 2} />
      
      {/* Building 7 右側カーブ */}
      <SingleArrow position={[305, 0.2, 25]} rotation={-Math.PI / 3} />
      <SingleArrow position={[312, 0.2, -50]} rotation={-Math.PI / 2} />
    </group>
  )
}

function TruckIcons() {
  return (
    <group>
      {/* 上部道路のトラック */}
      <TruckIcon position={[-270, 0.3, -235]} rotation={Math.PI / 5} />
      <TruckIcon position={[-230, 0.3, -215]} rotation={Math.PI / 5} />
      <TruckIcon position={[-70, 0.3, -160]} rotation={Math.PI / 15} />
      <TruckIcon position={[-40, 0.3, -155]} rotation={Math.PI / 15} />
      <TruckIcon position={[280, 0.3, -170]} rotation={-Math.PI / 8} />
      <TruckIcon position={[310, 0.3, -190]} rotation={-Math.PI / 6} />
      
      {/* 左側道路のトラック */}
      <TruckIcon position={[-250, 0.3, 25]} rotation={-Math.PI / 15} />
      <TruckIcon position={[-210, 0.3, 30]} rotation={-Math.PI / 15} />
    </group>
  )
}

// 双方向矢印
function DoubleArrow({ position, rotation }: { position: [number, number, number], rotation: number }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <group position={[-2.5, 0, 0]}>
        <mesh><boxGeometry args={[0.6, 0.1, 4]} /><meshStandardMaterial color="#1E40AF" /></mesh>
        <mesh position={[0, 0, -2.5]} rotation={[Math.PI / 2, 0, 0]}><coneGeometry args={[0.8, 1.5, 3]} /><meshStandardMaterial color="#1E40AF" /></mesh>
      </group>
      <group position={[2.5, 0, 0]}>
        <mesh><boxGeometry args={[0.6, 0.1, 4]} /><meshStandardMaterial color="#1E40AF" /></mesh>
        <mesh position={[0, 0, 2.5]} rotation={[-Math.PI / 2, 0, 0]}><coneGeometry args={[0.8, 1.5, 3]} /><meshStandardMaterial color="#1E40AF" /></mesh>
      </group>
    </group>
  )
}

// 一方通行矢印
function SingleArrow({ position, rotation }: { position: [number, number, number], rotation: number }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh><boxGeometry args={[0.6, 0.1, 4]} /><meshStandardMaterial color="#1E40AF" /></mesh>
      <mesh position={[0, 0, 2.5]} rotation={[-Math.PI / 2, 0, 0]}><coneGeometry args={[0.8, 1.5, 3]} /><meshStandardMaterial color="#1E40AF" /></mesh>
    </group>
  )
}

// トラックアイコン
function TruckIcon({ position, rotation }: { position: [number, number, number], rotation: number }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 0.6, 0]}><boxGeometry args={[2.5, 1.2, 5]} /><meshStandardMaterial color="#1E40AF" /></mesh>
      <mesh position={[0, 0.5, 2.8]}><boxGeometry args={[2, 1, 1.5]} /><meshStandardMaterial color="#1E40AF" /></mesh>
    </group>
  )
}
