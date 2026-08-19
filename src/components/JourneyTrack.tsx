import type { AppState } from '../types'
import { getStageStatus } from '../logic/checkIn'

interface Props {
  state: AppState
  /** Versão compacta: uma linha só, pra não competir com a ação principal
   * da Home. A versão completa (3 barras) fica na tela /jornada. */
  compact?: boolean
}

export function JourneyTrack({ state, compact = false }: Props) {
  const stages = getStageStatus(state)
  const journeyDone = state.badges.includes(45)
  const current = stages.find((s) => s.label === 'em andamento') ?? stages[stages.length - 1]

  if (compact) {
    return (
      <div className="journey-compact">
        <div className="journey-compact-label">
          <span>Etapa {current.stage} · dia {current.done} de {current.total}</span>
          <span>{state.badges.filter((b) => b !== 45).length}/3 etapas concluídas</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${(current.done / current.total) * 100}%` }} />
        </div>
      </div>
    )
  }

  return (
    <div className="journey">
      <div className="journey-header">
        <span>Jornada — dia {Math.min(state.currentDay, 45)} de 45</span>
      </div>
      <div className="journey-stages">
        {stages.map((s) => (
          <div className="journey-stage" key={s.stage}>
            <div className="journey-stage-label">
              <span>Etapa {s.stage}</span>
              <span>{s.done}/{s.total}</span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${(s.done / s.total) * 100}%` }}
              />
            </div>
            <div className="journey-stage-status">{s.label}</div>
          </div>
        ))}
        <div className={'journey-final' + (journeyDone ? ' journey-final-done' : '')}>
          <span>Dia 45</span>
          <span>{journeyDone ? 'medalha final conquistada' : 'medalha final'}</span>
        </div>
      </div>
    </div>
  )
}
