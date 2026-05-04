import { useTheme } from '../hooks/useTheme'
import { Settings } from 'lucide-react'

export default function SettingsMenu() {
  const { isDark } = useTheme()
  const text = isDark ? 'text-white' : 'text-light-text'
  const muted = isDark ? 'text-dark-muted' : 'text-light-muted'

  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 py-24">
      <Settings size={40} className={muted} />
      <p className={`text-lg font-semibold ${text}`}>Ajustes</p>
      <p className={`text-sm ${muted}`}>Próximamente disponible.</p>
    </div>
  )
}
