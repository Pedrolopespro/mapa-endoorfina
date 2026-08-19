import { useNavigate, Link } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { JourneyTrack } from '../components/JourneyTrack'
import { computeAdvanceWithoutCheckin, precisaMensagemDeRetorno } from '../logic/journey'
import { track } from '../logic/events'

/** Tela "Hoje" — o centro do produto (seção 6 e resumo executivo, seção
 * 17). Responde de imediato: o que fazer, quando, e como registrar. */
export function Today() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()

  if (!state.novaRotina || !state.ciclo) return null

  if (state.journeyComplete) {
    return (
      <div className="screen">
        <div className="kicker">Dia 45</div>
        <h1>Sua jornada de 45 dias terminou.</h1>
        <p className="lead">
          A revisão completa do dia 45 (comparação entre ponto de partida e situação atual) é a
          próxima peça a construir — por enquanto, isto marca o fim do ciclo de teste.
        </p>
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={() => navigate('/jornada')}>
            Ver minha jornada
          </button>
        </div>
      </div>
    )
  }

  const emRetorno = precisaMensagemDeRetorno(state)

  return (
    <div className="screen">
      <JourneyTrack state={state} compact />

      {emRetorno && (
        <div className="return-banner">
          <p style={{ marginTop: 0 }}>
            Sua jornada não acabou. Vamos entender o que aconteceu e criar um retorno possível.
          </p>
          <div className="actions">
            <button type="button" className="btn btn-primary btn-small">
              Retomar o compromisso
            </button>
            <button type="button" className="link-button" onClick={() => navigate('/nova-rotina')}>
              Tornar o compromisso mais simples
            </button>
            <button type="button" className="link-button" onClick={() => navigate('/preparar')}>
              Alterar horário
            </button>
            <button type="button" className="link-button" onClick={() => navigate('/objetivo')}>
              Revisar meu objetivo
            </button>
          </div>
        </div>
      )}

      <p className="lead today-message">
        Hoje você não precisa vencer os 45 dias. Só precisa cumprir o compromisso de hoje.
      </p>

      <div className="hero-card">
        <div className="hero-card-label">Ação do dia</div>
        <div className="hero-card-action">{state.novaRotina.euVou}</div>
        <div className="today-meta">
          <span>{state.preparacao?.lembreteHorario ?? 'sem horário definido'}</span>
          <span>{state.novaRotina.durante}</span>
        </div>
        <button type="button" className="btn btn-secondary">
          Começar agora
        </button>
      </div>

      {state.preparacao && state.preparacao.status !== 'feito' && (
        <div className="prep-card">
          <div className="hero-card-label">Preparação</div>
          <div className="prep-card-action">{state.preparacao.acao}</div>
          <button
            type="button"
            className="btn btn-outline btn-small"
            onClick={() => patch({ preparacao: { ...state.preparacao!, status: 'feito' } })}
          >
            Já preparei
          </button>
        </div>
      )}

      {state.todayChecked ? (
        <div className="actions">
          <button type="button" className="btn btn-secondary" disabled>
            Check-in de hoje já feito
          </button>
        </div>
      ) : (
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={() => navigate('/checkin')}>
            Fazer check-in
          </button>
        </div>
      )}

      <div className="home-links">
        <Link to="/jornada" className="link-button">
          Ver jornada completa
        </Link>
      </div>

      <div className="test-tools">
        <div className="test-tools-title">Ferramentas de teste (não fazem parte do produto final)</div>
        <button
          type="button"
          className="btn btn-outline btn-small"
          disabled={state.todayChecked}
          onClick={() => {
            patch(computeAdvanceWithoutCheckin(state))
            track('daily_checkin_missed')
          }}
        >
          Simular dia sem check-in
        </button>
      </div>
    </div>
  )
}
