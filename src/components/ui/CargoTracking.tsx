'use client'

import { useEffect, useState } from 'react'
import { useCargoStore } from '@/lib/stores/cargo-store'
import { Package, CargoStatus } from '@/lib/types/cargo-types'
import { X, Search, Filter, TrendingUp, TrendingDown, Package as PackageIcon, Warehouse, Truck, Plane } from 'lucide-react'

/**
 * Cargo Tracking Dashboard
 * Real-time tracking of all cargo packages with AWB numbers
 */

interface CargoTrackingProps {
  onClose: () => void
}

const STATUS_CONFIG: Record<CargoStatus, { label: string; color: string; icon: string }> = {
  'arriving': { label: 'Arriving', color: 'bg-blue-500', icon: '✈️' },
  'unloading-plane': { label: 'Unloading', color: 'bg-blue-400', icon: '📦' },
  'customs-import': { label: 'Import Customs', color: 'bg-purple-500', icon: '🛃' },
  'in-warehouse': { label: 'In Warehouse', color: 'bg-green-500', icon: '🏢' },
  'customs-export': { label: 'Export Customs', color: 'bg-purple-500', icon: '🛃' },
  'loading-truck': { label: 'Loading Truck', color: 'bg-orange-500', icon: '🚚' },
  'in-transit-truck': { label: 'In Transit', color: 'bg-yellow-500', icon: '🚛' },
  'delivered': { label: 'Delivered', color: 'bg-green-600', icon: '✅' },
  'loading-plane': { label: 'Loading Plane', color: 'bg-indigo-500', icon: '✈️' },
  'departed': { label: 'Departed', color: 'bg-gray-500', icon: '🛫' },
}

const PRIORITY_COLORS = {
  urgent: 'text-red-600 font-bold',
  high: 'text-orange-600 font-semibold',
  normal: 'text-gray-700',
  low: 'text-gray-500',
}

export function CargoTracking({ onClose }: CargoTrackingProps) {
  const { packages, getStats, isSimulating, startSimulation } = useCargoStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<CargoStatus | 'all'>('all')
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null)
  
  const stats = getStats()
  const packageList = Array.from(packages.values())
  
  // Start simulation on mount
  useEffect(() => {
    if (!isSimulating) {
      startSimulation()
    }
  }, [isSimulating, startSimulation])
  
  // Filter packages
  const filteredPackages = packageList.filter(pkg => {
    const matchesSearch = searchTerm === '' || 
      pkg.awb.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pkg.shipper.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pkg.consignee.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pkg.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pkg.destination.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || pkg.status === statusFilter
    
    return matchesSearch && matchesStatus
  })
  
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-7xl h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-ana-blue to-blue-600 text-white p-6 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Cargo Tracking System</h2>
            <p className="text-blue-100">Real-time AWB tracking and monitoring</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-gray-50 border-b">
          <StatCard
            icon={<PackageIcon className="w-6 h-6 text-blue-600" />}
            label="Total Packages"
            value={stats.totalPackages}
            color="blue"
          />
          <StatCard
            icon={<TrendingDown className="w-6 h-6 text-green-600" />}
            label="Inbound Today"
            value={stats.inboundToday}
            color="green"
          />
          <StatCard
            icon={<TrendingUp className="w-6 h-6 text-orange-600" />}
            label="Outbound Today"
            value={stats.outboundToday}
            color="orange"
          />
          <StatCard
            icon={<Warehouse className="w-6 h-6 text-purple-600" />}
            label="In Warehouse"
            value={stats.inWarehouse}
            color="purple"
          />
        </div>
        
        {/* Filters */}
        <div className="p-6 border-b bg-white">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by AWB, shipper, consignee, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ana-blue focus:border-transparent"
              />
            </div>
            
            {/* Status Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as CargoStatus | 'all')}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ana-blue focus:border-transparent appearance-none bg-white min-w-[200px]"
              >
                <option value="all">All Status</option>
                {Object.entries(STATUS_CONFIG).map(([status, config]) => (
                  <option key={status} value={status}>{config.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        {/* Package List */}
        <div className="flex-1 overflow-auto">
          <table className="w-full">
            <thead className="bg-gray-100 sticky top-0">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">AWB</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Priority</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Type</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Route</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Weight</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Location</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredPackages.map((pkg) => (
                <tr
                  key={pkg.awb}
                  onClick={() => setSelectedPackage(pkg)}
                  className="hover:bg-blue-50 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3 text-sm font-mono font-semibold text-blue-600">{pkg.awb}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={pkg.status} />
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-sm uppercase text-xs ${PRIORITY_COLORS[pkg.priority]}`}>
                      {pkg.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 capitalize">{pkg.type}</td>
                  <td className="px-4 py-3 text-sm font-medium">
                    {pkg.origin} → {pkg.destination}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{pkg.weight} kg</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{pkg.currentLocation}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">
                    {new Date(pkg.updatedAt).toLocaleTimeString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredPackages.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <PackageIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No packages found matching your search</p>
            </div>
          )}
        </div>
        
        {/* Package Detail Modal */}
        {selectedPackage && (
          <PackageDetailModal
            package={selectedPackage}
            onClose={() => setSelectedPackage(null)}
          />
        )}
      </div>
    </div>
  )
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: number; color: string }) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg bg-${color}-50`}>
          {icon}
        </div>
        <div>
          <p className="text-sm text-gray-600">{label}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: CargoStatus }) {
  const config = STATUS_CONFIG[status]
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-white text-xs font-medium ${config.color}`}>
      <span>{config.icon}</span>
      <span>{config.label}</span>
    </span>
  )
}

function PackageDetailModal({ package: pkg, onClose }: { package: Package; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="bg-gradient-to-r from-ana-blue to-blue-600 text-white p-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-1">Package Details</h3>
              <p className="text-xl font-mono">{pkg.awb}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="mt-4">
            <StatusBadge status={pkg.status} />
          </div>
        </div>
        
        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <InfoField label="Type" value={pkg.type} />
            <InfoField label="Priority" value={pkg.priority.toUpperCase()} />
            <InfoField label="Weight" value={`${pkg.weight} kg`} />
            <InfoField label="Volume" value={`${pkg.volume} m³`} />
            <InfoField label="Pieces" value={pkg.pieces.toString()} />
            <InfoField label="Description" value={pkg.description} />
          </div>
          
          {/* Route */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Route Information</h4>
            <div className="grid grid-cols-2 gap-4">
              <InfoField label="Origin" value={pkg.origin} />
              <InfoField label="Destination" value={pkg.destination} />
              <InfoField label="Shipper" value={pkg.shipper} />
              <InfoField label="Consignee" value={pkg.consignee} />
            </div>
          </div>
          
          {/* Flight Info */}
          {pkg.flightInfo && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Flight Information</h4>
              <div className="grid grid-cols-2 gap-4">
                <InfoField label="Flight Number" value={pkg.flightInfo.flightNumber} />
                <InfoField label="Scheduled" value={new Date(pkg.flightInfo.scheduledTime).toLocaleString()} />
              </div>
            </div>
          )}
          
          {/* Timeline */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Timeline</h4>
            <div className="space-y-3">
              {pkg.timeline.map((event, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-24 text-sm text-gray-500">
                    {new Date(event.timestamp).toLocaleTimeString()}
                  </div>
                  <div className="flex-1 bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <StatusBadge status={event.status} />
                    </div>
                    <p className="text-sm text-gray-600">{event.location}</p>
                    {event.notes && <p className="text-sm text-gray-500 mt-1">{event.notes}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function InfoField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className="text-sm font-medium text-gray-900">{value}</p>
    </div>
  )
}
