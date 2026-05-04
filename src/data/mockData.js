// Dashboard data
export const lastAnalysis = {
  id: 'SPM-98234',
  healthScore: 78,
  healthDelta: '+2.4%',
  chlorophyll: 42.3,
  stressLevel: 'Medio',
  stressColor: 'risk',
  nitrogen: 'Bajo',
  similarity: 92.4,
}

export const spectralCurveData = [
  { nm: '410nm', escaneo: 12, muestra: 8 },
  { nm: '435nm', escaneo: 18, muestra: 13 },
  { nm: '460nm', escaneo: 28, muestra: 22 },
  { nm: '485nm', escaneo: 55, muestra: 48 },
  { nm: '510nm', escaneo: 38, muestra: 32 },
  { nm: '535nm', escaneo: 25, muestra: 20 },
  { nm: '560nm', escaneo: 42, muestra: 38 },
  { nm: '585nm', escaneo: 68, muestra: 60 },
  { nm: '610nm', escaneo: 75, muestra: 68 },
  { nm: '645nm', escaneo: 72, muestra: 65 },
  { nm: '680nm', escaneo: 70, muestra: 62 },
  { nm: '705nm', escaneo: 74, muestra: 66 },
  { nm: '730nm', escaneo: 78, muestra: 70 },
  { nm: '760nm', escaneo: 78, muestra: 70 },
  { nm: '810nm', escaneo: 78, muestra: 70 },
  { nm: '860nm', escaneo: 78, muestra: 70 },
  { nm: '900nm', escaneo: 78, muestra: 70 },
  { nm: '940nm', escaneo: 78, muestra: 70 }
]

export const radarData = [
  { subject: 'VIGOR', escaneo: 80, muestra: 65 },
  { subject: 'C-B', escaneo: 70, muestra: 58 },
  { subject: 'C-A', escaneo: 85, muestra: 72 },
  { subject: 'K', escaneo: 60, muestra: 50 },
  { subject: 'CO₂', escaneo: 75, muestra: 63 },
]

export const recentAnalysis = [
  { id: 1, name: 'Maíz Gen-4B', date: '24-08-2025', health: 78, status: 'Saludable', icon: '🌽' },
  { id: 2, name: 'Soja Prime-X', date: '22-07-2025', health: 62, status: 'En Riesgo', icon: '🌿' },
  { id: 3, name: 'Maíz Gen. 3', date: '22-07-2025', health: 72, status: 'En Riesgo', icon: '🌽' }
]

// History data
export const scanHistory = [
  { id: '#SCN-8825', crop: 'Trigo de Invierno', location: 'Lote Norte A-12', date: '24-05-2026', time: '09:45 AM', health: 92, status: 'Saludable', statusColor: 'healthy', label: 'Óptimo', icon: '🌾' },
  { id: '#SCN-8824', crop: 'Maíz Gen. 3', location: 'Invernadero B', date: '22-05-2026', time: '14:12 PM', health: 64, status: 'En Riesgo', statusColor: 'risk', label: 'Estrés hídrico', icon: '🌽' },
  { id: '#SCN-8823', crop: 'Soja Organica', location: 'Parcela Experimental', date: '20-05-2026', time: '11:30 AM', health: 12, status: 'Crítico', statusColor: 'critical', label: 'Infección fúngica', icon: '🌿' },
  { id: '#SCN-8740', crop: 'Trigo de Invierno', location: 'Lote Sur B-04', date: '10-02-2023', time: '6:50 PM', health: 88, status: 'Saludable', statusColor: 'healthy', label: 'Óptimo', icon: '🌾' },
]

export const baselineHistory = [
  { id: '#SMP-8824', crop: 'Trigo de Invierno', location: 'Lote Norte A-12', date: '24-05-2026', time: '9:45 AM', samples: 45, status: 'Activo', statusColor: 'healthy', icon: '🌾' },
  { id: '#SMP-8823', crop: 'Maíz Gen. 3', location: 'Invernadero B', date: '22-05-2024', time: '2:12 PM', samples: 2, status: 'Inactivo', statusColor: 'inactive', icon: '🌽' },
  { id: '#SMP-8822', crop: 'Soja Organica', location: 'Parcela Experimental', date: '20-05-2023', time: '11:30 AM', samples: 31, status: 'Activo', statusColor: 'healthy', icon: '🌿' },
  { id: '#SMP-8821', crop: 'Trigo de Invierno', location: 'Lote Sur B-04', date: '10-02-2023', time: '6:50 PM', samples: 129, status: 'Activo', statusColor: 'healthy', icon: '🌾' },
]

export const statsCards = [
  { label: 'TASA DE PRECISIÓN', value: '99.4', unit: '%', sub: '+0.2% desde el mes pasado', subColor: 'green', icon: 'trending-up' },
  { label: 'ESCANEO PROMEDIO', value: '1.2', unit: 's', sub: 'Procesamiento espectral ultra rápido', subColor: 'muted', icon: 'timer' },
  { label: 'ALERTAS ACTIVAS', value: '03', unit: '', sub: 'Requiere atención inmediata', subColor: 'red', icon: 'alert-triangle' },
]

export const cropOptions = [
  'Tomate (Cherry)',
  'Trigo de Invierno',
  'Maíz Gen. 3',
  'Soja Organica',
  'Arroz Basmati',
  'Girasol HO',
]
