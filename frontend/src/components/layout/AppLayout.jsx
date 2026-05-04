import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import { useTheme } from '../../hooks/useTheme'

export default function AppLayout() {
  const { isDark } = useTheme()

  return (
    <div className={`flex h-screen overflow-hidden ${isDark ? 'bg-dark-bg' : 'bg-light-bg'}`}>
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto scrollbar-hide">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
