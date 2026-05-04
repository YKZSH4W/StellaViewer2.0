# SpectralView — Documentación Frontend

> Guía para desarrolladores con conocimientos básicos de React y Tailwind CSS.

---

## Tabla de Contenidos

1. [Resumen del Proyecto](#1-resumen-del-proyecto)
2. [Estructura de Carpetas](#2-estructura-de-carpetas)
3. [Cómo Correr el Proyecto](#3-cómo-correr-el-proyecto)
4. [Sistema de Temas (Dark / Light)](#4-sistema-de-temas-dark--light)
5. [Colores y Tokens de Diseño](#5-colores-y-tokens-de-diseño)
6. [Layout Principal](#6-layout-principal)
7. [Componentes Reutilizables (UI)](#7-componentes-reutilizables-ui)
8. [Páginas](#8-páginas)
9. [Datos Mock](#9-datos-mock)
10. [Cómo Hacer Cambios Comunes](#10-cómo-hacer-cambios-comunes)

---

## 1. Resumen del Proyecto

**SpectralView** es una aplicación web de análisis espectral de plantas. Tiene 4 vistas principales:

| Vista | Ruta | Descripción |
|---|---|---|
| Dashboard | `/` | Resumen del último análisis con gráficas |
| Nuevo Escaneo | `/nuevo-escaneo` | Formulario para subir un archivo CSV |
| Historial | `/historial` | Tabla de escaneos y líneas base |
| Ajustes | `/ajustes` | Placeholder (pendiente) |

**Stack tecnológico:**

- **React 18** — Librería de UI
- **Vite** — Bundler y servidor de desarrollo
- **Tailwind CSS v3** — Estilos utilitarios
- **React Router v6** — Navegación entre páginas
- **Recharts** — Gráficas (área y radar)
- **Lucide React** — Íconos

---

## 2. Estructura de Carpetas

```
spectralview/
├── index.html                  # HTML raíz
├── package.json                # Dependencias del proyecto
├── vite.config.js              # Configuración de Vite
├── tailwind.config.js          # Tokens de diseño: colores, fuentes
├── postcss.config.js           # Requerido por Tailwind
└── src/
    ├── main.jsx                # Punto de entrada de React
    ├── App.jsx                 # Rutas de la aplicación
    ├── index.css               # Estilos globales (@tailwind base/components/utilities)
    │
    ├── hooks/
    │   └── useTheme.jsx        # Contexto global del tema dark/light
    │
    ├── data/
    │   └── mockData.js         # Todos los datos de ejemplo de la app
    │
    ├── components/
    │   ├── layout/
    │   │   ├── AppLayout.jsx   # Wrapper: sidebar + topbar + contenido
    │   │   ├── Sidebar.jsx     # Menú lateral de navegación
    │   │   └── Topbar.jsx      # Barra superior con toggle de tema
    │   └── ui/
    │       └── index.jsx       # Componentes reutilizables (botones, badges, etc.)
    │
    └── pages/
        ├── Dashboard.jsx       # Vista principal con métricas y gráficas
        ├── NuevoEscaneo.jsx    # Formulario de carga de archivo CSV
        ├── Historial.jsx       # Tabla de historial con tabs
        └── Ajustes.jsx         # Placeholder de ajustes
```

**Regla general:** Si quieres cambiar algo visual de una página, ve directo a `src/pages/`. Si quieres cambiar algo que se repite en todas las páginas (sidebar, header), ve a `src/components/layout/`.

---

## 3. Cómo Correr el Proyecto

```bash
# 1. Entra a la carpeta del proyecto
cd spectralview

# 2. Instala las dependencias (solo la primera vez)
npm install

# 3. Levanta el servidor de desarrollo
npm run dev
```

Abre **http://localhost:5173** en tu navegador.

Los cambios que hagas en cualquier archivo `.jsx` o `.css` se reflejan **automáticamente** en el navegador sin necesidad de recargar.

**Otros comandos útiles:**

```bash
npm run build    # Genera los archivos para producción (carpeta /dist)
npm run preview  # Previsualiza el build de producción localmente
```

---

## 4. Sistema de Temas (Dark / Light)

La app tiene dos temas: **dark** y **light**. El toggle está en el botón con forma de sol del Topbar.

### Cómo funciona

El tema se controla desde `src/hooks/useTheme.jsx`. Es un **Context de React** que envuelve toda la app y expone dos cosas:

- `isDark` — booleano que dice si el tema actual es oscuro
- `toggleTheme()` — función para cambiar entre temas

```jsx
// Cómo usar el tema en cualquier componente
import { useTheme } from '../hooks/useTheme'

function MiComponente() {
  const { isDark } = useTheme()

  return (
    <div className={isDark ? 'bg-dark-card text-white' : 'bg-white text-gray-900'}>
      Contenido
    </div>
  )
}
```

### Patrón que usamos en toda la app

En cada página/componente definimos variables locales al inicio para no repetir clases:

```jsx
const { isDark } = useTheme()

const text  = isDark ? 'text-white'        : 'text-light-text'
const muted = isDark ? 'text-dark-muted'   : 'text-light-muted'
const card  = isDark ? 'bg-dark-card border-dark-border' : 'bg-light-card border-light-border shadow-sm'
const border = isDark ? 'border-dark-border' : 'border-light-border'
```

Luego solo usas `className={card}` en vez de repetir las clases de Tailwind en cada elemento.

---

## 5. Colores y Tokens de Diseño

Todos los colores están definidos en `tailwind.config.js`. Estos son los que puedes usar directamente como clases de Tailwind:

### Verde principal (acento de la app)

| Clase Tailwind | Valor hex | Uso |
|---|---|---|
| `bg-brand-green` | `#2DD4BF` | Botón primario, elementos activos |
| `bg-brand-greenDark` | `#0D9488` | Hover del botón primario |
| `bg-brand-greenLight` | `#5EEAD4` | Hover alternativo |

### Tema Dark

| Clase Tailwind | Valor hex | Uso |
|---|---|---|
| `bg-dark-bg` | `#0D1117` | Fondo principal |
| `bg-dark-card` | `#161B22` | Fondo de tarjetas |
| `border-dark-border` | `#21262D` | Bordes de tarjetas y separadores |
| `text-dark-text` | `#C9D1D9` | Texto principal |
| `text-dark-muted` | `#8B949E` | Texto secundario/apagado |

### Tema Light

| Clase Tailwind | Valor hex | Uso |
|---|---|---|
| `bg-light-bg` | `#F8FAFC` | Fondo principal |
| `bg-light-card` | `#FFFFFF` | Fondo de tarjetas |
| `border-light-border` | `#E2E8F0` | Bordes |
| `text-light-text` | `#1E293B` | Texto principal |
| `text-light-muted` | `#64748B` | Texto secundario/apagado |

### Estados de salud

| Clase Tailwind | Valor hex | Uso |
|---|---|---|
| `text-status-healthy` / `bg-status-healthy` | `#10B981` | Verde — Saludable |
| `text-status-risk` / `bg-status-risk` | `#F59E0B` | Amarillo — En Riesgo |
| `text-status-critical` / `bg-status-critical` | `#EF4444` | Rojo — Crítico |
| `text-status-inactive` / `bg-status-inactive` | `#6B7280` | Gris — Inactivo |

### Fuente

La app usa **DM Sans** (cargada desde Google Fonts en `index.html`). La clase de Tailwind es `font-sans` (ya está aplicada globalmente en `index.css`).

Para números y IDs se usa **JetBrains Mono** con la clase `font-mono`.

---

## 6. Layout Principal

El layout es la estructura que rodea todas las páginas. Está definido en `src/components/layout/`.

```
┌─────────────────────────────────────────────────┐
│  Sidebar (w-56)  │  Topbar (h-14)               │
│                  ├───────────────────────────── │
│  - Logo          │                              │
│  - Nav links     │   <Outlet /> = Página actual │
│                  │                              │
└─────────────────────────────────────────────────┘
```

### AppLayout.jsx

Es el contenedor principal. Usa `flex` horizontal: sidebar a la izquierda, y a la derecha un `flex` vertical con el topbar arriba y el contenido abajo.

```jsx
// src/components/layout/AppLayout.jsx
<div className="flex h-screen overflow-hidden">
  <Sidebar />
  <div className="flex flex-col flex-1 overflow-hidden">
    <Topbar />
    <main className="flex-1 overflow-y-auto">
      <Outlet />   {/* Aquí se renderiza la página activa */}
    </main>
  </div>
</div>
```

> **¿Qué es `<Outlet />`?** Es de React Router. Se reemplaza automáticamente con el componente de la página que corresponde a la URL actual.

### Sidebar.jsx

Contiene el logo y los links de navegación. Usa `NavLink` de React Router, que automáticamente agrega la clase `isActive` cuando la ruta coincide.

**Para agregar un nuevo link al menú:**

```jsx
// En src/components/layout/Sidebar.jsx
// Agrega un objeto al array navItems:
const navItems = [
  { to: '/',               label: 'Dashboard',      Icon: LayoutDashboard },
  { to: '/nuevo-escaneo',  label: 'Nuevo Escaneo',  Icon: ScanLine },
  { to: '/historial',      label: 'Historial',       Icon: History },
  { to: '/ajustes',        label: 'Ajustes',         Icon: Settings },
  // ← Agrega aquí un nuevo objeto con to, label e Icon
]
```

Los íconos vienen de la librería `lucide-react`. Puedes buscar íconos disponibles en [lucide.dev](https://lucide.dev).

### Topbar.jsx

Contiene el botón de toggle de tema, el ícono de notificaciones y el avatar del usuario.

**Para cambiar el alto del Topbar:**

```jsx
// Busca esta línea en Topbar.jsx:
<header className={`h-14 flex items-center justify-end gap-3 px-6 border-b shrink-0 ...`}>

// Cambia h-14 por el tamaño que necesites:
// h-12 = 48px, h-14 = 56px, h-16 = 64px, h-20 = 80px
// ⚠️ No elimines shrink-0 o el header se encogerá
```

---

## 7. Componentes Reutilizables (UI)

Todos los componentes compartidos están en `src/components/ui/index.jsx`. Puedes importarlos en cualquier página:

```jsx
import { StatusBadge, HealthBar, StatCard, PageHeader, Button } from '../components/ui'
```

### `<StatusBadge>`

Muestra una pastilla de estado con punto de color.

```jsx
<StatusBadge status="Saludable" color="healthy" />
<StatusBadge status="En Riesgo" color="risk" />
<StatusBadge status="Crítico"   color="critical" />
<StatusBadge status="Inactivo"  color="inactive" />
```

**Props:**

| Prop | Tipo | Valores posibles |
|---|---|---|
| `status` | string | El texto que se muestra |
| `color` | string | `"healthy"`, `"risk"`, `"critical"`, `"inactive"` |

### `<HealthBar>`

Barra de progreso de salud de la planta.

```jsx
<HealthBar value={78} color="healthy" />
<HealthBar value={64} color="risk" />
<HealthBar value={12} color="critical" />
```

**Props:**

| Prop | Tipo | Descripción |
|---|---|---|
| `value` | number | Porcentaje de 0 a 100 |
| `color` | string | `"healthy"`, `"risk"`, `"critical"` |

### `<StatCard>`

Tarjeta de estadística con título, valor grande y subtexto.

```jsx
import { TrendingUp } from 'lucide-react'

<StatCard
  label="TASA DE PRECISIÓN"
  value="99.4"
  unit="%"
  sub="+0.2% desde el mes pasado"
  subColor="green"
  icon={TrendingUp}
/>
```

**Props de `subColor`:** `"green"` (verde), `"red"` (rojo), `"muted"` (gris).

### `<Button>`

Botón con tres variantes de estilo.

```jsx
<Button variant="primary">Nuevo Análisis</Button>
<Button variant="outline">Exportar PDF</Button>
<Button variant="ghost">Cancelar</Button>

// Con ícono:
import { Plus } from 'lucide-react'
<Button variant="primary"><Plus size={14} /> Nuevo Análisis</Button>

// Tamaños: sm, md (default), lg
<Button size="sm">Pequeño</Button>
```

### `<PageHeader>`

Encabezado de página con título, subtítulo y botones opcionales a la derecha.

```jsx
<PageHeader
  title="Historial de Escaneos"
  subtitle="Visualice y gestione los registros de análisis."
>
  <Button variant="outline"><Download size={14} /> Exportar</Button>
  <Button variant="primary"><Plus size={14} /> Nuevo</Button>
</PageHeader>
```

---

## 8. Páginas

### Dashboard (`src/pages/Dashboard.jsx`)

La vista más compleja. Contiene:

- **Encabezado** con ID del último análisis y botones de acción
- **4 tarjetas de métricas** (Salud General, Clorofila, Estrés, Nitrógeno)
- **Gráfica de área** (Curva de Reflectancia Espectral) usando `AreaChart` de Recharts
- **Gráfica de radar** (Multivariate Health) usando `RadarChart` de Recharts
- **Tabla de análisis recientes**
- **Tarjeta de recomendaciones**

**Estructura del JSX:**

```
Dashboard
├── Header (ID + botones)
├── Grid 4 columnas → MetricCards
├── Grid 3 columnas
│   ├── col-span-2 → AreaChart (Curva Espectral)
│   └── col-span-1 → RadarChart (Multivariate)
└── Grid 3 columnas
    ├── col-span-2 → Tabla de análisis recientes
    └── col-span-1 → Recomendaciones
```

**Para cambiar los datos del dashboard**, edita `src/data/mockData.js`, el objeto `lastAnalysis`.

### Nuevo Escaneo (`src/pages/NuevoEscaneo.jsx`)

Formulario de 3 pasos:

1. **Seleccionar Perfil de Cultivo** — Dropdown personalizado
2. **Nuevo Escaneo** — Zona de drag & drop para archivos `.csv`
3. **Barra de acción** — Botón de análisis (se activa cuando hay un archivo)

**Estado local:**

```jsx
const [selectedCrop, setSelectedCrop] = useState('Tomate (Cherry)') // cultivo seleccionado
const [file, setFile] = useState(null)      // archivo cargado
const [dragging, setDragging] = useState(false) // si el usuario está arrastrando un archivo
```

**Para agregar más opciones de cultivo**, edita el array `cropOptions` en `src/data/mockData.js`:

```js
export const cropOptions = [
  'Tomate (Cherry)',
  'Trigo de Invierno',
  // Agrega aquí más cultivos
]
```

### Historial (`src/pages/Historial.jsx`)

Tiene dos tabs que cambian el contenido de la tabla:

- **Historial de Escaneos** — Muestra ID, cultivo, fecha, barra de salud y estado
- **Líneas Base de Referencia** — Muestra ID, cultivo, fecha de creación, total de muestras y estado

**Estado local:**

```jsx
const [activeTab, setActiveTab] = useState(0) // 0 = Escaneos, 1 = Líneas Base
```

La tabla cambia con un condicional: `{activeTab === 0 ? <TablaEscaneos /> : <TablaBaseline />}`.

Al fondo de la página hay 3 tarjetas de estadísticas (Precisión, Escaneo Promedio, Alertas).

### Ajustes (`src/pages/Ajustes.jsx`)

Placeholder simple. Aquí puedes construir la vista de configuración cuando sea necesario.

---

## 9. Datos Mock

Todos los datos de ejemplo están en `src/data/mockData.js`. Si quieres conectar la app a una API real, este es el archivo que deberías reemplazar con llamadas a `fetch` o `axios`.

**Exports disponibles:**

| Export | Usado en | Descripción |
|---|---|---|
| `lastAnalysis` | Dashboard | Métricas del último análisis |
| `spectralCurveData` | Dashboard | Puntos de la gráfica de área |
| `radarData` | Dashboard | Puntos del radar de salud |
| `recentAnalysis` | Dashboard | Filas de la tabla de análisis recientes |
| `scanHistory` | Historial | Filas de la tabla de escaneos |
| `baselineHistory` | Historial | Filas de la tabla de líneas base |
| `statsCards` | Historial | Datos de las 3 tarjetas de estadísticas |
| `cropOptions` | Nuevo Escaneo | Lista del dropdown de cultivos |

---

## 10. Cómo Hacer Cambios Comunes

### Cambiar un color de acento

Abre `tailwind.config.js` y edita el valor del color:

```js
colors: {
  brand: {
    green: '#2DD4BF',      // ← Cambia esto por el nuevo color
    greenDark: '#0D9488',
    greenLight: '#5EEAD4',
  },
}
```

Todos los elementos que usan `bg-brand-green`, `text-brand-green`, etc. se actualizarán solos.

### Agregar una nueva página

**Paso 1:** Crea el archivo de la página en `src/pages/`:

```jsx
// src/pages/MiNuevaPagina.jsx
import { useTheme } from '../hooks/useTheme'

export default function MiNuevaPagina() {
  const { isDark } = useTheme()
  const text = isDark ? 'text-white' : 'text-light-text'

  return (
    <div className="p-6">
      <h1 className={`text-2xl font-bold ${text}`}>Mi Nueva Página</h1>
    </div>
  )
}
```

**Paso 2:** Registra la ruta en `src/App.jsx`:

```jsx
import MiNuevaPagina from './pages/MiNuevaPagina'

// Dentro de <Routes>:
<Route path="/mi-nueva-pagina" element={<MiNuevaPagina />} />
```

**Paso 3:** Agrega el link en `src/components/layout/Sidebar.jsx`:

```jsx
import { Star } from 'lucide-react' // ícono de lucide

const navItems = [
  // ... items existentes ...
  { to: '/mi-nueva-pagina', label: 'Mi Página', Icon: Star },
]
```

### Cambiar el alto del Topbar

En `src/components/layout/Topbar.jsx`, línea 8:

```jsx
// Antes:
<header className={`h-14 flex items-center ...`}>

// Después (ejemplo):
<header className={`h-20 flex items-center ...`}>
```

> ⚠️ No elimines `shrink-0` de esa línea o el header se encogerá.

### Cambiar el ancho del Sidebar

En `src/components/layout/Sidebar.jsx`, línea 1 del `<aside>`:

```jsx
// Antes:
<aside className={`w-56 shrink-0 ...`}>

// Después (más ancho):
<aside className={`w-64 shrink-0 ...`}>
```

Tailwind maneja anchos en incrementos de 4px: `w-48`=192px, `w-56`=224px, `w-64`=256px, `w-72`=288px.

### Cambiar datos de la tabla del Historial

Abre `src/data/mockData.js` y edita el array `scanHistory`:

```js
export const scanHistory = [
  {
    id: '#SCN-8825',
    crop: 'Trigo de Invierno',     // Nombre del cultivo
    location: 'Lote Norte A-12',   // Ubicación
    date: '24-05-2026',
    time: '09:45 AM',
    health: 92,                    // Número del 0 al 100
    status: 'Saludable',           // Texto del badge
    statusColor: 'healthy',        // 'healthy' | 'risk' | 'critical'
    label: 'Óptimo',               // Texto junto al porcentaje
    icon: '🌾',                    // Emoji del cultivo
  },
  // ... más filas
]
```

### Conectar a una API real

Cuando tengas un backend, reemplaza los datos mock con `useEffect` y `fetch`. Ejemplo en `Dashboard.jsx`:

```jsx
import { useState, useEffect } from 'react'

// En vez de: import { lastAnalysis } from '../data/mockData'
const [analysis, setAnalysis] = useState(null)

useEffect(() => {
  fetch('https://tu-api.com/api/last-analysis')
    .then(res => res.json())
    .then(data => setAnalysis(data))
}, [])

if (!analysis) return <p>Cargando...</p>

// Luego usa `analysis` en vez de `lastAnalysis`
```

---

*Documentación generada para SpectralView v1.0.0 — React + Vite + Tailwind CSS*
