'use client'

/**
 * Navigation Bar Component - Rachata Design Theme
 * Professional glass-morphism navigation matching the screenshot
 */

import { useState, useEffect } from 'react'
import { Building2, Home, Map, Plane, Package, ArrowLeft } from 'lucide-react'
import { useWarehouseContext } from '@/lib/contexts/warehouse-context'
import { CargoTracking } from './CargoTracking'

interface NavigationBarProps {
  currentView?: string
  onViewChange?: (view: string) => void
}

export function NavigationBar({ currentView, onViewChange }: NavigationBarProps) {
  const { viewMode } = useWarehouseContext()
  const [currentDate, setCurrentDate] = useState('')
  const [currentTime, setCurrentTime] = useState('')
  const [showCargoTracking, setShowCargoTracking] = useState(false)
  
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date()
      
      // Format date: "Thu, Jan 15, 2026"
      const dateStr = now.toLocaleString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
      
      // Format time: "09:47:16"
      const timeStr = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      })
      
      setCurrentDate(dateStr)
      setCurrentTime(timeStr)
    }
    
    updateDateTime()
    const interval = setInterval(updateDateTime, 1000)
    
    return () => clearInterval(interval)
  }, [])
  
  // Use currentView from props if provided, otherwise use viewMode from context
  const activeView = currentView || viewMode.viewMode
  
  const handleViewClick = (view: string) => {
    if (onViewChange) {
      onViewChange(view)
    } else {
      // Switch between airport, exterior, and interior modes
      if (view === 'airport') {
        viewMode.setAirport()
      } else if (view === 'warehouse') {
        viewMode.setExterior()
      } else if (view === 'interior') {
        viewMode.setInterior('building8') // Default to building 8 interior
      }
    }
  }
  
  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Main Navigation Bar */}
      <nav className="glass-strong shadow-medium border-b border-gray-200 bg-white">
        <div className="max-w-[1920px] mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <div className="flex items-center gap-3">
              {/* Back Button */}
              <a
                href="https://demo.belli.ai"
                className="flex items-center justify-center p-2 hover:bg-gray-100 rounded-lg transition-colors group"
                title="Back to Belli Demo"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600 group-hover:text-gray-900" />
              </a>
              
              <div className="flex items-center gap-2">
                {/* ANA Logo */}
                <div className="relative">
                  <img src="/ana-logo.png" alt="ANA Logo" className="h-10 w-auto" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-gray-900 leading-none">
                    ANA 3D Cargo Management System
                  </h1>
                </div>
              </div>
            </div>
            
            {/* View Navigation Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleViewClick('airport')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                  activeView === 'airport'
                    ? 'bg-[#3B82F6] text-white shadow-medium'
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow-soft border border-gray-200'
                }`}
              >
                <Plane className="w-4 h-4" />
                <span>Airport</span>
              </button>
              
              <button
                onClick={() => handleViewClick('warehouse')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                  activeView === 'exterior'
                    ? 'bg-[#3B82F6] text-white shadow-medium'
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow-soft border border-gray-200'
                }`}
              >
                <Map className="w-4 h-4" />
                <span>Warehouse</span>
              </button>
              
              <button
                onClick={() => handleViewClick('interior')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                  activeView === 'interior'
                    ? 'bg-[#3B82F6] text-white shadow-medium'
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow-soft border border-gray-200'
                }`}
              >
                <Home className="w-4 h-4" />
                <span>Interior</span>
              </button>
              
              {/* Cargo Tracking Button */}
              <button
                onClick={() => setShowCargoTracking(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-medium hover:from-blue-700 hover:to-blue-800"
              >
                <Package className="w-4 h-4" />
                <span>Cargo Tracking</span>
              </button>
            </div>
            
            {/* Live Status Badge with Date/Time */}
            <div className="flex items-center gap-3">
              {/* Date and Time */}
              <div className="text-right">
                <div className="text-xs text-gray-500 leading-none mb-1">{currentDate}</div>
                <div className="text-sm font-semibold text-gray-900 font-mono leading-none">{currentTime}</div>
              </div>
              
              {/* Divider */}
              <div className="w-px h-10 bg-gray-300" />
              
              {/* Live Status */}
              <div className="flex items-center gap-2.5 px-4 py-2.5 bg-white rounded-lg shadow-soft border border-gray-200">
                <div className="w-2 h-2 bg-green-500 rounded-full status-dot"></div>
                <div className="text-right">
                  <div className="text-xs text-gray-500 leading-none mb-0.5">Live Status</div>
                  <div className="text-sm font-semibold text-green-600 leading-none">Operational</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Cargo Tracking Modal */}
      {showCargoTracking && (
        <CargoTracking onClose={() => setShowCargoTracking(false)} />
      )}
    </div>
  )
}
