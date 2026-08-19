import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { StepDots } from '../components/StepDots'
import { ChipSelector } from '../components/ChipSelector'
import { GATILHO_CATEGORIAS, RECOMPENSA_ATUAL_CHIPS } from '../data/suggestions'
import { track } from '../logic/events'
import type { CicloHabito } from '../types'

/**
 * Tela 6 — Descubra seu ciclo atual. Nenhum tutorial separado: cada
 * conceito ganha uma frase curta de apoio no momento em que aparece
 * (princípio 1 — "ação antes da teoria").
 */
const STEPS: (keyof CicloHabito)[] = ['gatilho', 'rotinaAtual', 'recompensaAtual']

export function DiscoverCycle() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState<CicloHabito>(
    state.ciclo ?? { gatilho: '', rotinaAtual: '', recompensaAtual: '' }
  )

  const field = STEPS[step]
  const isLast = step === STEPS.length - 1
  const canContinue = draft[field].trim().length > 0

  function advance() {
    if (isLast) {
      patch({ ciclo: draft })
      track('habit_loop_completed')
      navigate('/nova-rotina')
      return
    }
    setStep((s) => s + 1)
  }

  return (
    <div className="screen">
      <StepDots total={STEPS.length} current={step} />
      <div className="kicker">Passo 6</div>

      {field === 'gatilho' && (
        <>
          <p className="support-text">Gatilho é o que inicia a vontade ou lembra você de agir.</p>
          <h1>O que costuma acontecer antes desse comportamento?</h1>
          <div className="chip-row">
            {GATILHO_CATEGORIAS.map((c) => (
              <button
                key={c.label}
                type="button"
                className="chip chip-outline"
                onClick={() => setDraft((d) => ({ ...d, gatilho: c.exemplo }))}
              >
                {c.label}
              </button>
            ))}
          </div>
          <textarea
            className="free-text"
            rows={3}
            value={draft.gatilho}
            onChange={(e) => setDraft((d) => ({ ...d, gatilho: e.target.value }))}
          />
        </>
      )}

      {field === 'rotinaAtual' && (
        <>
          <p className="support-text">Rotina é o que você faz quando o gatilho aparece.</p>
          <h1>O que você normalmente faz em seguida?</h1>
          <textarea
            className="free-text free-text-large"
            rows={3}
            value={draft.rotinaAtual}
            onChange={(e) => setDraft((d) => ({ ...d, rotinaAtual: e.target.value }))}
            autoFocus
          />
        </>
      )}

      {field === 'recompensaAtual' && (
        <>
          <p className="support-text">Recompensa é o que você sente ou consegue logo depois.</p>
          <h1>O que você procura sentir ou obter?</h1>
          <ChipSelector
            label=""
            options={RECOMPENSA_ATUAL_CHIPS}
            value={draft.recompensaAtual}
            onChange={(v) => setDraft((d) => ({ ...d, recompensaAtual: v }))}
          />

          <div className="cycle-summary">
            <span>{draft.gatilho || 'Gatilho'}</span>
            <span className="cycle-summary-arrow">→</span>
            <span>{draft.rotinaAtual || 'Rotina atual'}</span>
            <span className="cycle-summary-arrow">→</span>
            <span>{draft.recompensaAtual || 'Recompensa percebida'}</span>
          </div>
        </>
      )}

      <div className="actions">
        <button type="button" className="btn btn-primary" disabled={!canContinue} onClick={advance}>
          {isLast ? 'Este é o meu ciclo' : 'Continuar'}
        </button>
      </div>
    </div>
  )
}
