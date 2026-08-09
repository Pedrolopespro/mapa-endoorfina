import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { ChipSelector } from '../components/ChipSelector'
import { StepDots } from '../components/StepDots'
import {
  DEIXA_CHIPS,
  ROTINA_ATUAL_CHIPS,
  NOVA_ROTINA_CHIPS,
  RECOMPENSA_CHIPS,
} from '../data/chips'
import type { HabitLoop } from '../types'

const STEPS = ['deixa', 'rotinaAtual', 'novaRotina', 'recompensa', 'resumo'] as const

export function LoopSetup() {
  const { patch } = useAppState()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState<HabitLoop>({
    deixa: '',
    rotinaAtual: '',
    novaRotina: '',
    recompensa: '',
  })

  const stepKey = STEPS[step]
  const isLast = stepKey === 'resumo'

  const canContinue =
    isLast || (draft[stepKey as keyof HabitLoop] ?? '').trim().length > 0

  const stepConfig: Record<string, { title: string; question: string; options: string[]; field: keyof HabitLoop }> = {
    deixa: {
      title: 'Deixa',
      question: 'O que costuma disparar o comportamento?',
      options: DEIXA_CHIPS,
      field: 'deixa',
    },
    rotinaAtual: {
      title: 'Rotina atual',
      question: 'O que você faz hoje quando esse gatilho aparece?',
      options: ROTINA_ATUAL_CHIPS,
      field: 'rotinaAtual',
    },
    novaRotina: {
      title: 'Nova rotina',
      question: 'O que você quer fazer no lugar?',
      options: NOVA_ROTINA_CHIPS,
      field: 'novaRotina',
    },
    recompensa: {
      title: 'Recompensa',
      question: 'Como você quer se sentir depois?',
      options: RECOMPENSA_CHIPS,
      field: 'recompensa',
    },
  }

  function goNext() {
    if (isLast) {
      patch({ loop: draft })
      navigate('/home')
      return
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1))
  }

  function goBack() {
    if (step === 0) {
      navigate('/')
      return
    }
    setStep((s) => Math.max(s - 1, 0))
  }

  return (
    <div className="screen">
      <StepDots total={STEPS.length} current={step} />

      {!isLast && (
        <>
          <div className="kicker">{stepConfig[stepKey].title}</div>
          <h1>{stepConfig[stepKey].question}</h1>
          <ChipSelector
            label=""
            options={stepConfig[stepKey].options}
            value={draft[stepConfig[stepKey].field]}
            onChange={(v) => setDraft((d) => ({ ...d, [stepConfig[stepKey].field]: v }))}
          />
        </>
      )}

      {isLast && (
        <>
          <div className="kicker">Resumo</div>
          <h1>Confirma o seu loop?</h1>
          <div className="summary-card">
            Quando <strong>{draft.deixa || '—'}</strong>, em vez de{' '}
            <strong>{draft.rotinaAtual || '—'}</strong>, eu vou{' '}
            <strong>{draft.novaRotina || '—'}</strong>, para sentir{' '}
            <strong>{draft.recompensa || '—'}</strong>.
          </div>
          <p className="hint">
            Você pode revisar isso quando quiser no Mapa de Mudança de Hábitos.
          </p>
        </>
      )}

      <div className="actions actions-split">
        <button type="button" className="btn btn-ghost" onClick={goBack}>
          Voltar
        </button>
        <button type="button" className="btn btn-primary" disabled={!canContinue} onClick={goNext}>
          {isLast ? 'Confirmar e começar jornada' : 'Continuar'}
        </button>
      </div>
    </div>
  )
}
