'use client'

import { ZONE_COLORS } from '@/lib/constants'

export function WarehouseLegend() {
  const legendItems = [
    { label: 'Import Area', labelJa: '輸入エリア', color: ZONE_COLORS.import },
    { label: 'Export Area', labelJa: '輸出エリア', color: ZONE_COLORS.export },
    { label: 'Storage', labelJa: '保管', color: ZONE_COLORS.storage },
    { label: 'Special', labelJa: '特別', color: ZONE_COLORS.special },
  ]

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
      <h3 className="text-sm font-semibold mb-3 text-gray-800">Legend</h3>
      <div className="space-y-2">
        {legendItems.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div
              className="w-4 h-4 rounded"
              style={{ backgroundColor: item.color }}
            />
            <div className="text-xs">
              <div className="text-gray-800">{item.label}</div>
              <div className="text-gray-500">{item.labelJa}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
