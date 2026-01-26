export type ViewMode = 'airport' | 'exterior' | 'building-exterior' | 'interior' | 'layout'

export type PixelType = 'background' | 'runway' | 'building_yellow' | 'building_red' | 'apron' | 'taxiway' | 'terminal' | 'warehouse' | 'concrete' | 'grass' | 'road' | 'unknown'

export type PixelGrid = {
  width: number
  height: number
  data: PixelType[][]
}

export type BoundingBox = {
  minX: number
  maxX: number
  minZ: number
  maxZ: number
}

export type ProblemAlert = {
  id: string
  position: [number, number, number]
  type: 'delay' | 'problem' | 'warning'
  severity: 'low' | 'medium' | 'high'
  message: string
  zoneId?: string
  buildingId?: string
  timestamp: Date
}

export type ZoneCategory = 'import' | 'export' | 'storage' | 'office' | 'special'

export type RoadType = 'two_way' | 'one_way'

export type LoadingDock = {
  id: string
  position: [number, number, number]
  width: number
  height: number
  hasCanopy: boolean
}

export type Floor = {
  level: number
  height: number
  zones: Zone[]
}

export type Zone = {
  id: string
  name: string
  nameJa?: string
  position: [number, number, number]
  size: [number, number, number]
  color: string
  category: ZoneCategory
  floor: number
  description?: string
  area?: number
  handlingCompany?: string
}

export type Building = {
  id: string
  name: string
  nameJa?: string
  position: [number, number, number]
  size: [number, number, number]
  exterior: {
    material: 'corrugated_metal' | 'smooth_panel'
    color: string
    hasCanopy: boolean
    loadingDocks: LoadingDock[]
  }
  interior: {
    zones: Zone[]
    floors: Floor[]
  }
}

export type TrafficArrow = {
  id: string
  position: [number, number, number]
  direction: number
  type: 'entry' | 'exit' | 'flow'
}

export type Road = {
  id: string
  path: [number, number][]
  width: number
  type: RoadType
  arrows?: TrafficArrow[]
  label?: string
}

export type TruckYard = {
  id: string
  position: [number, number, number]
  size: [number, number, number]
  entryPoints: [number, number][]
  exitPoints: [number, number][]
  label?: string
}

export type CargoGate = {
  id: string
  position: [number, number, number]
  lanes: number
  width: number
  label?: string
}
