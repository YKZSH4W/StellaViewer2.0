import { useNavigate } from 'react-router-dom'
import {
  AreaChart, Area, RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts'
import { Download, Plus, MoreVertical, Heart, Leaf, Zap, FlaskConical, TrendingUp, TrendingDown } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { lastAnalysis, spectralCurveData, radarData, recentAnalysis } from '../data/mockData'
import { StatusBadge, HealthBar, Button, ContentBar, StatusBars } from '../components/ui'

export default function Dashboard() {
  const { isDark } = useTheme()
  const navigate = useNavigate()

  const card = isDark
    ? 'bg-dark-card border-dark-border'
    : 'bg-light-card border-light-border shadow-sm'
  const text = isDark ? 'text-white' : 'text-light-text'
  const muted = isDark ? 'text-dark-muted' : 'text-light-muted'
  const border = isDark ? 'border-dark-border' : 'border-light-border'

  const metricCards = [
    {
      label: 'SALUD GENERAL',
      Icon: Heart,
      value: <><span className="text-3xl font-bold font-mono">{lastAnalysis.healthScore}</span><span className={`text-lg ml-1 ${muted}`}>%</span></>,
      sub: (
        <div className="mt-3 space-y-2">
          <HealthBar value={lastAnalysis.healthScore} color="healthy" />
          <p className="text-xs text-brand-green flex items-center gap-1">
            <TrendingUp size={11} /> {lastAnalysis.healthDelta} vs. muestra
          </p>
        </div>
      )
    },
    {
      label: 'ÍNDICE CLOROFILA',
      Icon: Leaf,
      value: <><span className="text-3xl font-bold font-mono">{lastAnalysis.chlorophyll}</span><span className={`text-xs ml-1 ${muted}`}>μg/cm²</span></>,
      sub: (
        <div className="mt-3 space-y-1">
          <ContentBar value={5} color="bg-brand-green"/>
        </div>
      )
    },
    {
      label: 'NIVEL DE ESTRÉS',
      Icon: Zap,
      iconColor: 'text-status-risk',
      value: <span className="text-2xl font-bold">{lastAnalysis.stressLevel}</span>,
      sub: (
        <div className="mt-3 space-y-1">
          <StatusBars value={2} />
          <p className={`text-xs ${muted}`}>Requiere monitoreo hídrico</p>
        </div>
      )
    },
    {
      label: 'NITRÓGENO',
      Icon: FlaskConical,
      iconColor: 'text-blue-500',
      value: <span className="text-2xl font-bold">{lastAnalysis.nitrogen}</span>,
      sub: (
        <div className="mt-3 space-y-1">
          <ContentBar value={-200} color="bg-blue-500"/>
        </div>
      )
    },
  ]

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-brand-green text-sm font-semibold tracking-wide">
            ÚLTIMO ANÁLISIS: ID #{lastAnalysis.id}
          </p>
          <p className={`text-sm ${muted}`}>Resumen de Diagnóstico</p>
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

      {/* Metric Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {metricCards.map(({ label, Icon, iconColor, value, sub }) => (
          <div key={label} className={`rounded-xl p-4 border ${card}`}>
            <div className="flex items-center justify-between mb-2">
              <p className={`text-[10px] font-semibold tracking-widest uppercase ${muted}`}>{label}</p>
              <Icon size={16} className={iconColor || 'text-brand-green'} />
            </div>
            <div className={text}>{value}</div>
            {sub}
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-4 gap-4 mb-4">
        {/* Spectral Curve – 2/3 */}
        <div className={`col-span-3 rounded-xl p-5 border ${card}`}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className={`text-sm font-semibold ${text}`}>Curva de Reflectancia Espectral</p>
              <p className={`text-xs ${muted}`}>Comparativa de firma espectral vs. Línea base regional</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className={`flex items-center gap-1.5 ${muted}`}><span className="w-2 h-2 rounded-full bg-brand-green inline-block" /> Escaneo</span>
              <span className={`flex items-center gap-1.5 ${muted}`}><span className="w-2 h-2 rounded-full bg-blue-400 inline-block" /> Muestra</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={spectralCurveData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
              <defs>
                <linearGradient id="gradEscaneo" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2DD4BF" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2DD4BF" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="gradMuestra" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#60A5FA" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#60A5FA" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <XAxis dataKey="nm" tick={{ fontSize: 12, fill: isDark ? '#8B949E' : '#94A3B8' }} interval={1} axisLine={true} tickLine={false}/>
              <YAxis tick={{ fontSize: 10, fill: isDark ? '#8B949E' : '#94A3B8' }} axisLine={true} tickLine={false} />
              <Tooltip
                contentStyle={{ background: isDark ? '#161B22' : '#fff', border: `1px solid ${isDark ? '#21262D' : '#E2E8F0'}`, borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: isDark ? '#C9D1D9' : '#1E293B' }}
              />
              <Area type="monotone" dataKey="escaneo" stroke="#2DD4BF" strokeWidth={2} fill="url(#gradEscaneo)" dot={false} activeDot={{ r: 4, fill: '#2DD4BF' }} />
              <Area type="monotone" dataKey="muestra" stroke="#60A5FA" strokeWidth={1.5} fill="url(#gradMuestra)" dot={false} activeDot={{ r: 4, fill: '#60A5FA' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Radar – 1/3 */}
        <div className={`rounded-xl p-5 border ${card}`}>
          <div className="mb-3">
            <p className={`text-sm font-semibold ${text}`}>Multivariate Health</p>
            <div className="flex gap-3 text-xs mt-1">
              <span className={`flex items-center gap-1 ${muted}`}><span className="w-2 h-2 rounded-full bg-brand-green inline-block" /> Escaneo</span>
              <span className={`flex items-center gap-1 ${muted}`}><span className="w-2 h-2 rounded-full bg-blue-400 inline-block" /> Muestra</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke={isDark ? '#21262D' : '#E2E8F0'} />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: isDark ? '#8B949E' : '#94A3B8' }} />
              <Radar name="Escaneo" dataKey="escaneo" stroke="#2DD4BF" fill="#2DD4BF" fillOpacity={0.2} />
              <Radar name="Muestra" dataKey="muestra" stroke="#60A5FA" fill="#60A5FA" fillOpacity={0.1} />
              <Tooltip
                contentStyle={{ background: isDark ? '#161B22' : '#fff', border: `1px solid ${isDark ? '#21262D' : '#E2E8F0'}`, borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: isDark ? '#C9D1D9' : '#1E293B' }}
              />
            </RadarChart>
          </ResponsiveContainer>
          <div className={`flex justify-between items-center pt-3 mt-3 border-t ${border}`}>
            <p className={`text-sm ${muted}`}>Similitud con muestra</p>
            <p className="text-brand-green font-bold text-sm">{lastAnalysis.similarity}%</p>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-4 gap-4">
        {/* Recent Analysis Table – 2/3 */}
        <div className={`col-span-3 rounded-xl border ${card}`}>
          <div className={`flex items-center justify-between px-5 py-4 border-b ${border}`}>
            <p className={`text-sm font-semibold ${text}`}>Análisis Recientes</p>
            <button onClick={() => navigate('/history')} className="text-sm text-brand-green hover:underline font-medium">
              Ver todo el historial
            </button>
          </div>
          <table className="w-full">
            <thead>
              <tr className={`text-[10px] font-semibold tracking-widest uppercase ${muted}`}>
                <th className="text-left px-5 py-3">Muestra</th>
                <th className="text-left px-5 py-3">Fecha</th>
                <th className="text-left px-5 py-3">Salud</th>
                <th className="text-left px-5 py-3">Estado</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {recentAnalysis.map((row, i) => (
                <tr key={row.id} className={`border-t ${border} hover:bg-white/2 transition-colors`}>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-base
                        ${isDark ? 'bg-dark-border' : 'bg-gray-100'}`}>
                        {row.icon}
                      </div>
                      <span className={`text-sm font-medium ${text}`}>{row.name}</span>
                    </div>
                  </td>
                  <td className={`px-5 py-4 text-sm ${muted}`}>{row.date}</td>
                  <td className={`px-5 py-4 text-sm font-mono font-medium ${text}`}>{row.health}%</td>
                  <td className="px-5 py-4">
                    <StatusBadge
                      status={row.status}
                      color={row.status === 'Saludable' ? 'healthy' : 'risk'}
                    />
                  </td>
                  <td className="px-5 py-4">
                    <button className={`${muted} hover:text-white transition-colors`}><MoreVertical size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recommendations – 1/3 */}
        <div className={`rounded-xl p-5 border ${card}`}>
          <div className="flex items-start gap-3 mb-4">
            <div className="w-9 h-9 rounded-full bg-brand-green/20 flex items-center justify-center shrink-0">
              <span className="text-base">🔬</span>
            </div>
            <div>
              <p className={`text-sm font-semibold ${text}`}>Recomendaciones</p>
              <p className={`text-xs ${muted}`}>Estrés hídrico</p>
            </div>
          </div>
          <p className={`text-sm leading-relaxed ${muted}`}>
            "La desviación en el Red Edge (705nm) sugiere un inicio temprano de estrés hídrico no visible al ojo humano. Se recomienda ajustar el riego por goteo en las próximas 48 horas para prevenir caída de biomasa."
          </p>
        </div>
      </div>
    </div>
  )
}
