'use client'

/**
 * Airport Scene Wrapper - Linus's Terminal View
 * Displays the full airport layout with 3D buildings, runways, and animated planes
 * Shows loading screen while airport model is being parsed
 */

import dynamic from 'next/dynamic'
import { useState, useEffect } from 'react'

// Dynamically import Linus's Scene component with no SSR
const LinusScene = dynamic(
  () => import('./Scene').then(mod => mod.Scene),
  { ssr: false }
)

function AirportLoadingScreen({ progress }: { progress: number }) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-gray-50">
      <div className="text-center max-w-md px-6">
        {/* Spinning Loader */}
        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="absolute inset-0 border-4 border-[#3B82F6]/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-[#3B82F6] border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-10 h-10 text-[#3B82F6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
        </div>
        
        {/* Loading Text */}
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Loading Airport Terminal
        </h2>
        <p className="text-gray-600 mb-6">
          Parsing layout and building 3D models...
        </p>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-sm text-gray-500 mt-2">{Math.round(progress)}%</p>
        
        {/* Loading Steps */}
        <div className="mt-6 space-y-2 text-left">
          <div className={`flex items-center gap-2 text-sm ${progress > 20 ? 'text-[#3B82F6]' : 'text-gray-400'}`}>
            <div className={`w-2 h-2 rounded-full ${progress > 20 ? 'bg-[#3B82F6]' : 'bg-gray-300'}`}></div>
            <span>Loading layout image...</span>
          </div>
          <div className={`flex items-center gap-2 text-sm ${progress > 50 ? 'text-[#3B82F6]' : 'text-gray-400'}`}>
            <div className={`w-2 h-2 rounded-full ${progress > 50 ? 'bg-[#3B82F6]' : 'bg-gray-300'}`}></div>
            <span>Extracting building shapes...</span>
          </div>
          <div className={`flex items-center gap-2 text-sm ${progress > 80 ? 'text-[#3B82F6]' : 'text-gray-400'}`}>
            <div className={`w-2 h-2 rounded-full ${progress > 80 ? 'bg-[#3B82F6]' : 'bg-gray-300'}`}></div>
            <span>Rendering 3D scene...</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function AirportScene() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Simulate loading progress based on typical image loading time
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) {
          clearInterval(progressInterval)
          return 95
        }
        // Faster progress at the start, slower near the end
        const increment = prev < 50 ? 15 : prev < 80 ? 8 : 3
        return Math.min(prev + increment, 95)
      })
    }, 300)

    // Listen for the actual image load event
    const checkImageLoaded = () => {
      const img = new Image()
      img.src = '/layout.png'
      
      img.onload = () => {
        // Give time for the buildings to be processed
        setTimeout(() => {
          setProgress(100)
          setTimeout(() => setIsLoading(false), 500)
        }, 1000)
      }
      
      img.onerror = () => {
        console.error('Failed to load airport layout')
        // Still show the scene even if image fails
        setTimeout(() => setIsLoading(false), 2000)
      }
    }

    checkImageLoaded()

    return () => clearInterval(progressInterval)
  }, [])

  if (isLoading) {
    return <AirportLoadingScreen progress={progress} />
  }

  return (
    <div className="w-full h-full">
      <LinusScene />
    </div>
  )
}
