import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { track } from '../logic/events'

/** Tela 3 — Defina o que você quer. */
export function DefineGoal() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()
  const [meta, setMeta] = useState(state.metaFinal)
  const [motivo, setMotivo] = useState(state.motivoMeta)

  const canContinue = meta.trim().length > 0

  function confirmar() {
    patch({ metaFinal: meta, motivoMeta: motivo })
    track('goal_created', { step: 'meta_final' })
    navigate('/declaracao')
  }

  return (
    <div className="screen">
      <div className="kicker">Passo 3</div>
      <h1>Onde você quer chegar?</h1>
      <p className="lead">Ao final dos 45 dias, qual mudança você quer perceber na sua vida?</p>

      <textarea
        className="free-text free-text-large"
        rows={3}
        placeholder="Ex.: Quero reduzir o consumo de álcool e recuperar o controle da minha rotina."
        value={meta}
        onChange={(e) => setMeta(e.target.value)}
        autoFocus
      />

      <div className="field">
        <div className="field-label">Por que isso é importante para você?</div>
        <textarea
          className="free-text"
          rows={3}
          value={motivo}
          onChange={(e) => setMotivo(e.target.value)}
        />
      </div>

      <div className="actions">
        <button type="button" className="btn btn-primary" disabled={!canContinue} onClick={confirmar}>
          Esse é o meu objetivo
        </button>
      </div>
    </div>
  )
}
