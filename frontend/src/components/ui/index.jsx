import { useTheme } from '../../hooks/useTheme'

// ─── Status Badge ─────────────────────────────────────────────────────────────
export function StatusBadge({ status, color }) {
  const colorMap = {
    healthy: 'bg-status-healthy/15 text-status-healthy border-status-healthy/30',
    risk:    'bg-status-risk/15 text-status-risk border-status-risk/30',
    critical:'bg-status-critical/15 text-status-critical border-status-critical/30',
    inactive:'bg-status-inactive/15 text-status-inactive border-status-inactive/30',
  }

  const dotMap = {
    healthy: 'bg-status-healthy',
    risk:    'bg-status-risk',
    critical:'bg-status-critical',
    inactive:'bg-status-inactive',
  }

  const cls = colorMap[color] || colorMap.inactive
  const dot = dotMap[color] || dotMap.inactive

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${cls}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {status}
    </span>
  )
}

// ─── Health Bar ───────────────────────────────────────────────────────────────
export function HealthBar({ value, color = 'healthy' }) {
  const { isDark } = useTheme()

  const barColor = {
    healthy: 'bg-status-healthy',
    risk:    'bg-status-risk',
    critical:'bg-status-critical',
  }[color] || 'bg-status-healthy'

  return (
    <div className={`w-full h-1.5 rounded-full ${isDark ? 'bg-dark-border' : 'bg-gray-200'}`}>
      <div
        className={`h-full rounded-full transition-all ${barColor}`}
        style={{ width: `${value}%` }}
      />
    </div>
  )
}

// ─── Content Bar ───────────────────────────────────────────────────────────────
export function ContentBar({ value, color }) {
  const { isDark } = useTheme()

  return (
    <>
      <div className="flex justify-between text-[10px] text-dark-muted">
        <span>Bajo</span><span>Óptimo</span><span>Exceso</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden flex">
        <div className={`w-1/3 ${isDark ? 'bg-dark-border' : 'bg-gray-200'}`} />
        <div className={`w-1/3 ${color}`} />
        <div className={`w-1/3 ${isDark ? 'bg-dark-border' : 'bg-gray-200'}`} />
      </div>
      <div className="flex justify-center">
        <div className={`w-0.5 h-2 ${color}`} style={{ marginLeft: value }} />
      </div>
    </>
  )
}

// ─── Status Bars ───────────────────────────────────────────────────────────────
export function StatusBars({ value }) {
  const { isDark } = useTheme()

  return (
    <>
      <div className="h-1.5 rounded-full overflow-hidden flex gap-1">
        <div className={`w-1/3 rounded-full ${value > 0 ? 'bg-brand-green' : isDark ? 'bg-dark-border' : 'bg-gray-200'}`} />
        <div className={`w-1/3 rounded-full ${value > 1 ? 'bg-status-risk' : isDark ? 'bg-dark-border' : 'bg-gray-200'}`} />
        <div className={`w-1/3 rounded-full ${value > 2 ? 'bg-status-critical' : isDark ? 'bg-dark-border' : 'bg-gray-200'} `} />
      </div>
    </>
  )
}

// ─── Stat Mini Card ───────────────────────────────────────────────────────────
export function StatCard({ label, value, unit, sub, subColor, icon: Icon }) {
  const { isDark } = useTheme()

  const subCls = {
    green: 'text-brand-green',
    red:   'text-status-critical',
    muted: isDark ? 'text-dark-muted' : 'text-light-muted',
  }[subColor] || (isDark ? 'text-dark-muted' : 'text-light-muted')

  return (
    <div className={`rounded-xl p-5 border
      ${isDark ? 'bg-dark-card border-dark-border' : 'bg-light-card border-light-border'}`}>
      <div className="flex items-start justify-between mb-3">
        <p className={`text-xs font-semibold tracking-widest uppercase
          ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
          {label}
        </p>
        {Icon && <Icon size={16} className={isDark ? 'text-dark-muted' : 'text-light-muted'} />}
      </div>
      <p className={`text-3xl font-bold font-mono ${isDark ? 'text-white' : 'text-light-text'}`}>
        {value}<span className="text-lg font-medium ml-0.5">{unit}</span>
      </p>
      <p className={`text-xs mt-1.5 ${subCls}`}>{sub}</p>
    </div>
  )
}

// ─── Section Title ────────────────────────────────────────────────────────────
export function PageHeader({ title, subtitle, children }) {
  const { isDark } = useTheme()
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-light-text'}`}>{title}</h1>
        {subtitle && (
          <p className={`text-sm mt-0.5 ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>{subtitle}</p>
        )}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  )
}

// ─── Button ───────────────────────────────────────────────────────────────────
export function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  const base = 'inline-flex items-center gap-2 font-medium rounded-lg transition-all duration-150 cursor-pointer'
  const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2 text-sm', lg: 'px-5 py-2.5 text-sm' }
  const variants = {
    primary: 'bg-brand-green text-dark-bg hover:bg-brand-greenLight',
    outline: 'border border-current text-current hover:bg-white/5',
    ghost:   'text-current hover:bg-white/5',
  }

  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}
