// Aba "Perfil" — dados básicos da jornada atual e um botão de reset, útil
// para o Pedro testar o fluxo do Mentor várias vezes durante a validação.

import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { BottomNavigation } from '../components/dashboard/DashboardUI'

export function Perfil() {
  const { state, reset } = useAppState()
  const navigate = useNavigate()
  const j = state.journey

  function handleReset() {
    reset()
    navigate('/mentor')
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
        <button type="button" className="btn btn-ghost" onClick={handleReset}>
          Reiniciar jornada (recomeça o chat com o Mentor)
        </button>
      </div>

      <BottomNavigation />
    </div>
  )
}
