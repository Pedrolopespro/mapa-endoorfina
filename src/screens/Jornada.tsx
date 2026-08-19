import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { JourneyTrack } from '../components/JourneyTrack'

/** Versão completa da trilha de progresso — tirada da Home pra não competir
 * com a ação do dia. Quem quer ver o quadro geral, vem aqui de propósito. */
export function Jornada() {
  const { state } = useAppState()
  const navigate = useNavigate()

  return (
    <div className="screen">
      <div className="kicker">Sua jornada</div>
      <h1>Do dia 1 ao dia 45</h1>

      <JourneyTrack state={state} />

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

      <div className="actions">
        <button type="button" className="btn btn-ghost" onClick={() => navigate('/home')}>
          Voltar para a Home
        </button>
      </div>
    </div>
  )
}
