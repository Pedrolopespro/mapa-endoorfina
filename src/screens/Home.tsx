import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { JourneyTrack } from '../components/JourneyTrack'

export function Home() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()

  return (
    <div className="screen">
      <div className="kicker">Endoorfina 45</div>
      <h1>Olá! Vamos de novo hoje?</h1>

      <div className="stat-row">
        <div className="stat">
          <div className="stat-value">{state.streak}</div>
          <div className="stat-label">dias seguidos</div>
        </div>
        <div className="stat">
          <div className="stat-value">{state.coins}</div>
          <div className="stat-label">Endoorfina Coins</div>
        </div>
      </div>

      <JourneyTrack state={state} />

      <div className="actions">
        {state.badges.includes(45) ? (
          <button type="button" className="btn btn-primary" onClick={() => navigate('/celebration')}>
            Ver celebração da jornada
          </button>
        ) : state.todayChecked ? (
          <button type="button" className="btn btn-secondary" disabled>
            Check-in de hoje já feito
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={() => navigate('/checkin')}>
            Fazer check-in de hoje
          </button>
        )}
        <button type="button" className="btn btn-ghost" onClick={() => navigate('/mapa')}>
          Mapa de Mudança de Hábitos
        </button>
      </div>

      <div className="test-tools">
        <div className="test-tools-title">Ferramentas de teste (não fazem parte do produto final)</div>
        <button
          type="button"
          className="btn btn-outline btn-small"
          disabled={!state.todayChecked || state.badges.includes(45)}
          onClick={() => patch({ todayChecked: false })}
        >
          Simular próximo dia
        </button>
      </div>
    </div>
  )
}
