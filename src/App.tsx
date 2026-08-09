import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppStateProvider, useAppState } from './state/AppStateContext'
import { Onboarding } from './screens/Onboarding'
import { LoopSetup } from './screens/LoopSetup'
import { Home } from './screens/Home'
import { CheckIn } from './screens/CheckIn'
import { MapaHabitos } from './screens/MapaHabitos'
import { Celebration } from './screens/Celebration'

// Guarda simples: só deixa entrar na Home/Check-in/Mapa depois que o loop
// do hábito foi confirmado. Suficiente para um protótipo de fluxo — não é
// autenticação nem persistência real.
function RequireLoop({ children }: { children: JSX.Element }) {
  const { state } = useAppState()
  if (!state.loop) return <Navigate to="/" replace />
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Onboarding />} />
      <Route path="/loop" element={<LoopSetup />} />
      <Route
        path="/home"
        element={
          <RequireLoop>
            <Home />
          </RequireLoop>
        }
      />
      <Route
        path="/checkin"
        element={
          <RequireLoop>
            <CheckIn />
          </RequireLoop>
        }
      />
      <Route
        path="/mapa"
        element={
          <RequireLoop>
            <MapaHabitos />
          </RequireLoop>
        }
      />
      <Route
        path="/celebration"
        element={
          <RequireLoop>
            <Celebration />
          </RequireLoop>
        }
      />
    </Routes>
  )
}

export default function App() {
  return (
    <AppStateProvider>
      <div className="app-shell">
        <HashRouter>
          <AppRoutes />
        </HashRouter>
      </div>
    </AppStateProvider>
  )
}
