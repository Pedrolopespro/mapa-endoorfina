import type { AppState } from '../types'
import { getStageStatus } from '../logic/checkIn'

export function JourneyTrack({ state }: { state: AppState }) {
  const stages = getStageStatus(state)
  const journeyDone = state.badges.includes(45)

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
