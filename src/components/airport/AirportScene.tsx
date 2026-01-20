'use client'

/**
 * Airport Scene Wrapper - Linus's Terminal View
 * Displays the full airport layout with 3D buildings, runways, and animated planes
 */

import dynamic from 'next/dynamic'

// Dynamically import Linus's Scene component with no SSR
const LinusScene = dynamic(
  () => import('./Scene').then(mod => mod.Scene),
  { 
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-white">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#3B82F6] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-sm font-medium">Loading Airport View...</p>
        </div>
      </div>
    )
  }
)

export function AirportScene() {
  return (
    <div className="w-full h-full">
      <LinusScene />
    </div>
  )
}
