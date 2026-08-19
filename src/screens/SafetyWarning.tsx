import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { SAFETY_NOTICE, SAFETY_GUIDANCE } from '../logic/safety'

/**
 * Seção 11 — Segurança e responsabilidade. Aparece antes da criação do
 * plano quando a mudança escolhida é sensível (álcool, fumo, substâncias,
 * alimentação). O app não diagnostica nem prescreve — só orienta.
 */
export function SafetyWarning() {
  const { patch } = useAppState()
  const navigate = useNavigate()

  function continuar() {
    patch({ avisoSegurancaVisto: true })
    navigate('/reconhecer')
  }

  return (
    <div className="screen">
      <div className="kicker">Antes de continuar</div>
      <h1>Um aviso importante</h1>

      <div className="safety-banner">{SAFETY_NOTICE}</div>
      <p className="lead">{SAFETY_GUIDANCE}</p>

      <div className="actions">
        <button type="button" className="btn btn-primary" onClick={continuar}>
          Entendi, quero continuar
        </button>
        <a className="link-button" href="tel:188">
          Prefiro falar com alguém agora
        </a>
      </div>
    </div>
  )
}
