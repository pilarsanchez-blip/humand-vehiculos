import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './styles/globals.css'
import { getSession, refreshSession } from './lib/humandAuth'
import Login from './pages/Login'
import { MisSolicitudes }  from './pages/colaborador/MisSolicitudes'
import { SolicitudWizard } from './pages/colaborador/SolicitudWizard'
import { SolicitudEnviada } from './pages/colaborador/SolicitudEnviada'
import { Retorno }         from './pages/colaborador/Retorno'
import { JefeHome }    from './pages/jefe/JefeHome'
import { JefeLista }   from './pages/jefe/JefeLista'
import { JefeDetalle } from './pages/jefe/JefeDetalle'
import { PorteriaSalida }  from './pages/porteria/PorteriaSalida'
import { PorteriaRetorno } from './pages/porteria/PorteriaRetorno'
import { PorteriaPanel }   from './pages/porteria/PorteriaPanel'
import { Admin } from './pages/admin/Admin'


function Guard({ children }) {
  const session = getSession()
  if (!session) return <Navigate to="/login" replace />
  return children
}

function GuardPorteria({ children }) {
  const session = getSession()
  if (!session) return <Navigate to="/login" replace />
  if (session.rol !== 'porteria' && !session.esAdmin) return <Navigate to="/" replace />
  return children
}

function RootRedirect() {
  const session = getSession()
  if (!session) return <Navigate to="/login" replace />
  const { rol } = session
  if (rol === 'jefe') return <Navigate to="/jefe/home" replace />
  if (rol === 'porteria') {
    const esPC = window.innerWidth >= 900
    return <Navigate to={esPC ? '/porteria/panel' : '/porteria/salida'} replace />
  }
  return <Navigate to="/mis-solicitudes" replace />
}

export default function App() {
  const [refreshed, setRefreshed] = useState(false)

  useEffect(() => {
    refreshSession().then(() => setRefreshed(true))
  }, [])

  if (!refreshed && getSession()) return null

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login"             element={<Login />} />
        <Route path="/"                  element={<RootRedirect />} />
        <Route path="/mis-solicitudes"   element={<Guard><MisSolicitudes /></Guard>} />
        <Route path="/solicitud"         element={<Guard><SolicitudWizard /></Guard>} />
        <Route path="/solicitud/enviada" element={<Guard><SolicitudEnviada /></Guard>} />
        <Route path="/retorno/:id"       element={<Guard><Retorno /></Guard>} />
        <Route path="/jefe/home"          element={<Guard><JefeHome /></Guard>} />
        <Route path="/jefe/solicitudes"  element={<Guard><JefeLista /></Guard>} />
        <Route path="/jefe/:id"          element={<Guard><JefeDetalle /></Guard>} />
        <Route path="/porteria/salida"   element={<Guard><PorteriaSalida /></Guard>} />
        <Route path="/porteria/retorno"  element={<Guard><PorteriaRetorno /></Guard>} />
        <Route path="/porteria/panel"    element={<GuardPorteria><PorteriaPanel /></GuardPorteria>} />
        <Route path="/admin"             element={<Guard><Admin /></Guard>} />
      </Routes>
    </BrowserRouter>
  )
}