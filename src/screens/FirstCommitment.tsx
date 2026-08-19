import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { track } from '../logic/events'

/** Tela 9 — Primeiro compromisso. Fecha o onboarding. */
export function FirstCommitment() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()

  if (!state.novaRotina || !state.ciclo) return null

  function comecar() {
    patch({ journeyStarted: true })
    track('first_commitment_created')
    navigate('/hoje')
  }

  return (
    <div className="screen">
      <div className="kicker">Tudo pronto</div>
      <h1>Seu primeiro compromisso está pronto</h1>

      <div className="commitment-card">
        <div className="commitment-row">
          <span className="commitment-label">Objetivo de 45 dias</span>
          <span>{state.metaFinal || state.objetivo}</span>
        </div>
        <div className="commitment-row">
          <span className="commitment-label">Compromisso dos primeiros 15 dias</span>
          <span>
            Quando {state.novaRotina.quando}, vou {state.novaRotina.euVou}
          </span>
        </div>
        <div className="commitment-row">
          <span className="commitment-label">Gatilho principal</span>
          <span>{state.ciclo.gatilho}</span>
        </div>
        <div className="commitment-row">
          <span className="commitment-label">Nova rotina</span>
          <span>{state.novaRotina.euVou} — {state.novaRotina.durante}</span>
        </div>
        <div className="commitment-row">
          <span className="commitment-label">Horário do lembrete</span>
          <span>{state.preparacao?.lembreteHorario ?? 'Não definido'}</span>
        </div>
        <div className="commitment-row">
          <span className="commitment-label">Primeira revisão</span>
          <span>Dia 15</span>
        </div>
      </div>

      <div className="actions">
        <button type="button" className="btn btn-primary" onClick={comecar}>
          Começar o Dia 1
        </button>
        <button type="button" className="link-button" onClick={() => navigate('/nova-rotina')}>
          Ajustar meu plano
        </button>
      </div>
    </div>
  )
}
