import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'

/**
 * Menu à parte — os elementos reflexivos do "Mapa de Mudança de Hábitos"
 * original. Ficam aqui, fora do fluxo principal, para não bloquear o
 * onboarding nem o uso diário. Texto sempre livre — não faz sentido
 * transformar isso em chips.
 */
export function MapaHabitos() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()

  return (
    <div className="screen">
      <div className="kicker">Menu à parte</div>
      <h1>Mapa de Mudança de Hábitos</h1>
      <p className="lead">
        Aqui vivem as perguntas mais profundas do método. Preencha quando
        quiser — nada disso trava o seu uso diário do app.
      </p>

      {state.loop && (
        <div className="summary-card">
          Quando <strong>{state.loop.deixa}</strong>, em vez de{' '}
          <strong>{state.loop.rotinaAtual}</strong>, eu vou{' '}
          <strong>{state.loop.novaRotina}</strong>, para sentir{' '}
          <strong>{state.loop.recompensa}</strong>.
        </div>
      )}

      <label className="field">
        <div className="field-label">Reconheça seus erros</div>
        <textarea
          className="free-text"
          rows={3}
          value={state.mapa.erros}
          onChange={(e) => patch({ mapa: { ...state.mapa, erros: e.target.value } })}
        />
      </label>

      <label className="field">
        <div className="field-label">Declaração de fé em si e no que acredita</div>
        <textarea
          className="free-text"
          rows={3}
          value={state.mapa.fe}
          onChange={(e) => patch({ mapa: { ...state.mapa, fe: e.target.value } })}
        />
      </label>

      <label className="field">
        <div className="field-label">Qual é o seu objetivo?</div>
        <textarea
          className="free-text"
          rows={3}
          value={state.mapa.objetivo}
          onChange={(e) => patch({ mapa: { ...state.mapa, objetivo: e.target.value } })}
        />
      </label>

      <label className="field">
        <div className="field-label">Plano de ação — descreva o que quer mudar</div>
        <textarea
          className="free-text"
          rows={3}
          value={state.mapa.planoAcao}
          onChange={(e) => patch({ mapa: { ...state.mapa, planoAcao: e.target.value } })}
        />
      </label>

      <div className="actions">
        <button type="button" className="btn btn-primary" onClick={() => navigate('/home')}>
          Voltar para a Home
        </button>
      </div>
    </div>
  )
}
