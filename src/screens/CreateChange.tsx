import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { ChipSelector } from '../components/ChipSelector'
import { CHANGE_SUGGESTIONS, inferCategoria } from '../data/suggestions'
import { isSensitiveGoal } from '../logic/safety'
import { track } from '../logic/events'

/** Tela 1 — Crie sua mudança. */
export function CreateChange() {
  const { patch } = useAppState()
  const navigate = useNavigate()
  const [value, setValue] = useState('')

  const valid = value.trim().length >= 3 && value.trim().length <= 120

  function confirmar() {
    const categoria = inferCategoria(value)
    const sensivel = isSensitiveGoal(value)
    patch({ objetivo: value.trim(), categoria, sensivel })
    track('goal_created', { categoria, sensivel })
    navigate(sensivel ? '/aviso' : '/reconhecer')
  }

  return (
    <div className="screen">
      <div className="kicker">Passo 1</div>
      <h1>O que você quer mudar em 45 dias?</h1>

      <ChipSelector
        label=""
        options={CHANGE_SUGGESTIONS.map((s) => s.label)}
        value={value}
        onChange={setValue}
      />
      {value === '' && (
        <p className="hint">Ex.: fazer exercícios, ler diariamente ou reduzir o álcool…</p>
      )}

      <div className="actions">
        <button type="button" className="btn btn-primary" disabled={!valid} onClick={confirmar}>
          Continuar
        </button>
      </div>
    </div>
  )
}
