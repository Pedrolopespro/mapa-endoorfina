import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppStateProvider, useAppState } from './state/AppStateContext'
import { Intro } from './screens/Intro'
import { HabitPicker } from './screens/HabitPicker'
import { LoopSetup } from './screens/LoopSetup'
import { FirstWin } from './screens/FirstWin'
import { Home } from './screens/Home'
import { Jornada } from './screens/Jornada'
import { CheckIn } from './screens/CheckIn'
import { MapaHabitos } from './screens/MapaHabitos'
import { Celebration } from './screens/Celebration'

// Guarda simples: só deixa entrar nas telas de uso diário depois que o
// loop do hábito foi confirmado. Suficiente para um protótipo de fluxo —
// não é autenticação nem persistência real.
function RequireLoop({ children }: { children: JSX.Element }) {
  const { state } = useAppState()
  if (!state.loop) return <Navigate to="/" replace />
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Intro />} />
      <Route path="/onboarding" element={<HabitPicker />} />
      <Route path="/loop" element={<LoopSetup />} />
      <Route
        path="/conquista"
        element={
          <RequireLoop>
            <FirstWin />
          </RequireLoop>
        }
      />
      <Route
        path="/home"
        element={
          <RequireLoop>
            <Home />
          </RequireLoop>
        }
      />
      <Route
        path="/jornada"
        element={
          <RequireLoop>
            <Jornada />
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
