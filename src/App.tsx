import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppStateProvider, useAppState } from './state/AppStateContext'
import { Apresentacao } from './screens/Apresentacao'
import { Mentor } from './screens/Mentor'
import { Dashboard } from './screens/Dashboard'
import { Jornada } from './screens/Jornada'
import { Conquistas } from './screens/Conquistas'
import { Perfil } from './screens/Perfil'
import { hasSeenIntro } from './lib/introPreference'

// Guarda simples: as telas do dashboard só abrem depois que o chat com o
// Mentor termina com o gesto de segurar para confirmar. Suficiente pra um
// protótipo de fluxo — não é autenticação nem persistência real entre
// sessões (ver src/state/AppStateContext.tsx).
function RequireCommitted({ children }: { children: JSX.Element }) {
  const { state } = useAppState()
  if (!state.committed) return <Navigate to="/mentor" replace />
  return children
}

// "/" decide pra onde mandar a pessoa: quem já tem jornada em andamento
// vai direto pro dashboard, quem já viu a apresentação (localStorage) vai
// direto pro chat, e só quem nunca viu passa pela Apresentação.
function Home() {
  const { state } = useAppState()
  if (state.committed) return <Navigate to="/dashboard" replace />
  if (hasSeenIntro()) return <Navigate to="/mentor" replace />
  return <Navigate to="/apresentacao" replace />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/apresentacao" element={<Apresentacao />} />
      <Route path="/mentor" element={<Mentor />} />
      <Route
        path="/dashboard"
        element={
          <RequireCommitted>
            <Dashboard />
          </RequireCommitted>
        }
      />
      <Route
        path="/jornada"
        element={
          <RequireCommitted>
            <Jornada />
          </RequireCommitted>
        }
      />
      <Route
        path="/conquistas"
        element={
          <RequireCommitted>
            <Conquistas />
          </RequireCommitted>
        }
      />
      <Route
        path="/perfil"
        element={
          <RequireCommitted>
            <Perfil />
          </RequireCommitted>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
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
