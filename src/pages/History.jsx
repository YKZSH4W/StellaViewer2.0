import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Download, Plus, Calendar, ChevronLeft, ChevronRight, TrendingUp, Timer, AlertTriangle } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { scanHistory, baselineHistory, statsCards } from '../data/mockData'
import { StatusBadge, HealthBar } from '../components/ui'

const TABS = ['Historial de Escaneos', 'Líneas Base de Referencia']

export default function History() {
  const { isDark } = useTheme()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState(0)

  const text = isDark ? 'text-white' : 'text-light-text'
  const muted = isDark ? 'text-dark-muted' : 'text-light-muted'
  const card = isDark ? 'bg-dark-card border-dark-border' : 'bg-light-card border-light-border shadow-sm'
  const border = isDark ? 'border-dark-border' : 'border-light-border'
  const bg = isDark ? 'bg-dark-bg' : 'bg-light-bg'
  const filterBtn = `flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors`

  const scanFilters = ['Saludable', 'Crítico', 'Últimos 30 días']
  const baseFilters = ['Activo', 'Inactivo', 'Últimos 30 días']
  const filters = activeTab === 0 ? scanFilters : baseFilters

  const filterColors = {
    'Saludable': 'border-status-healthy/40 text-status-healthy',
    'En riesgo':  'border-status-risk/40 text-status-risk',
    'Crítico':    'border-status-critical/40 text-status-critical',
    'Activo':     'border-status-healthy/40 text-status-healthy',
    'Inactivo':   `border-current ${muted}`,
    'Últimos 30 días': isDark ? 'border-dark-border text-dark-muted' : 'border-light-border text-light-muted',
  }

  const filterDots = {
    'Saludable': 'bg-status-healthy',
    'En riesgo':  'bg-status-risk',
    'Crítico':    'bg-status-critical',
    'Activo':     'bg-status-healthy',
    'Inactivo':   'bg-status-inactive',
  }

  const statIcons = [TrendingUp, Timer, AlertTriangle]

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className={`text-2xl font-bold ${text}`}>Historial de Escaneos</h1>
          <p className={`text-sm mt-0.5 max-w-sm ${muted}`}>
            Visualice y gestione los registros de análisis espectrales realizados en campo y laboratorio.
          </p>
        </div>
        <div className="flex gap-2">
          <button className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border transition-colors
            ${isDark ? 'border-dark-border text-white hover:bg-white/5' : 'border-light-border text-light-text hover:bg-gray-50'}`}>
            <Download size={14} /> Exportar PDF
          </button>
          <button
            onClick={() => navigate('/new-scan')}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-brand-green text-dark-bg hover:bg-brand-greenLight transition-colors">
            <Plus size={14} /> Nuevo Análisis
          </button>
        </div>
      </div>

      {/* Tabs + Filters */}
      <div className={`rounded-xl border mb-4 ${card}`}>
        {/* Tabs */}
        <div className={`flex border-b ${border}`}>
          {TABS.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className={`px-5 py-3.5 text-sm font-medium border-b-2 transition-colors -mb-px
                ${activeTab === i
                  ? 'border-brand-green text-brand-green'
                  : `border-transparent ${muted} hover:${text}`
                }`}>
              {tab}
            </button>
          ))}
        </div>
        {/* Quick Filters */}
        <div className={`flex items-center gap-2 px-5 py-3`}>
          <span className={`text-xs font-semibold uppercase tracking-wider mr-2 ${muted}`}>FILTROS RÁPIDOS:</span>
          {filters.map(f => (
            <button key={f} className={`${filterBtn} ${filterColors[f] || (isDark ? 'border-dark-border text-dark-muted' : 'border-light-border text-light-muted')}`}>
              {filterDots[f] && <span className={`w-1.5 h-1.5 rounded-full ${filterDots[f]}`} />}
              {f === 'Últimos 30 días' && <Calendar size={11} />}
              {f}
            </button>
          ))}
          <button className="ml-auto text-xs text-brand-green hover:underline font-medium">Limpiar filtros</button>
        </div>
      </div>

      {/* Table */}
      <div className={`rounded-xl border mb-4 ${card}`}>
        {activeTab === 0 ? (
          // Scan History Table
          <table className="w-full">
            <thead>
              <tr className={`text-[10px] font-semibold tracking-widest uppercase border-b ${border} ${muted}`}>
                <th className="text-left px-5 py-3">ID</th>
                <th className="text-left px-5 py-3">Perfil de Cultivo</th>
                <th className="text-left px-5 py-3">Fecha</th>
                <th className="text-left px-5 py-3">Puntuación de Salud</th>
                <th className="text-left px-5 py-3">Estado</th>
              </tr>
            </thead>
            <tbody>
              {scanHistory.map((row) => (
                <tr key={row.id} className={`border-t ${border} hover:bg-white/2 transition-colors cursor-pointer`}>
                  <td className="px-5 py-4">
                    <span className="font-mono text-sm text-brand-green">{row.id}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-base
                        ${isDark ? 'bg-dark-border' : 'bg-gray-100'}`}>
                        {row.icon}
                      </div>
                      <div>
                        <p className={`text-sm font-medium ${text}`}>{row.crop}</p>
                        <p className={`text-xs ${muted}`}>{row.location}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className={`text-sm ${text}`}>{row.date}</p>
                    <p className={`text-xs ${muted}`}>{row.time}</p>
                  </td>
                  <td className="px-5 py-4 w-48">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-sm font-bold font-mono
                        ${row.statusColor === 'healthy' ? 'text-status-healthy'
                          : row.statusColor === 'risk' ? 'text-status-risk'
                          : 'text-status-critical'}`}>
                        {row.health}%
                      </span>
                      <span className={`text-xs ${muted}`}>{row.label}</span>
                    </div>
                    <HealthBar value={row.health} color={row.statusColor} />
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={row.status} color={row.statusColor} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          // Baseline Table
          <table className="w-full">
            <thead>
              <tr className={`text-[10px] font-semibold tracking-widest uppercase border-b ${border} ${muted}`}>
                <th className="text-left px-5 py-3">ID</th>
                <th className="text-left px-5 py-3">Perfil de Cultivo</th>
                <th className="text-left px-5 py-3">Fecha Creación</th>
                <th className="text-left px-5 py-3">Total Muestras</th>
                <th className="text-left px-5 py-3">Estado</th>
              </tr>
            </thead>
            <tbody>
              {baselineHistory.map((row) => (
                <tr key={row.id} className={`border-t ${border} hover:bg-white/2 transition-colors cursor-pointer`}>
                  <td className="px-5 py-4">
                    <span className="font-mono text-sm text-brand-green">{row.id}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-base
                        ${isDark ? 'bg-dark-border' : 'bg-gray-100'}`}>
                        {row.icon}
                      </div>
                      <div>
                        <p className={`text-sm font-medium ${text}`}>{row.crop}</p>
                        <p className={`text-xs ${muted}`}>{row.location}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className={`text-sm ${text}`}>{row.date}</p>
                    <p className={`text-xs ${muted}`}>{row.time}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-sm font-bold font-mono ${text}`}>{row.samples}</span>
                    <span className={`text-sm ${muted}`}> Muestras</span>
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={row.status} color={row.statusColor} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Pagination */}
        <div className={`flex items-center justify-between px-5 py-3 border-t ${border}`}>
          <p className={`text-xs ${muted}`}>
            Mostrando 1-{activeTab === 0 ? 3 : 4} de 128 escaneos
          </p>
          <div className="flex items-center gap-1">
            <button className={`w-7 h-7 rounded flex items-center justify-center ${muted} hover:text-white transition-colors`}>
              <ChevronLeft size={14} />
            </button>
            {[1, 2, 3].map(n => (
              <button key={n} className={`w-7 h-7 rounded text-xs font-medium transition-colors
                ${n === 1 ? 'bg-brand-green text-dark-bg' : `${muted} hover:bg-white/5`}`}>
                {n}
              </button>
            ))}
            <span className={`px-1 text-sm ${muted}`}>...</span>
            <button className={`w-7 h-7 rounded text-xs font-medium ${muted} hover:bg-white/5 transition-colors`}>32</button>
            <button className={`w-7 h-7 rounded flex items-center justify-center ${muted} hover:text-white transition-colors`}>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4">
        {statsCards.map((s, i) => {
          const Icon = statIcons[i]
          const subCls = s.subColor === 'green' ? 'text-brand-green' : s.subColor === 'red' ? 'text-status-critical' : muted

          return (
            <div key={s.label} className={`rounded-xl p-5 border ${card}`}>
              <div className="flex items-start justify-between mb-3">
                <p className={`text-[10px] font-semibold tracking-widest uppercase ${muted}`}>{s.label}</p>
                <Icon size={16} className={muted} />
              </div>
              <p className={`text-3xl font-bold font-mono ${text}`}>
                {s.value}<span className="text-lg font-medium ml-0.5">{s.unit}</span>
              </p>
              <p className={`text-xs mt-1.5 ${subCls}`}>{s.sub}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
