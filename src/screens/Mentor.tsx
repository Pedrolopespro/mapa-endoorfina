// Onboarding em formato de "story" com o Mentor — uma pergunta por tela
// cheia, com o conteúdo centralizado verticalmente (pra ficar confortável
// de alcançar com o polegar em aparelhos de tamanhos diferentes) e uma
// barra de progresso fina por pergunta no topo, como em stories.
// Substitui o formato anterior de conversa rolável (bolhas empilhando).
//
// Segue o roteiro de src/data/mentorScript.ts: cada etapa sabe sua
// pergunta, seu tipo de resposta (chips ou texto livre) e como gravar a
// resposta em JourneyData. Na Etapa 8, a declaração de fé em si mesmo tem
// seu próprio mini-fluxo (components/chat/DeclarationFlow).
//
// Voltar/recomeçar: mantemos uma pilha de "fotos" do JourneyData tiradas
// antes de cada resposta. Voltar restaura a foto anterior e recua uma
// etapa; recomeçar (com confirmação) zera tudo e volta pra primeira
// pergunta, sem sair da tela.
//
// Simplificação assumida do mockup: voltar/avançar é só pelos botões
// (topo e chips/confirmar) — não implementamos toque nas bordas da tela
// como em stories de verdade, pra não conflitar com o toque nos próprios
// chips.

import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { initialState } from '../state/initialState'
import { MENTOR_STEPS, TOTAL_ETAPAS } from '../data/mentorScript'
import { buildDeclaration } from '../logic/mentor'
import { ChatComposer, MentorHeader, QuickReplyChips, StoryProgress } from '../components/chat/ChatUI'
import { CommitmentSummaryCard } from '../components/chat/CommitmentSummaryCard'
import { HoldToConfirmButton } from '../components/chat/HoldToConfirmButton'
import { CommitmentTransition } from '../components/chat/CommitmentTransition'
import { DeclarationFlow } from '../components/chat/DeclarationFlow'
import type { JourneyData } from '../types'

function RestartConfirmSheet({ onCancel, onConfirm }: { onCancel: () => void; onConfirm: () => void }) {
  return (
    <div className="sheet-backdrop" onClick={onCancel}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="sheet-title">Recomeçar a conversa?</div>
        <p className="hint">Suas respostas nesta conversa serão apagadas. Isso não afeta um dia já confirmado.</p>
        <div className="declaration-invite-actions">
          <button type="button" className="btn btn-primary" onClick={onConfirm}>
            Recomeçar do zero
          </button>
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  )
}

export function Mentor() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()

  const [stepIndex, setStepIndex] = useState(0)
  const [transitioning, setTransitioning] = useState(false)
  const [confirmRestart, setConfirmRestart] = useState(false)
  const journeyRef = useRef<JourneyData>(state.journey)
  const historyRef = useRef<JourneyData[]>([])

  const step = MENTOR_STEPS[stepIndex]

  // A declaração ainda não existe na primeira vez que a Etapa 8 aparece —
  // gera uma versão inicial só pra exibir no card (sem gravar no estado
  // global ainda). Fica definitiva de verdade só quando a pessoa termina
  // o mini-fluxo em handleDeclarationDone. Calculado direto no render (é
  // barato) em vez de num efeito, porque o card de baixo já precisa desse
  // texto no primeiro frame.
  const journeyForStep =
    step.id === 'declaration' && !journeyRef.current.declaration
      ? { ...journeyRef.current, declaration: buildDeclaration(journeyRef.current) }
      : journeyRef.current

  function handleAnswer(value: string | string[]) {
    historyRef.current.push(journeyRef.current)
    const updated = { ...journeyRef.current, ...step.apply(journeyRef.current, value) }
    journeyRef.current = updated
    patch({ journey: updated })
    setStepIndex((i) => i + 1)
  }

  function handleDeclarationDone(text: string, mode: NonNullable<JourneyData['declarationMode']>) {
    historyRef.current.push(journeyRef.current)
    const updated = { ...journeyRef.current, declaration: text, declarationMode: mode }
    journeyRef.current = updated
    patch({ journey: updated })
    setStepIndex((i) => i + 1)
  }

  function handleBack() {
    const previous = historyRef.current.pop()
    if (!previous) return
    journeyRef.current = previous
    patch({ journey: previous })
    setStepIndex((i) => Math.max(0, i - 1))
  }

  function handleRestart() {
    historyRef.current = []
    journeyRef.current = { ...initialState.journey, name: journeyRef.current.name }
    patch({ journey: journeyRef.current })
    setStepIndex(0)
    setConfirmRestart(false)
  }

  function handleCommit() {
    patch({ committed: true })
    setTransitioning(true)
    setTimeout(() => navigate('/dashboard'), 1600)
  }

  if (transitioning) return <CommitmentTransition name={state.journey.name} />

  const input = typeof step.input === 'function' ? step.input(journeyRef.current) : step.input
  const isCommitStep = step.id === 'commit'
  const isDeclarationStep = step.id === 'declaration'
  const question = step.lines(journeyForStep).join(' ')

  return (
    <div className="story-screen">
      <MentorHeader
        etapaAtual={step.etapa}
        totalEtapas={TOTAL_ETAPAS}
        canGoBack={stepIndex > 0}
        onBack={handleBack}
        onRestart={() => setConfirmRestart(true)}
      />
      <StoryProgress current={stepIndex + 1} total={MENTOR_STEPS.length} />

      <div className="story-content" key={step.id}>
        <div className="story-question">{question}</div>

        {isDeclarationStep && <DeclarationFlow journey={journeyForStep} onComplete={handleDeclarationDone} />}

        {isCommitStep && (
          <div className="commit-block">
            <CommitmentSummaryCard j={journeyRef.current} />
            <HoldToConfirmButton label="Segure para confirmar seu compromisso" onConfirm={handleCommit} />
          </div>
        )}

        {!isCommitStep && !isDeclarationStep && input.kind === 'single' && (
          <QuickReplyChips options={input.options} allowOther={input.allowOther} onSubmit={handleAnswer} />
        )}
        {!isCommitStep && !isDeclarationStep && input.kind === 'multi' && (
          <QuickReplyChips options={input.options} multi allowOther={input.allowOther} onSubmit={handleAnswer} />
        )}
        {!isCommitStep && !isDeclarationStep && input.kind === 'text' && (
          <ChatComposer placeholder={input.placeholder} onSubmit={handleAnswer} />
        )}
      </div>

      {confirmRestart && <RestartConfirmSheet onCancel={() => setConfirmRestart(false)} onConfirm={handleRestart} />}
    </div>
  )
}
