import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { JourneyTrack } from '../components/JourneyTrack'
import { getMilestones } from '../logic/journey'

/**
 * Tela Jornada — progresso, marcos e, pra caber no MVP (seção 4), também
 * "Meu ciclo" e "Reflexões" agrupados aqui em vez de telas próprias.
 */
export function Jornada() {
  const { state } = useAppState()
  const navigate = useNavigate()
  const milestones = getMilestones(state)

  return (
    <div className="screen">
      <div className="kicker">Sua jornada</div>
      <h1>Do dia 1 ao dia 45</h1>

      <JourneyTrack state={state} />

      <div className="milestones">
        {milestones.map((m) => (
          <div key={m.id} className={'milestone' + (m.achieved ? ' milestone-achieved' : '')}>
            {m.label}
          </div>
        ))}
      </div>

      {state.ciclo && state.novaRotina && (
        <div className="reflection-block">
          <div className="reflection-title">Meu ciclo</div>
          <div className="cycle-summary">
            <span>{state.ciclo.gatilho}</span>
            <span className="cycle-summary-arrow">→</span>
            <span>{state.ciclo.rotinaAtual}</span>
            <span className="cycle-summary-arrow">→</span>
            <span>{state.ciclo.recompensaAtual}</span>
          </div>
          <div className="summary-card">
            Quando {state.novaRotina.quando}, vou {state.novaRotina.euVou} durante{' '}
            {state.novaRotina.durante}, para sentir {state.novaRotina.paraSentir}.
          </div>
        </div>
      )}

      <div className="reflection-block">
        <div className="reflection-title">Reflexões</div>
        {state.declaracaoTexto && (
          <p className="reflection-item">
            <strong>Minha declaração:</strong> {state.declaracaoTexto}
          </p>
        )}
        {state.reflexao.situacao && (
          <p className="reflection-item">
            <strong>Situação reconhecida:</strong> {state.reflexao.situacao}
          </p>
        )}
        {state.pontoPartidaResumo && (
          <p className="reflection-item">
            <strong>Ponto de partida:</strong> {state.pontoPartidaResumo}
          </p>
        )}
      </div>

      <div className="actions">
        <button type="button" className="btn btn-ghost" onClick={() => navigate('/hoje')}>
          Voltar para Hoje
        </button>
      </div>
    </div>
  )
}
