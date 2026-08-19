import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppStateProvider, useAppState } from './state/AppStateContext'
import { Welcome } from './screens/Welcome'
import { CreateChange } from './screens/CreateChange'
import { SafetyWarning } from './screens/SafetyWarning'
import { Recognize } from './screens/Recognize'
import { DefineGoal } from './screens/DefineGoal'
import { Declaration } from './screens/Declaration'
import { StartingPoint } from './screens/StartingPoint'
import { DiscoverCycle } from './screens/DiscoverCycle'
import { BuildNewRoutine } from './screens/BuildNewRoutine'
import { PrepareEnvironment } from './screens/PrepareEnvironment'
import { FirstCommitment } from './screens/FirstCommitment'
import { Today } from './screens/Today'
import { CheckIn } from './screens/CheckIn'
import { Jornada } from './screens/Jornada'

// Guarda simples: as telas de uso diário só abrem depois que o onboarding
// (Telas 0-9) confirma o primeiro compromisso. Suficiente pra um protótipo
// de fluxo — não é autenticação nem persistência real entre sessões.
function RequireJourney({ children }: { children: JSX.Element }) {
  const { state } = useAppState()
  if (!state.journeyStarted) return <Navigate to="/" replace />
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/mudanca" element={<CreateChange />} />
      <Route path="/aviso" element={<SafetyWarning />} />
      <Route path="/reconhecer" element={<Recognize />} />
      <Route path="/objetivo" element={<DefineGoal />} />
      <Route path="/declaracao" element={<Declaration />} />
      <Route path="/ponto-de-partida" element={<StartingPoint />} />
      <Route path="/ciclo" element={<DiscoverCycle />} />
      <Route path="/nova-rotina" element={<BuildNewRoutine />} />
      <Route path="/preparar" element={<PrepareEnvironment />} />
      <Route path="/compromisso" element={<FirstCommitment />} />
      <Route
        path="/hoje"
        element={
          <RequireJourney>
            <Today />
          </RequireJourney>
        }
      />
      <Route
        path="/checkin"
        element={
          <RequireJourney>
            <CheckIn />
          </RequireJourney>
        }
      />
      <Route
        path="/jornada"
        element={
          <RequireJourney>
            <Jornada />
          </RequireJourney>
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
