// Aba "Perfil" — dados básicos da jornada atual e um botão de reset, útil
// para o Pedro testar o fluxo do Mentor várias vezes durante a validação.

import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { BottomNavigation } from '../components/dashboard/DashboardUI'
import { resetIntroSeen } from '../lib/introPreference'

export function Perfil() {
  const { state, patch, reset } = useAppState()
  const navigate = useNavigate()
  const j = state.journey

  // Reinicia tudo: jornada, dashboard, Endoorfinas, check-ins — diferente do
  // "Recomeçar" que agora existe dentro do próprio chat (esse só apaga as
  // respostas da conversa em andamento, sem afetar um dia já confirmado).
  function handleReset() {
    reset()
    navigate('/mentor')
  }

  function handleShowIntroAgain() {
    resetIntroSeen()
    navigate('/apresentacao')
  }

  // Controle de demonstração (seção "Regras do mockup"): avança o dia
  // simulado e libera de novo o ritual da declaração no Dashboard, sem
  // precisar esperar um dia real passar.
  function handleSimulateNewDay() {
    patch({
      currentDay: Math.min(state.currentDay + 1, state.totalDays),
      todayStatus: 'pendente',
      dailyDeclarationCompleted: false,
    })
    navigate('/dashboard')
  }

  return (
    <div className="dashboard-screen">
      <div className="jornada-title">Perfil</div>
      <div className="jornada-subtitle">{j.name}</div>

      <div className="commitment-card">
        <div className="commitment-row">
          <span className="commitment-label">Hábito</span>
          {j.habit}
        </div>
        <div className="commitment-row">
          <span className="commitment-label">Objetivo</span>
          {j.goal}
        </div>
        <div className="commitment-row">
          <span className="commitment-label">Dia atual</span>
          {state.currentDay} de {state.totalDays}
        </div>
      </div>

      <div className="test-tools">
        <div className="test-tools-title">Ferramentas de teste</div>
        <button type="button" className="btn btn-ghost" onClick={handleSimulateNewDay} disabled={state.currentDay >= state.totalDays}>
          Simular novo dia (mostra o ritual da declaração de novo)
        </button>
        <button type="button" className="btn btn-ghost" onClick={handleShowIntroAgain}>
          Ver apresentação de novo
        </button>
        <button type="button" className="btn btn-ghost" onClick={handleReset}>
          Reiniciar tudo (jornada, dashboard e Endoorfinas)
        </button>
      </div>

      <BottomNavigation />
    </div>
  )
}
