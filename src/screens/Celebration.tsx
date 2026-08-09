import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'

/**
 * Tela de celebração do dia 45. Este é o momento de virada do "produto de
 * entrada": mostra o resultado concreto (medalha + coins) e um TEASER do
 * próximo produto do Mundo Endoorfina — sem catálogo real ainda, só a
 * promessa de que existe um próximo passo.
 */
export function Celebration() {
  const { state, reset } = useAppState()
  const navigate = useNavigate()

  return (
    <div className="screen">
      <div className="kicker">Jornada concluída</div>
      <h1>Você completou os 45 dias.</h1>

      <div className="celebration-card">
        <div className="celebration-medal">medalha final</div>
        <div className="celebration-coins">{state.coins} Endoorfina Coins acumuladas</div>
      </div>

      <div className="upsell-teaser">
        <div className="upsell-teaser-title">Seu próximo passo no Mundo Endoorfina</div>
        <div className="upsell-teaser-body">
          Em breve: troque suas Endoorfina Coins por conteúdo exclusivo e
          conheça o que vem depois dos 45 dias.
        </div>
        <button type="button" className="btn btn-outline" disabled>
          Em breve
        </button>
      </div>

      <div className="actions">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            reset()
            navigate('/')
          }}
        >
          Reiniciar protótipo (teste)
        </button>
      </div>
    </div>
  )
}
