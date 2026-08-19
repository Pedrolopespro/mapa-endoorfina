// "Abertura diária com a declaração" (seção nova da especificação, v1.1):
// no primeiro acesso de cada dia simulado, mostrar a declaração de fé em
// si mesmo antes da tarefa do dia — um pequeno ritual, não um aviso. Fica
// disponível depois em formato compacto no próprio dashboard.

import { useEffect, useState } from 'react'
import { declarationExcerpt } from '../../logic/mentor'
import type { JourneyData } from '../../types'

function speak(text: string) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'pt-BR'
  utterance.rate = 0.95
  window.speechSynthesis.speak(utterance)
}

export function DailyDeclarationModal({
  journey,
  currentDay,
  onDismiss,
}: {
  journey: JourneyData
  currentDay: number
  onDismiss: () => void
}) {
  const [readingAloud, setReadingAloud] = useState(false)
  const hasRecording = journey.declarationMode === 'recorded_voice_mock'

  return (
    <div className="sheet-backdrop">
      <div className="daily-declaration-modal">
        <div className="daily-declaration-day">Dia {currentDay} de 45</div>
        <div className="daily-declaration-title">Antes de começar, lembre-se de quem você decidiu ser.</div>

        <div className={`strategy-card faith-declaration-card ${readingAloud ? 'reading-card-text' : ''}`}>
          {journey.declaration}
        </div>

        {hasRecording ? (
          <div className="daily-declaration-actions">
            <button type="button" className="btn btn-primary" onClick={() => speak(journey.declaration ?? '')}>
              Ouvir na minha voz
            </button>
            <button type="button" className="btn btn-ghost btn-small" onClick={() => setReadingAloud(true)}>
              Prefiro ler em voz alta
            </button>
          </div>
        ) : (
          <div className="daily-declaration-actions">
            <button type="button" className="btn btn-primary" onClick={() => speak(journey.declaration ?? '')}>
              Ouvir com voz do aplicativo
            </button>
            <button type="button" className="btn btn-ghost btn-small" onClick={() => setReadingAloud(true)}>
              Ler em voz alta
            </button>
          </div>
        )}

        <div className="daily-declaration-footer">
          <button type="button" className="btn btn-primary quick-replies-confirm" onClick={onDismiss}>
            Começar meu dia
          </button>
          <button type="button" className="link-button" onClick={onDismiss}>
            Agora não
          </button>
        </div>
      </div>
    </div>
  )
}

export function CompactDeclarationCard({ journey }: { journey: JourneyData }) {
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    if (!expanded) return
    return () => {
      window.speechSynthesis?.cancel()
    }
  }, [expanded])

  if (!journey.declaration) return null

  return (
    <div className="declaration-card">
      <div className="compact-declaration-title">Meu compromisso comigo</div>
      <div className="compact-declaration-quote">“{declarationExcerpt(journey.declaration)}”</div>
      <div className="daily-declaration-actions">
        <button type="button" className="btn btn-ghost btn-small" onClick={() => speak(journey.declaration ?? '')}>
          Ouvir minha voz
        </button>
        <button type="button" className="link-button" onClick={() => setExpanded((v) => !v)}>
          {expanded ? 'Fechar' : 'Ler declaração completa'}
        </button>
      </div>
      {expanded && <div className="declaration-text">{journey.declaration}</div>}
    </div>
  )
}
