import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { track } from '../logic/events'

/** Tela 0 — Boas-vindas. */
export function Welcome() {
  const navigate = useNavigate()

  useEffect(() => {
    track('onboarding_started')
  }, [])

  return (
    <div className="screen">
      <div className="kicker">Endoorfina 45</div>
      <h1>Sua mudança começa com um compromisso.</h1>
      <p className="lead">
        Em 45 dias, você vai entender sua rotina, criar um plano possível e
        acompanhar sua evolução diariamente.
      </p>

      <div className="actions">
        <button type="button" className="btn btn-primary" onClick={() => navigate('/mudanca')}>
          Começar minha jornada
        </button>
        <button type="button" className="link-button" onClick={() => navigate('/hoje')}>
          Já tenho uma jornada
        </button>
      </div>
    </div>
  )
}
