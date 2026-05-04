import { Sun, Moon, Bell, HelpCircle } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'

export default function Topbar() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <header className={`h-14 flex items-center justify-end gap-3 px-6 border-b shrink-0
      ${isDark
        ? 'bg-dark-bg border-dark-border'
        : 'bg-light-card border-light-border'
      }`}>

      <button
        onClick={toggleTheme}
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors
          ${isDark ? 'text-dark-muted hover:text-white hover:bg-white/10' : 'text-light-muted hover:text-light-text hover:bg-gray-100'}`}
        title="Cambiar tema"
      >
        {isDark ? <Sun size={16} /> : <Moon size={16} />}
      </button>

      <div className="relative">
        <button className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors
          ${isDark ? 'text-dark-muted hover:text-white hover:bg-white/10' : 'text-light-muted hover:text-light-text hover:bg-gray-100'}`}>
          <Bell size={16} />
        </button>
        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
      </div>

      <button className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors
        ${isDark ? 'text-dark-muted hover:text-white hover:bg-white/10' : 'text-light-muted hover:text-light-text hover:bg-gray-100'}`}>
        <HelpCircle size={16} />
      </button>

      <div className={`h-6 w-px mx-1 ${isDark ? 'bg-dark-border' : 'bg-light-border'}`} />

      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-brand-green/30 flex items-center justify-center text-brand-green font-bold text-xs">
          DT
        </div>
        <span className={`text-sm font-medium ${isDark ? 'text-white' : 'text-light-text'}`}>
          Dr Thomas
        </span>
      </div>
    </header>
  )
}
