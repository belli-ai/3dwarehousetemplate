import type { Building, Zone, Road, TruckYard, CargoGate } from './types'

export const cargoBuilding8: Building = {
  id: 'building-8',
  name: 'No.8 Cargo Building',
  nameJa: '第8貨物ビル',
  position: [0, 0, 0],
  size: [200, 15, 180],
  exterior: {
    material: 'corrugated_metal',
    color: '#B0B0B0',
    hasCanopy: true,
    loadingDocks: [
      { id: 'dock-8-1', position: [-80, 0, 92], width: 10, height: 5, hasCanopy: true },
      { id: 'dock-8-2', position: [-60, 0, 92], width: 10, height: 5, hasCanopy: true },
      { id: 'dock-8-3', position: [-40, 0, 92], width: 10, height: 5, hasCanopy: true },
      { id: 'dock-8-4', position: [-20, 0, 92], width: 10, height: 5, hasCanopy: true },
      { id: 'dock-8-5', position: [20, 0, 92], width: 10, height: 5, hasCanopy: true },
      { id: 'dock-8-6', position: [40, 0, 92], width: 10, height: 5, hasCanopy: true },
      { id: 'dock-8-7', position: [60, 0, 92], width: 10, height: 5, hasCanopy: true },
      { id: 'dock-8-8', position: [80, 0, 92], width: 10, height: 5, hasCanopy: true },
      { id: 'dock-8-9', position: [20, 0, -92], width: 10, height: 5, hasCanopy: true },
      { id: 'dock-8-10', position: [50, 0, -92], width: 10, height: 5, hasCanopy: true },
      { id: 'dock-8-11', position: [80, 0, -92], width: 10, height: 5, hasCanopy: true },
      { id: 'dock-8-12', position: [102, 0, -30], width: 10, height: 5, hasCanopy: true },
      { id: 'dock-8-13', position: [102, 0, 30], width: 10, height: 5, hasCanopy: true },
    ],
  },
  interior: {
    zones: [
      {
        id: 'import-area',
        name: 'Import area',
        nameJa: '輸入エリア',
        position: [-50, 0.5, 45],
        size: [95, 0.5, 85],
        color: '#4A9B8A',
        category: 'import',
        floor: 1,
        description: 'Main import processing area - IACT',
        area: 8075,
        handlingCompany: 'IACT',
      },
      {
        id: 'import-counter',
        name: 'Import counter',
        nameJa: '輸入カウンター',
        position: [-30, 0.6, 15],
        size: [28, 0.5, 18],
        color: '#3D8B7A',
        category: 'import',
        floor: 1,
        description: 'Import documentation counter',
        area: 504,
      },
      {
        id: 'automatic-rack',
        name: 'Automatic rack',
        nameJa: '自動ラック',
        position: [-60, 0.6, 35],
        size: [35, 0.5, 35],
        color: '#3D8B7A',
        category: 'import',
        floor: 1,
        description: 'Automated storage rack system',
        area: 1225,
      },
      {
        id: 'agf-area',
        name: 'AGF area',
        nameJa: 'AGFエリア',
        position: [-60, 0.6, 75],
        size: [35, 0.5, 25],
        color: '#3D8B7A',
        category: 'import',
        floor: 1,
        description: 'Automated Guided Forklift area',
        area: 875,
      },
      {
        id: 'export-area',
        name: 'Export area',
        nameJa: '輸出エリア',
        position: [50, 0.5, 0],
        size: [95, 0.5, 175],
        color: '#5B9BD5',
        category: 'export',
        floor: 1,
        description: 'Main export processing area - ANA',
        area: 16625,
      },
      {
        id: 'export-counter',
        name: 'Export counter',
        nameJa: '輸出カウンター',
        position: [25, 0.6, -65],
        size: [30, 0.5, 22],
        color: '#4A8AC4',
        category: 'export',
        floor: 1,
        description: 'Export documentation counter',
        area: 660,
      },
      {
        id: 'valuables-storage',
        name: 'Valuables/animal storage',
        nameJa: '貴重品・動物庫',
        position: [25, 0.6, -40],
        size: [32, 0.5, 24],
        color: '#4A8AC4',
        category: 'special',
        floor: 1,
        description: 'Secure storage for valuables and animals',
        area: 768,
      },
      {
        id: 'temperature-controlled',
        name: 'Temperature-control facility',
        nameJa: '温度管理施設 1,644㎡',
        position: [20, 0.6, -10],
        size: [45, 0.5, 45],
        color: '#9CA3AF',
        category: 'special',
        floor: 1,
        description: 'Temperature controlled storage (1,644㎡)',
        area: 1644,
      },
      {
        id: 'ana-acceptance',
        name: 'ANA flights acceptance area',
        nameJa: 'ANA便 受託エリア',
        position: [70, 0.6, -65],
        size: [50, 0.5, 28],
        color: '#4A8AC4',
        category: 'export',
        floor: 1,
        description: 'ANA flight cargo acceptance area',
        area: 1400,
      },
      {
        id: 'dangerous-goods',
        name: 'Dangerous Goods storage',
        nameJa: '危険物置場',
        position: [65, 0.6, -35],
        size: [38, 0.5, 22],
        color: '#4A8AC4',
        category: 'export',
        floor: 1,
        description: 'Hazardous materials storage',
        area: 836,
      },
      {
        id: 'chs-buildup',
        name: 'CHS 7 build-up areas',
        nameJa: 'CHS 積み付け場 7箇所',
        position: [75, 0.6, 10],
        size: [45, 0.5, 55],
        color: '#4A8AC4',
        category: 'export',
        floor: 1,
        description: 'CHS loading/stowage area (7 locations)',
        area: 2475,
      },
      {
        id: 'agv-area',
        name: 'AGV area',
        nameJa: 'AGVエリア',
        position: [60, 0.6, 55],
        size: [45, 0.5, 40],
        color: '#4A8AC4',
        category: 'export',
        floor: 1,
        description: 'Automated Guided Vehicle area',
        area: 1800,
      },
    ],
    floors: [{ level: 1, height: 15, zones: [] }],
  },
}

export const cargoBuilding7: Building = {
  id: 'building-7',
  name: 'No.7 Cargo Building',
  nameJa: '第7貨物ビル',
  position: [220, 0, -20],
  size: [100, 15, 130],
  exterior: {
    material: 'corrugated_metal',
    color: '#B0B0B0',
    hasCanopy: true,
    loadingDocks: [
      { id: 'dock-7-1', position: [-30, 0, 67], width: 10, height: 5, hasCanopy: true },
      { id: 'dock-7-2', position: [-10, 0, 67], width: 10, height: 5, hasCanopy: true },
      { id: 'dock-7-3', position: [10, 0, 67], width: 10, height: 5, hasCanopy: true },
      { id: 'dock-7-4', position: [30, 0, 67], width: 10, height: 5, hasCanopy: true },
    ],
  },
  interior: {
    zones: [
      {
        id: 'refrigerator',
        name: 'Refrigerator 100㎡',
        nameJa: '冷蔵庫 100㎡',
        position: [-35, 0.5, -45],
        size: [28, 0.5, 35],
        color: '#6B7280',
        category: 'storage',
        floor: 1,
        description: 'Refrigerated storage (100㎡)',
        area: 100,
      },
      {
        id: 'multi-functional',
        name: 'Multi-function area',
        nameJa: '多機能エリア',
        position: [0, 0.5, -45],
        size: [38, 0.5, 35],
        color: '#9CA3AF',
        category: 'storage',
        floor: 1,
        description: 'Multi-functional storage area',
        area: 1330,
      },
      {
        id: 'foreign-carrier',
        name: 'Foreign carrier flights',
        nameJa: '外航便',
        position: [10, 0.5, 20],
        size: [80, 0.5, 80],
        color: '#9CA3AF',
        category: 'storage',
        floor: 1,
        description: 'Foreign carrier flight cargo area',
        area: 6400,
      },
      {
        id: 'chs-building7',
        name: 'CHS',
        nameJa: 'CHS',
        position: [38, 0.6, -45],
        size: [28, 0.5, 28],
        color: '#6B7280',
        category: 'storage',
        floor: 1,
        description: 'CHS area',
        area: 784,
      },
    ],
    floors: [{ level: 1, height: 15, zones: [] }],
  },
}

// 画像に基づいた道路レイアウト
export const roads: Road[] = [
  // ========== 上部の曲線道路（左上から右上へ）==========
  // 左上の斜め道路
  { id: 'top-curve-1', path: [[-350, -280], [-300, -250]], width: 12, type: 'two_way' },
  { id: 'top-curve-2', path: [[-300, -250], [-250, -220]], width: 12, type: 'two_way' },
  { id: 'top-curve-3', path: [[-250, -220], [-200, -200]], width: 12, type: 'two_way' },
  // 中央上部の曲線
  { id: 'top-curve-4', path: [[-200, -200], [-150, -180], [-100, -165]], width: 12, type: 'two_way' },
  { id: 'top-curve-5', path: [[-100, -165], [-50, -155], [0, -150]], width: 12, type: 'two_way' },
  { id: 'top-curve-6', path: [[0, -150], [50, -145], [100, -140]], width: 12, type: 'two_way' },
  // 右上の道路
  { id: 'top-curve-7', path: [[100, -140], [150, -140], [200, -145]], width: 12, type: 'two_way' },
  { id: 'top-curve-8', path: [[200, -145], [280, -160], [350, -200]], width: 12, type: 'two_way' },
  
  // ========== 左側の道路（Northern cargo gateから）==========
  // ゲートからの道路
  { id: 'left-gate-road', path: [[-280, 20], [-240, 25], [-200, 30]], width: 12, type: 'two_way' },
  // 曲がって下へ
  { id: 'left-bend-1', path: [[-200, 30], [-180, 35], [-165, 45]], width: 12, type: 'two_way' },
  // Truck yardへ
  { id: 'left-to-yard', path: [[-165, 45], [-140, 45], [-120, 45]], width: 12, type: 'two_way' },
  
  // ========== Building 8 周辺 ==========
  // 上側（北側）Truck yard アクセス
  { id: 'b8-north', path: [[50, -140], [50, -115]], width: 15, type: 'two_way' },
  // 左側 Truck yard
  { id: 'b8-left-yard', path: [[-120, 45], [-110, 45]], width: 10, type: 'two_way' },
  // 下側の道路
  { id: 'b8-south-1', path: [[-100, 115], [-50, 115], [0, 115]], width: 12, type: 'two_way' },
  { id: 'b8-south-2', path: [[0, 115], [50, 115], [100, 115]], width: 12, type: 'two_way' },
  // 右側の道路
  { id: 'b8-east', path: [[115, 90], [115, 50], [115, 0], [115, -50], [115, -95]], width: 10, type: 'one_way' },
  
  // ========== Building 8 と Building 7 の間 ==========
  { id: 'between-buildings', path: [[115, -95], [140, -95], [170, -95]], width: 12, type: 'two_way' },
  
  // ========== Building 7 周辺 ==========
  // 上側 Truck yard アクセス
  { id: 'b7-north', path: [[220, -145], [220, -115]], width: 12, type: 'two_way' },
  // 下側
  { id: 'b7-south', path: [[170, 60], [220, 60], [270, 60]], width: 10, type: 'two_way' },
  // 右側のカーブ道路
  { id: 'b7-east-1', path: [[280, 60], [300, 40], [310, 10]], width: 10, type: 'one_way' },
  { id: 'b7-east-2', path: [[310, 10], [315, -30], [310, -70]], width: 10, type: 'one_way' },
  { id: 'b7-east-3', path: [[310, -70], [300, -100], [280, -120]], width: 10, type: 'one_way' },
  
  // ========== 下部の道路 ==========
  // 左下の曲線
  { id: 'bottom-left-1', path: [[-280, 80], [-260, 100], [-230, 115]], width: 10, type: 'two_way' },
  { id: 'bottom-left-2', path: [[-230, 115], [-180, 120], [-130, 120]], width: 10, type: 'two_way' },
  // 右下の曲線  
  { id: 'bottom-right-1', path: [[270, 60], [300, 80], [320, 110]], width: 10, type: 'one_way' },
  { id: 'bottom-right-2', path: [[320, 110], [330, 150], [320, 190]], width: 10, type: 'one_way' },
]

// Truck yards
export const truckYards: TruckYard[] = [
  {
    id: 'truck-yard-8-top',
    position: [50, 0, -107],
    size: [90, 0.3, 18],
    entryPoints: [[50, -125]],
    exitPoints: [[50, -95]],
    label: 'Truck yard',
  },
  {
    id: 'truck-yard-8-left',
    position: [-112, 0, 45],
    size: [18, 0.3, 70],
    entryPoints: [[-130, 45]],
    exitPoints: [[-100, 45]],
    label: 'Truck yard',
  },
  {
    id: 'truck-yard-7',
    position: [220, 0, -107],
    size: [70, 0.3, 18],
    entryPoints: [[220, -125]],
    exitPoints: [[220, -95]],
    label: 'Truck yard',
  },
]

// Cargo gate
export const cargoGate: CargoGate = {
  id: 'northern-gate',
  position: [-280, 0, 20],
  lanes: 4,
  width: 40,
  label: 'Northern cargo gate',
}

export const allZones: Zone[] = [
  ...cargoBuilding8.interior.zones,
  ...cargoBuilding7.interior.zones,
]

export const allBuildings: Building[] = [cargoBuilding8, cargoBuilding7]
