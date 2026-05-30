import { useState } from 'react'
import Layout from './components/Layout'
import { AppProvider } from './context/AppContext'
import Activities from './pages/Activities'
import Dashboard from './pages/Dashboard'
import Inventory from './pages/Inventory'
import Requisitions from './pages/Requisitions'
import Users from './pages/Users'

const pages = {
  Dashboard,
  Requisiciones: Requisitions,
  Inventario: Inventory,
  Actividades: Activities,
  Usuarios: Users,
}

export default function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const ActivePage = pages[activePage]

  return (
    <AppProvider>
      <Layout activePage={activePage} onNavigate={setActivePage}>
        <ActivePage />
      </Layout>
    </AppProvider>
  )
}

