import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './hooks/useTheme'
import AppLayout from './components/layout/AppLayout'
import Dashboard from './pages/Dashboard'
import NewScan from './pages/NewScan'
import History from './pages/History'
import SettingsMenu from './pages/SettingsMenu'

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/new-scan" element={<NewScan />} />
            <Route path="/history" element={<History />} />
            <Route path="/settings" element={<SettingsMenu />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
