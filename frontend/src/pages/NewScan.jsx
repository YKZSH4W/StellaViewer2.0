import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, BarChart2, X, Trash2 } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { cropOptions } from '../data/mockData'

const steps = ['Seleccionar Cultivo', 'Subir Escaneo', 'Analizar']

export default function NewScan() {
  const { isDark } = useTheme()
  const navigate = useNavigate()
  const [selectedCrop, setSelectedCrop] = useState('Ninguno')
  const [dropOpen, setDropOpen] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [file, setFile] = useState(null)

  const text = isDark ? 'text-white' : 'text-light-text'
  const muted = isDark ? 'text-dark-muted' : 'text-light-muted'
  const card = isDark ? 'bg-dark-card border-dark-border' : 'bg-light-card border-light-border shadow-sm'
  const border = isDark ? 'border-dark-border' : 'border-light-border'
  const bg = isDark ? 'bg-dark-bg' : 'bg-light-bg'

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    if (selectedCrop === 'Ninguno') return
    const f = e.dataTransfer.files[0]
    if (f) setFile(f)
  }

  const handleFileInput = (e) => {
    const f = e.target.files[0]
    if (f) setFile(f)
  }

  const currentStep = selectedCrop === "Ninguno" ? 0 : file ? 2 : 1

  return (
    <div className={`min-h-full ${bg}`}>
      <div className="max-w-3xl mx-auto px-6 py-10">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className={`text-3xl font-bold mb-2 ${text}`}>Nuevo Análisis Espectral</h1>
          <p className={`text-sm ${muted} max-w-md mx-auto leading-relaxed`}>
            Configure el perfil del cultivo y cargue los datos de espectrometría para iniciar el procesamiento comparativo.
          </p>
        </div>

        {/* Stepper */}
        <div className={`rounded-xl p-5 border mb-4 ${card}`}>
          <div className="flex items-center justify-center gap-4">
            {steps.map((label, i) => {
              const active = i === currentStep
              const done = i < currentStep
              return (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300
                      ${done || active
                        ? 'bg-brand-green text-dark-bg'
                        : isDark ? 'bg-dark-border text-dark-muted' : 'bg-gray-200 text-light-muted'
                      }`}>
                      {i + 1}
                    </div>
                    <span className={`text-sm ${active ? (isDark ? 'text-white' : 'text-light-text') : muted}`}>
                      {label}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`w-16 h-px ${done ? 'bg-brand-green' : isDark ? 'bg-dark-border' : 'bg-gray-200'}`} />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Step 1: Crop Selection */}
        <div className={`rounded-xl p-6 border mb-4 ${card}`}>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors duration-300 bg-brand-green text-dark-bg">
                1
            </div>
            <div>
              <p className={`text-base font-semibold ${text}`}>Seleccionar Perfil de Cultivo</p>
              <p className={`text-xs ${muted}`}>Elija el modelo matemático optimizado para su tipo de planta.</p>
            </div>
          </div>
          {/* Custom Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropOpen(o => !o)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border text-sm transition-colors
                ${isDark
                  ? 'bg-dark-bg border-dark-border text-white hover:border-brand-green/50'
                  : 'bg-light-bg border-light-border text-light-text hover:border-brand-green/50'
                }`}>
              <span>{selectedCrop}</span>
              <ChevronDown size={16} className={`transition-transform ${dropOpen ? 'rotate-180' : ''}`} />
            </button>
            {dropOpen && (
              <div className={`absolute top-full left-0 right-0 mt-1 rounded-lg border shadow-xl z-10
                ${isDark ? 'bg-dark-card border-dark-border' : 'bg-white border-light-border'}`}>
                {cropOptions.map((opt, index) => (
                  <button
                    key={index}
                    onClick={() => { setSelectedCrop(opt); setDropOpen(false) }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors first:rounded-t-lg last:rounded-b-lg
                      ${opt === selectedCrop
                        ? 'text-brand-green bg-brand-green/10'
                        : isDark
                          ? 'text-white hover:bg-white/5'
                          : 'text-light-text hover:bg-gray-50'
                      }`}>
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Step 2: File Upload */}
        <div className={`rounded-xl p-6 border mb-4 ${card}`}>
          <div className="flex items-center gap-3 mb-5">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors duration-300
              ${selectedCrop === 'Ninguno'
                ? isDark ? 'bg-dark-border text-dark-muted' : 'bg-gray-200 text-light-muted'
                : 'bg-brand-green text-dark-bg'
              }`}>
              2
            </div>
            <div>
              <p className={`text-base font-semibold ${text}`}>Nuevo Escaneo</p>
              <p className={`text-xs ${muted}`}>Datos de la muestra (.csv)</p>
            </div>
          </div>

          {file ? (
            <div className={`flex items-center justify-between px-4 py-3 rounded-lg border ${isDark ? 'border-brand-green/30 bg-brand-green/5' : 'border-brand-green/20 bg-brand-green/5'}`}>
              <div className="flex items-center gap-3">
                <BarChart2 size={18} className="text-brand-green" />
                <div>
                  <p className={`text-sm font-medium ${text}`}>{file.name}</p>
                  <p className={`text-xs ${muted}`}>{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>
              <button onClick={() => setFile(null)} className={`${muted} hover:text-red-400 transition-colors`}>
                <X size={16} />
              </button>
            </div>
          ) : (
            <label
              onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              className={`flex flex-col items-center justify-center gap-3 py-12 rounded-xl border-2 border-dashed cursor-pointer transition-all
                ${dragging
                  ? 'border-brand-green bg-brand-green/10'
                  : isDark ? 'border-dark-border hover:border-brand-green/40' : 'border-light-border hover:border-brand-green/40'
                }`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center
                ${isDark ? 'bg-dark-border' : 'bg-gray-100'}`}>
                <BarChart2 size={22} className={muted} />
              </div>
              <div className="text-center">
                <p className={`text-sm font-medium ${text}`}>Arrastre el archivo aquí</p>
                <p className={`text-xs ${muted}`}>o haga clic para explorar</p>
              </div>
              <span className={`text-[10px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full
                ${isDark ? 'bg-dark-border text-dark-muted' : 'bg-gray-100 text-light-muted'}`}>
                MAX: 25MB POR ARCHIVO
              </span>
              <input type="file" accept=".csv" disabled={selectedCrop === 'Ninguno'} className="hidden" onChange={handleFileInput} />
            </label>
          )}
        </div>

        {/* Step 3: Footer Bar */}
        <div className={`rounded-xl p-4 border flex items-center justify-between ${card}`}>
          <div className="flex items-center gap-3">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors duration-300
              ${!file
                ? isDark ? 'bg-dark-border text-dark-muted' : 'bg-gray-200 text-light-muted'
                : 'bg-brand-green text-dark-bg'
              }`}>
              3
            </div>
            <p className={`text-xs ${muted}`}>
              {file ? `Archivo listo: ${file.name}` : 'Esperando carga de archivos para habilitar análisis detallado...'}
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => {
                setFile(null);
                setSelectedCrop('Ninguno');
              }}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-lg border transition-colors
                ${isDark ? 'border-dark-border text-white hover:bg-white/5' : 'border-light-border text-light-text hover:bg-gray-50'}`}>
              <Trash2 size={14} /> Limpiar Todo
            </button>
            <button
              disabled={!file}
              onClick={() => navigate('/')}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-lg transition-colors
                ${file
                  ? 'bg-brand-green text-dark-bg hover:bg-brand-greenLight cursor-pointer'
                  : isDark ? 'bg-dark-border text-dark-muted cursor-not-allowed' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}>
              {file ? '▶ Iniciar Análisis' : 'Esperando archivos'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}