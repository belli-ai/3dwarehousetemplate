'use client'

import type { ReactNode } from 'react'
import { MetalShelving } from './metal-shelving'
import { CargoPallet } from './cargo-pallet'
import { ULDContainer } from './uld-container'
import { Forklift } from './forklift'
import { ConveyorBelt } from './conveyor-belt'
import { cargoBuilding8, cargoBuilding7 } from '@/lib/warehouse-data'
import type { ViewMode } from '@/lib/types'

type WarehouseInteriorElementsProps = {
  viewMode: ViewMode
  buildingPosition: [number, number, number]
  buildingSize: [number, number, number]
}

export function WarehouseInteriorElements({
  viewMode,
  buildingPosition,
  buildingSize,
}: WarehouseInteriorElementsProps) {
  // Only show in interior view
  if (viewMode !== 'interior') return null

  const [bx, , bz] = buildingPosition
  const isBuilding8 = bx < 100

  return (
    <group>
      {isBuilding8 ? (
        <Building8InteriorElements buildingPosition={buildingPosition} />
      ) : (
        <Building7InteriorElements buildingPosition={buildingPosition} />
      )}
    </group>
  )
}

// Building 8のインテリア要素
function Building8InteriorElements({ buildingPosition }: { buildingPosition: [number, number, number] }) {
  const [bx, , bz] = buildingPosition

  return (
    <group>
      {/* Import Area - 棚とパレット */}
      <group position={[bx - 50, 0, bz + 45]}>
        {/* 自動ラック棚 */}
        {Array.from({ length: 4 }).map((_, row) => (
          Array.from({ length: 6 }).map((_, col) => (
            <MetalShelving
              key={`import-shelf-${row}-${col}`}
              position={[-30 + col * 10, 0, -20 + row * 15]}
              levels={5}
              width={6}
              depth={1.5}
              withCargo={true}
            />
          ))
        ))}
        
        {/* 入荷パレット */}
        {Array.from({ length: 8 }).map((_, i) => (
          <CargoPallet
            key={`import-pallet-${i}`}
            position={[30 + (i % 4) * 4, 0.1, -30 + Math.floor(i / 4) * 4]}
            scale={1}
            wrapped={true}
          />
        ))}
        
        {/* フォークリフト */}
        <Forklift position={[20, 0.1, 0]} rotation={[0, Math.PI / 4, 0]} />
        <Forklift position={[-20, 0.1, 20]} rotation={[0, -Math.PI / 3, 0]} />
      </group>

      {/* Export Area - ULDコンテナとベルトコンベア */}
      <group position={[bx + 50, 0, bz]}>
        {/* コンベアベルト */}
        <ConveyorBelt position={[0, 0.1, -50]} length={60} width={1.5} rotation={[0, 0, 0]} />
        <ConveyorBelt position={[20, 0.1, -50]} length={60} width={1.5} rotation={[0, 0, 0]} />
        <ConveyorBelt position={[-20, 0.1, -30]} length={40} width={1.5} rotation={[0, Math.PI / 2, 0]} />

        {/* ULDコンテナ */}
        {Array.from({ length: 6 }).map((_, i) => (
          <ULDContainer
            key={`export-uld-${i}`}
            position={[-25 + i * 12, 0.1, 20]}
            type={i % 2 === 0 ? 'LD3' : 'LD7'}
          />
        ))}
        
        {/* 積付けエリアのパレット */}
        {Array.from({ length: 10 }).map((_, i) => (
          <CargoPallet
            key={`export-pallet-${i}`}
            position={[-20 + (i % 5) * 8, 0.1, 50 + Math.floor(i / 5) * 5]}
            scale={1}
            wrapped={Math.random() > 0.5}
          />
        ))}

        {/* フォークリフト */}
        <Forklift position={[10, 0.1, 35]} rotation={[0, Math.PI, 0]} />
      </group>

      {/* 温度管理施設エリア - 冷蔵庫ユニット */}
      <group position={[bx + 20, 0, bz - 10]}>
        {Array.from({ length: 3 }).map((_, i) => (
          <group key={`temp-unit-${i}`} position={[-10 + i * 12, 0, 0]}>
            {/* 冷蔵ユニット本体 */}
            <mesh position={[0, 2, 0]}>
              <boxGeometry args={[8, 4, 6]} />
              <meshStandardMaterial color="#60A5FA" metalness={0.5} roughness={0.4} />
            </mesh>
            {/* ドア */}
            <mesh position={[0, 2, 3.05]}>
              <boxGeometry args={[4, 3.5, 0.1]} />
              <meshStandardMaterial color="#93C5FD" metalness={0.6} roughness={0.3} />
            </mesh>
            {/* 冷却ユニット（上部） */}
            <mesh position={[0, 4.3, 0]}>
              <boxGeometry args={[6, 0.5, 4]} />
              <meshStandardMaterial color="#4B5563" metalness={0.7} roughness={0.3} />
            </mesh>
            {/* 温度表示パネル */}
            <mesh position={[3, 3, 3.05]}>
              <boxGeometry args={[1, 0.5, 0.05]} />
              <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={0.5} />
            </mesh>
          </group>
        ))}
      </group>

      {/* AGVエリア - 自動搬送車 */}
      <group position={[bx + 60, 0, bz + 55]}>
        {Array.from({ length: 4 }).map((_, i) => (
          <group key={`agv-${i}`} position={[-15 + (i % 2) * 15, 0, -10 + Math.floor(i / 2) * 10]}>
            {/* AGV本体 */}
            <mesh position={[0, 0.25, 0]}>
              <boxGeometry args={[2.5, 0.4, 3.5]} />
              <meshStandardMaterial color="#3B82F6" metalness={0.6} roughness={0.3} />
            </mesh>
            {/* 車輪 */}
            {[[-1, -1.5], [1, -1.5], [-1, 1.5], [1, 1.5]].map(([x, z], wi) => (
              <mesh key={`agv-wheel-${wi}`} position={[x, 0.15, z]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.15, 0.15, 0.2, 12]} />
                <meshStandardMaterial color="#1F2937" />
              </mesh>
            ))}
            {/* センサー（上部） */}
            <mesh position={[0, 0.6, 0]}>
              <boxGeometry args={[0.8, 0.3, 0.8]} />
              <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.3} />
            </mesh>
            {/* 荷物プラットフォーム */}
            <mesh position={[0, 0.5, 0]}>
              <boxGeometry args={[2.2, 0.1, 3.2]} />
              <meshStandardMaterial color="#6B7280" />
            </mesh>
            {/* 積載中の荷物 */}
            {i % 2 === 0 && (
              <mesh position={[0, 1.2, 0]}>
                <boxGeometry args={[2, 1.2, 2.8]} />
                <meshStandardMaterial color="#F3F4F6" />
              </mesh>
            )}
          </group>
        ))}
        {/* フロアマーキング（AGV走行レーン） */}
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[40, 30]} />
          <meshStandardMaterial color="#DBEAFE" transparent opacity={0.5} />
        </mesh>
      </group>

      {/* 危険物保管エリア */}
      <group position={[bx + 65, 0, bz - 35]}>
        {Array.from({ length: 4 }).map((_, i) => (
          <group key={`hazard-${i}`} position={[-8 + i * 6, 0, 0]}>
            {/* 危険物コンテナ */}
            <mesh position={[0, 1, 0]}>
              <boxGeometry args={[4, 2, 3]} />
              <meshStandardMaterial color="#FDE047" />
            </mesh>
            {/* 警告マーク */}
            <mesh position={[0, 1, 1.52]}>
              <boxGeometry args={[1.5, 1.5, 0.05]} />
              <meshStandardMaterial color="#DC2626" />
            </mesh>
            {/* 危険マーク（菱形） */}
            <mesh position={[0, 1, 1.55]} rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[0.8, 0.8, 0.02]} />
              <meshStandardMaterial color="#1F2937" />
            </mesh>
          </group>
        ))}
        {/* 警告看板 */}
        <group position={[0, 0, -3]}>
          <mesh position={[0, 2, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 2, 8]} />
            <meshStandardMaterial color="#4B5563" />
          </mesh>
          <mesh position={[0, 3.2, 0]}>
            <boxGeometry args={[6, 1.2, 0.1]} />
            <meshStandardMaterial color="#DC2626" />
          </mesh>
          <mesh position={[0, 3.2, 0.06]}>
            <boxGeometry args={[5.6, 0.8, 0.02]} />
            <meshStandardMaterial color="#FDE047" />
          </mesh>
        </group>
      </group>
    </group>
  )
}

// Building 7のインテリア要素
function Building7InteriorElements({ buildingPosition }: { buildingPosition: [number, number, number] }) {
  const [bx, , bz] = buildingPosition

  return (
    <group>
      {/* 冷蔵庫エリア */}
      <group position={[bx - 35, 0, bz - 45]}>
        {/* 冷蔵ユニット */}
        {Array.from({ length: 2 }).map((_, i) => (
          <mesh key={`fridge-${i}`} position={[-5 + i * 12, 2, 0]}>
            <boxGeometry args={[10, 4, 8]} />
            <meshStandardMaterial color="#3B82F6" metalness={0.5} roughness={0.4} />
          </mesh>
        ))}
      </group>

      {/* 多機能エリア */}
      <group position={[bx, 0, bz - 45]}>
        {Array.from({ length: 3 }).map((_, row) => (
          Array.from({ length: 2 }).map((_, col) => (
            <MetalShelving
              key={`multi-shelf-${row}-${col}`}
              position={[-10 + col * 15, 0, -8 + row * 10]}
              levels={3}
              width={5}
              depth={1.2}
              withCargo={true}
            />
          ))
        ))}
      </group>

      {/* 外航便エリア - 大きなULDコンテナ */}
      <group position={[bx + 10, 0, bz + 20]}>
        {Array.from({ length: 8 }).map((_, i) => (
          <ULDContainer
            key={`foreign-uld-${i}`}
            position={[-30 + (i % 4) * 18, 0.1, -15 + Math.floor(i / 4) * 25]}
            type={i % 3 === 0 ? 'PMC' : i % 2 === 0 ? 'LD7' : 'LD3'}
          />
        ))}
        
        {/* コンベアベルト */}
        <ConveyorBelt position={[0, 0.1, 30]} length={50} width={1.5} rotation={[0, Math.PI / 2, 0]} />
        
        {/* フォークリフト */}
        <Forklift position={[20, 0.1, 0]} rotation={[0, -Math.PI / 2, 0]} />
        <Forklift position={[-20, 0.1, 20]} rotation={[0, Math.PI / 6, 0]} />
      </group>

      {/* CHSエリア */}
      <group position={[bx + 38, 0, bz - 45]}>
        {Array.from({ length: 4 }).map((_, i) => (
          <CargoPallet
            key={`chs-pallet-${i}`}
            position={[-6 + (i % 2) * 10, 0.1, -5 + Math.floor(i / 2) * 8]}
            scale={1.2}
            wrapped={true}
          />
        ))}
      </group>
    </group>
  )
}
