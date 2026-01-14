'use client'

import { useWarehouseContext } from '@/lib/contexts/warehouse-context'

export function ViewHints() {
  const { viewMode } = useWarehouseContext()
  const isInterior = viewMode.viewMode === 'interior'

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-lg px-4 py-2 shadow-md">
      {isInterior ? (
        <p className="text-sm text-gray-600">
          WASD/Arrows: Move • Mouse: Look • Click: Interact
        </p>
      ) : (
        <p className="text-sm text-gray-600">
          Drag to rotate • Scroll to zoom • Click building to enter • Toggle alerts in controls
        </p>
      )}
    </div>
  )
}
