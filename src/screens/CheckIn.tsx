import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { computeCheckIn } from '../logic/checkIn'
import type { CheckInStatus } from '../types'

export function CheckIn() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()
  const [feedback, setFeedback] = useState<string | null>(null)

  // Guarda de tipo apenas — a rota já garante state.loop via <RequireLoop>
  // em App.tsx, então isto nunca deveria renderizar de fato.
  if (!state.loop) return null

  if (state.todayChecked && !feedback) {
    return (
      <div className="screen">
        <h1>Você já fez o check-in de hoje.</h1>
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={() => navigate('/home')}>
            Voltar para a Home
          </button>
        </div>
      </div>
    )
  }

  function answer(status: CheckInStatus) {
    const { patch: statePatch, flags } = computeCheckIn(state, status)
    patch(statePatch)

    if (flags.journeyComplete) {
      navigate('/celebration')
      return
    }
    if (flags.stageResetByRelapse) {
      setFeedback(
        'Sem culpa — isso acontece. Vamos recomeçar essa etapa: suas coins e medalhas de antes continuam com você. Se quiser, dá pra revisar seu loop no Mapa de Mudança de Hábitos.'
      )
      return
    }
    if (flags.stageCompleted) {
      setFeedback(`Você concluiu a Etapa ${flags.stageCompleted}! +100 Endoorfina Coins.`)
      return
    }
    if (flags.bonusCoins > 0) {
      setFeedback(`Bônus surpresa: +${flags.bonusCoins} Endoorfina Coins!`)
      return
    }
    if (status === 'nao') {
      setFeedback('Sem problemas. Amanhã é um novo dia.')
      return
    }
    navigate('/home')
  }

  if (feedback) {
    return (
      <div className="screen">
        <h1>{feedback}</h1>
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={() => navigate('/home')}>
            Voltar para a Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="screen">
      <div className="kicker">Check-in do dia {state.currentDay}</div>
      <h1>Você seguiu "{state.loop.novaRotina}" hoje?</h1>

      <div className="checkin-options">
        <button type="button" className="checkin-btn checkin-btn-yes" onClick={() => answer('sim')}>
          Sim, completei
        </button>
        <button type="button" className="checkin-btn" onClick={() => answer('parcial')}>
          Parcialmente
        </button>
        <button type="button" className="checkin-btn" onClick={() => answer('nao')}>
          Não, hoje não
        </button>
      </div>
    </div>
  )
}
