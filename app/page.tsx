'use client'

import { WarehouseProvider } from '@/lib/contexts/warehouse-context'
import { WarehouseScene } from '@/components/canvas/warehouse-scene'
import { WarehouseControls } from '@/components/ui/warehouse-controls'
import { WarehouseLegend } from '@/components/ui/warehouse-legend'
import { ZoneInfoPanel } from '@/components/ui/zone-info-panel'

export default function Home() {
  return (
    <WarehouseProvider>
      <main className="relative w-screen h-screen overflow-hidden bg-gray-50">
        <div className="absolute inset-0 z-0">
          <WarehouseScene />
        </div>
        
        <div className="absolute inset-0 z-10 pointer-events-none">
          {/* タイトル - 左上 */}
          <div className="absolute top-4 left-4 pointer-events-auto">
            <h1 className="text-2xl font-bold text-gray-900 drop-shadow-sm">
              Narita Warehouse 3D
            </h1>
          </div>
          
          {/* コントロール - 右上（コンパクト） */}
          <div className="absolute top-4 right-4 pointer-events-auto">
            <WarehouseControls />
          </div>
          
          {/* 凡例 - 左下 */}
          <div className="absolute bottom-4 left-4 pointer-events-auto">
            <WarehouseLegend />
          </div>
          
          {/* ゾーン情報 - 右下 */}
          <div className="absolute bottom-4 right-4 pointer-events-auto">
            <ZoneInfoPanel />
          </div>
        </div>
      </main>
    </WarehouseProvider>
  )
}
