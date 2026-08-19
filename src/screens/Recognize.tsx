import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { StepDots } from '../components/StepDots'
import { track } from '../logic/events'
import type { ReflexaoInicial } from '../types'

/** Tela 2 — Reconheça sua situação. Uma pergunta por vez, sem julgamento
 * (princípio 3 da especificação). Só a primeira resposta é obrigatória. */
const QUESTIONS: { field: keyof ReflexaoInicial; text: string; required: boolean }[] = [
  { field: 'situacao', text: 'O que está acontecendo hoje?', required: true },
  { field: 'impacto', text: 'Como isso tem afetado sua vida?', required: false },
  { field: 'causaPercebida', text: 'Por que você acredita que chegou a essa situação?', required: false },
  { field: 'riscoNaoMudar', text: 'O que poderá acontecer se nada mudar?', required: false },
]

export function Recognize() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState<ReflexaoInicial>(state.reflexao)

  const q = QUESTIONS[step]
  const value = draft[q.field]
  const canContinue = !q.required || value.trim().length > 0
  const isLast = step === QUESTIONS.length - 1

  function advance() {
    if (isLast) {
      patch({ reflexao: draft })
      track('recognition_completed')
      navigate('/objetivo')
      return
    }
    setStep((s) => s + 1)
  }

  return (
    <div className="screen">
      <StepDots total={QUESTIONS.length} current={step} />
      <div className="kicker">Passo 2</div>
      <h1>{q.text}</h1>

      <textarea
        className="free-text free-text-large"
        rows={4}
        value={value}
        onChange={(e) => setDraft((d) => ({ ...d, [q.field]: e.target.value }))}
        autoFocus
      />

      <div className="actions">
        <button type="button" className="btn btn-primary" disabled={!canContinue} onClick={advance}>
          Continuar
        </button>
        {!q.required && (
          <button type="button" className="link-button" onClick={advance}>
            Prefiro responder depois
          </button>
        )}
      </div>
    </div>
  )
}
