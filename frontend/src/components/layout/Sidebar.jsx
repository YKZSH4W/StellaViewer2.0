import { NavLink } from 'react-router-dom'
import { LayoutDashboard, ScanLine, History, Settings } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'

const navItems = [
  { to: '/', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/new-scan', label: 'Nuevo Escaneo', Icon: ScanLine },
  { to: '/history', label: 'Historial', Icon: History },
  { to: '/settings', label: 'Ajustes', Icon: Settings },
]

export default function Sidebar() {
  const { isDark } = useTheme()

  return (
    <aside className={`w-56 shrink-0 flex flex-col border-r h-screen sticky top-0
      ${isDark
        ? 'bg-dark-bg border-dark-border'
        : 'bg-light-card border-light-border'
      }`}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-4">
        <div className="w-8 h-8 rounded-lg bg-brand-green/20 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-brand-green" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
        </div>
        <div>
          <p className={`text-md font-bold leading-none ${isDark ? 'text-white' : 'text-light-text'}`}>
            StellaViewer
          </p>
          <p className={`text-[9px] font-medium tracking-widest uppercase mt-0.5
            ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
            Analizador Espectral
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150
              ${isActive
                ? isDark
                  ? 'bg-brand-green/15 text-brand-green border-l-2 border-brand-greenDark'
                  : 'bg-brand-green/10 text-brand-greenDark border-l-2 border-brand-green'
                : isDark
                  ? 'text-dark-muted hover:text-white hover:bg-white/5 border-l-2 border-transparent'
                  : 'text-light-muted hover:text-light-text hover:bg-gray-100 border-l-2 border-transparent'
              }`
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
