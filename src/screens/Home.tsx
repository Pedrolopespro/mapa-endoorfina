import { Link, useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { JourneyTrack } from '../components/JourneyTrack'

/**
 * Redesenhada a partir da auditoria de UX: antes, streak + coins + 3 barras
 * de etapa + 3 botões disputavam atenção no mesmo nível. Agora há UMA ação
 * dominante (o check-in de hoje) e tudo o mais é secundário — o mesmo
 * princípio por trás da tela inicial do Duolingo.
 */
export function Home() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()

  if (!state.loop) return null

  const journeyDone = state.badges.includes(45)

  return (
    <div className="screen">
      <div className="kicker">Endoorfina 45</div>

      {journeyDone ? (
        <div className="hero-card hero-card-done">
          <div className="hero-card-label">Jornada concluída</div>
          <button type="button" className="btn btn-primary" onClick={() => navigate('/celebration')}>
            Ver celebração
          </button>
        </div>
      ) : (
        <div className="hero-card">
          <div className="hero-card-label">Hoje</div>
          <div className="hero-card-action">{state.loop.novaRotina}</div>
          {state.todayChecked ? (
            <button type="button" className="btn btn-secondary" disabled>
              Check-in de hoje já feito
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => navigate('/checkin')}>
              Marcar como feito hoje
            </button>
          )}
        </div>
      )}

      <div className="stat-row stat-row-small">
        <div className="stat">
          <div className="stat-value">{state.streak}</div>
          <div className="stat-label">dias seguidos</div>
        </div>
        <div className="stat">
          <div className="stat-value">{state.coins}</div>
          <div className="stat-label">Endoorfina Coins</div>
        </div>
      </div>

      <Link to="/jornada" className="journey-compact-link">
        <JourneyTrack state={state} compact />
      </Link>

      <div className="home-links">
        <Link to="/mapa" className="link-button">
          Mapa de Mudança de Hábitos
        </Link>
      </div>

      <div className="test-tools">
        <div className="test-tools-title">Ferramentas de teste (não fazem parte do produto final)</div>
        <button
          type="button"
          className="btn btn-outline btn-small"
          disabled={!state.todayChecked || journeyDone}
          onClick={() => patch({ todayChecked: false })}
        >
          Simular próximo dia
        </button>
      </div>
    </div>
  )
}
