// Onboarding em formato de chat com o "Mentor" — substitui as Telas 0-9
// do protótipo anterior. Segue o roteiro de src/data/mentorScript.ts:
// cada pergunta aparece como mensagem do Mentor (com indicador de
// digitação), o usuário responde por chips ou texto livre, e a resposta
// vira uma bolha própria antes de avançar. Ao final, o resumo do
// compromisso é confirmado com o gesto de segurar (seção 6 do mockup).
//
// Simplificações assumidas do mockup (é um protótipo de interface, não
// produção): sem gravação de áudio real, sem "editar resposta anterior"
// via long-press — reiniciar é feito pelo botão de reset no rodapé do
// dashboard (fora deste arquivo).

import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { MENTOR_STEPS, TOTAL_ETAPAS } from '../data/mentorScript'
import { buildDeclaration } from '../logic/mentor'
import {
  ChatComposer,
  ConversationProgress,
  MentorBubble,
  MentorHeader,
  QuickReplyChips,
  TypingIndicator,
  UserBubble,
} from '../components/chat/ChatUI'
import { CommitmentSummaryCard } from '../components/chat/CommitmentSummaryCard'
import { HoldToConfirmButton } from '../components/chat/HoldToConfirmButton'
import { CommitmentTransition } from '../components/chat/CommitmentTransition'
import type { JourneyData } from '../types'

interface Msg {
  id: string
  from: 'mentor' | 'user'
  text: string
}

function displayValue(value: string | string[]): string {
  return Array.isArray(value) ? value.join(', ') : value
}

export function Mentor() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()

  const [stepIndex, setStepIndex] = useState(0)
  const [messages, setMessages] = useState<Msg[]>([])
  const [typing, setTyping] = useState(false)
  const [showInput, setShowInput] = useState(false)
  const [transitioning, setTransitioning] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const journeyRef = useRef<JourneyData>(state.journey)

  const step = MENTOR_STEPS[stepIndex]

  // Roda as falas do Mentor para a etapa atual, com um pequeno atraso
  // simulando digitação entre cada linha.
  useEffect(() => {
    let cancelled = false
    setShowInput(false)
    const lines = step.lines(journeyRef.current)

    async function play() {
      for (const line of lines) {
        setTyping(true)
        await new Promise((r) => setTimeout(r, 550))
        if (cancelled) return
        setTyping(false)
        setMessages((prev) => [...prev, { id: `${step.id}-${prev.length}`, from: 'mentor', text: line }])
        await new Promise((r) => setTimeout(r, 150))
      }
      if (!cancelled) setShowInput(true)
    }
    play()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIndex])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, showInput])

  function handleAnswer(value: string | string[]) {
    const updated = { ...journeyRef.current, ...step.apply(journeyRef.current, value) }
    journeyRef.current = updated
    patch({ journey: updated })
    setMessages((prev) => [...prev, { id: `${step.id}-answer`, from: 'user', text: displayValue(value) }])
    setShowInput(false)

    if (stepIndex + 1 < MENTOR_STEPS.length) {
      setStepIndex((i) => i + 1)
    } else {
      const declaration = buildDeclaration(updated)
      journeyRef.current = { ...updated, declaration }
      patch({ journey: journeyRef.current })
    }
  }

  function handleCommit() {
    patch({ committed: true })
    setTransitioning(true)
    setTimeout(() => navigate('/dashboard'), 1600)
  }

  if (transitioning) return <CommitmentTransition name={state.journey.name} />

  const input = typeof step.input === 'function' ? step.input(journeyRef.current) : step.input
  const isCommitStep = step.id === 'commit'

  return (
    <div className="mentor-screen">
      <MentorHeader etapaAtual={step.etapa} totalEtapas={TOTAL_ETAPAS} />
      <ConversationProgress etapaAtual={step.etapa} totalEtapas={TOTAL_ETAPAS} />

      <div className="mentor-chat" ref={scrollRef}>
        {messages.map((m) =>
          m.from === 'mentor' ? <MentorBubble key={m.id} text={m.text} /> : <UserBubble key={m.id} text={m.text} />
        )}
        {typing && <TypingIndicator />}

        {showInput && isCommitStep && (
          <div className="commit-block">
            <CommitmentSummaryCard j={journeyRef.current} />
            <HoldToConfirmButton label="Segure para confirmar seu compromisso" onConfirm={handleCommit} />
          </div>
        )}
      </div>

      {showInput && !isCommitStep && input.kind === 'single' && (
        <QuickReplyChips options={input.options} allowOther={input.allowOther} onSubmit={handleAnswer} />
      )}
      {showInput && !isCommitStep && input.kind === 'multi' && (
        <QuickReplyChips options={input.options} multi allowOther={input.allowOther} onSubmit={handleAnswer} />
      )}
      {showInput && !isCommitStep && input.kind === 'text' && (
        <ChatComposer placeholder={input.placeholder} onSubmit={handleAnswer} />
      )}
    </div>
  )
}
